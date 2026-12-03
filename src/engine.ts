import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ENGINE_DIR = new URL('../engine/', import.meta.url);
const DOCKERFILE = readFileSync(new URL('Dockerfile', ENGINE_DIR), 'utf8');

/** The tag the engine image is built under; rebuilding moves it. */
export const ENGINE_TAG = 'bpmnscript-evaluation-engine:operaton-2.1.0';

/** The digest-pinned stock image, read from the Dockerfile that owns the pin. */
export const ENGINE_IMAGE = DOCKERFILE.match(/^FROM (\S+)$/m)![1]!;

/**
 * What a Dockerfile adds to the stock image, with the checksum each download is
 * verified against. A jar fetched in any other form would be missing from
 * run.json, so it is refused.
 */
export function engineAdditions(dockerfile: string) {
  const additions = [
    ...dockerfile.matchAll(/^RUN curl .* (https:\S+) && echo "(\w+) /gm),
  ].map(([, url, sha256]) => ({ url: url!, sha256: sha256! }));
  const fetches = dockerfile.match(/^RUN\b.*\.jar\b/gm)?.length ?? 0;
  if (additions.length !== fetches) {
    throw new Error(
      `engine/Dockerfile fetches ${fetches} jars but records ${additions.length} with a checksum`,
    );
  }
  return additions;
}

export const ENGINE_ADDITIONS = engineAdditions(DOCKERFILE);

/**
 * The stock image enforces a history time to live on every process, which would refuse
 * originals that merely lack one, and rebuilds that keep the absence. The image reads Spring properties from the environment,
 * so this switches the check off without a custom plugin. Recorded in run.json.
 */
export const ENGINE_ENV = {
  SPRING_APPLICATION_JSON: JSON.stringify({
    'operaton.bpm.generic-properties.properties': {
      enforceHistoryTimeToLive: false,
    },
    // A deployment is only checked, never run; a timer start firing between deploying and
    // deleting it locks its job and makes the delete fail.
    'operaton.bpm.job-execution.enabled': false,
  }),
} as const;

export type Engine = { url: string; version: string; stop(): Promise<void> };
export type Deployment = {
  deployed: boolean;
  definitions: number;
  error?: string;
};

const STARTUP_TIMEOUT_MS = 120_000;

const docker = (...args: string[]): string =>
  execFileSync('docker', args, { encoding: 'utf8' }).trim();

export async function startEngine(): Promise<Engine> {
  docker('build', '-q', '-t', ENGINE_TAG, fileURLToPath(ENGINE_DIR));
  const env = Object.entries(ENGINE_ENV).flatMap(([k, v]) => [
    '-e',
    `${k}=${v}`,
  ]);
  const id = docker(
    'run',
    '-d',
    '--rm',
    '-p',
    '127.0.0.1::8080',
    ...env,
    ENGINE_TAG,
  );
  const stop = async () => {
    docker('rm', '-f', id);
  };
  try {
    const port = docker('port', id, '8080/tcp')
      .split('\n')[0]!
      .split(':')
      .pop();
    const url = `http://127.0.0.1:${port}/engine-rest`;
    const deadline = Date.now() + STARTUP_TIMEOUT_MS;
    for (;;) {
      if (
        await fetch(`${url}/engine`).then(
          (r) => r.ok,
          () => false,
        )
      )
        break;
      if (Date.now() > deadline) {
        throw new Error(
          `Operaton did not answer ${url}/engine within ${STARTUP_TIMEOUT_MS} ms`,
        );
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    const { version } = (await (await fetch(`${url}/version`)).json()) as {
      version: string;
    };
    return { url, version, stop };
  } catch (e) {
    await stop();
    throw e;
  }
}

/**
 * The engine refuses a document it cannot deploy in one of these shapes: a
 * `BpmnParse` error is a 400 `ParseException`; XML that does not parse at all
 * (ENGINE-09003) and a document `BpmnParse` gives up on before collecting
 * errors (ENGINE-01009) are a 500 `ProcessEngineException`. Deploying a timer
 * start event schedules its job, which evaluates the timer and job priority
 * expressions: one naming a bean the engine lacks is a 500
 * `ProcessEngineException` "Unknown property used in expression", and a
 * priority expression that needs process variables is a 500
 * `IllegalArgumentException` UTILS-02001. A cycle the engine cannot read as a
 * cron expression is a 500 `ProcessEngineException` ENGINE-09026, and a
 * repeating cycle whose repetitions all lie in the past has no due date left,
 * a 500 `NullValueException`. Any other failure is the engine's or the
 * request's, not the document's.
 */
const parseRefusal = (status: number, type?: string, message = '') =>
  (status === 400 && type === 'ParseException') ||
  (status === 500 &&
    type === 'ProcessEngineException' &&
    /^(ENGINE-(09003|01009|09026) |Unknown property used in expression: )/.test(
      message,
    )) ||
  (status === 500 &&
    type === 'NullValueException' &&
    message === 'duedate is null') ||
  (status === 500 &&
    type === 'IllegalArgumentException' &&
    message.startsWith("UTILS-02001 Parameter 'variableScope' is null"));

/**
 * Deploys `xml` and deletes the deployment again, so no definition, message
 * subscription or timer of one document can meet the next one.
 */
export async function deploy(
  engine: Engine,
  xml: string,
  name: string,
): Promise<Deployment> {
  const form = new FormData();
  form.set('deployment-name', name);
  form.set('deploy-changed-only', 'false');
  form.set('model.bpmn', new Blob([xml], { type: 'text/xml' }), 'model.bpmn');
  const res = await fetch(`${engine.url}/deployment/create`, {
    method: 'POST',
    body: form,
  });
  const body = (await res.json().catch(() => ({}))) as {
    id?: string;
    type?: string;
    message?: string;
    deployedProcessDefinitions?: Record<string, unknown> | null;
  };
  if (!res.ok) {
    const message = (body.message ?? '').replace(/\s+/g, ' ').trim();
    if (!parseRefusal(res.status, body.type, message)) {
      throw new Error(
        `deploying ${name}: HTTP ${res.status} ${body.type ?? ''} ${message}`,
      );
    }
    return { deployed: false, definitions: 0, error: message };
  }
  const removed = await fetch(
    `${engine.url}/deployment/${body.id}?cascade=true&skipCustomListeners=true&skipIoMappings=true`,
    { method: 'DELETE' },
  );
  if (!removed.ok) {
    throw new Error(
      `deleting deployment ${name}: HTTP ${removed.status} ${await removed.text()}`,
    );
  }
  const definitions = Object.keys(body.deployedProcessDefinitions ?? {}).length;
  return definitions >= 1
    ? { deployed: true, definitions }
    : { deployed: false, definitions, error: 'deployed no process definition' };
}
