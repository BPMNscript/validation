import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  ElementFailsEveryRunError,
  irToDsl,
  isGateway,
  UnsupportedConstructError,
  xmlToIr,
  type BpmnDocument,
  type FlowContainer,
} from '../.tool/bpmnscript/packages/transform/out/index.js';
import {
  compareDocuments,
  type ElementDifference,
} from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
// @ts-expect-error bpmn-moddle ships no declarations resolvable from this package
import { BpmnModdle } from '../.tool/bpmnscript/node_modules/bpmn-moddle/dist/index.js';
import {
  alwaysFailsText,
  classify,
  exceptionsNeeded,
  type Measurement,
} from './classify.ts';
import { deploy, type Deployment, type Engine } from './engine.ts';
import { cliPath } from './tool.ts';

/** Per child process; a model that hangs the CLI becomes a TOOL_ERROR. */
export const CHILD_TIMEOUT_MS = 60_000;

export type Inventory = {
  layoutRegenerated: boolean;
  idsReplaced: number;
  gatewayLabelsDropped: number;
  labels: { original: number; preserved: number };
};

/** The divergence kind of a pair whose import dropped what Operaton reads. */
export const ENGINE_READ_DROP = 'dropped what Operaton reads';

export type RoundTripResult = {
  measurement: Measurement;
  rebuilt?: string;
  inventory?: Inventory;
  /**
   * Set only when the comparison left differences or the import dropped what
   * Operaton reads; see {@link differenceKinds} and {@link ENGINE_READ_DROP}.
   */
  differenceKinds?: string[];
  /** Set when {@link failsAtInsertedGateway} holds for a pair tolerated by `uncontrolled-flow`. */
  noMatchAtGateway?: true;
  /**
   * Set whenever a compared pair is divergent; see {@link unwarnedDifferences}.
   * A drop of what Operaton reads always has its warning, so a pair divergent
   * only by its drops has 0.
   */
  unwarnedDifferences?: number;
  printWarnings: number;
  importWarnings: Record<string, number>;
  /**
   * Import warnings that report a drop of content Operaton reads. Set on every
   * result whose first import succeeded, and absent before that.
   */
  engineReadDrops?: number;
};

type Exit = { code: number; stderr: string; timedOut: boolean };

/**
 * Runs `bpmns <args>` in `cwd` with relative file names, so no message the CLI
 * prints carries an absolute path into a result row.
 */
function cli(args: string[], cwd: string): Promise<Exit> {
  return new Promise((done) => {
    execFile(
      process.execPath,
      [cliPath, ...args],
      {
        cwd,
        timeout: CHILD_TIMEOUT_MS,
        killSignal: 'SIGKILL',
        maxBuffer: 64 * 1024 * 1024,
        env: { ...process.env, FORCE_COLOR: '0' },
      },
      (err, _stdout, stderr) => {
        const failure = err as (Error & { code?: unknown }) | null;
        done({
          code:
            typeof failure?.code === 'number' ? failure.code : failure ? -1 : 0,
          stderr: stderr.trim(),
          timedOut:
            failure !== null && 'killed' in failure && failure.killed === true,
        });
      },
    );
  });
}

const toolError = (step: string, message: string): RoundTripResult => ({
  measurement: { kind: 'tool-error', step, message },
  printWarnings: 0,
  importWarnings: {},
});

const exitMessage = (exit: Exit): string =>
  exit.timedOut
    ? `timed out after ${CHILD_TIMEOUT_MS / 1000} s`
    : exit.stderr || `exited with ${exit.code}`;

/**
 * The step a failing `bpmns parse` stopped at. Exit 3 is an internal error,
 * which parse raises from the importer, the printer, or the rebuild of the
 * printed script alike, so it names the command, not a step inside it.
 */
export const parseStep = (code: number): string =>
  code === 3 ? 'parse' : 'import';

// `bpmns parse` exits 0 when the printed script does not build and says so on stderr.
const PRINT_ERRORS = 'Warning: the printed script draws';

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
};

/**
 * Every `id` and `name` value in the document, as a message quotes it: entities
 * decoded, and line breaks and tabs escaped the way BPMNscript's `oneLine` does.
 */
function documentNames(xml: string): Set<string> {
  const names = new Set<string>();
  for (const m of xml.matchAll(
    /\s(?:id|name)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
  )) {
    const value = (m[1] ?? m[2]!)
      .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
        String.fromCodePoint(parseInt(h, 16)),
      )
      .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
      .replace(/&(\w+);/g, (e, n) => ENTITIES[n] ?? e)
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t');
    if (value !== '') names.add(value);
  }
  return names;
}

/**
 * What a refusal is grouped by: the error class and the first line of the
 * `detail` most refusals carry (else of the message). Quoted ids and names of
 * `xml` are blanked, a list of them collapses to one, a parenthesized one is
 * dropped, and standalone counts become `N`, so documents refused for one
 * reason share one key. Any other quoted text is code or an attribute the
 * message names, and stays.
 */
export function refusalReason(
  err: UnsupportedConstructError,
  xml: string,
): string {
  const names = documentNames(xml);
  const { detail } = err as { detail?: unknown };
  const stem = String(detail ?? err.message)
    .split('\n')[0]!
    .replace(/'([^']*)'/g, (q, v: string) => (names.has(v) ? "'...'" : q))
    .replace(
      /'\.\.\.'(?:(?:,\s*(?:and\s+|or\s+)?|\s+(?:and|or)\s+)'\.\.\.')+/g,
      "'...'",
    )
    .replace(/\s*\('\.\.\.'\)/g, '')
    .replace(/(?<=^|\s)(?:\d+|two)(?=\s)/g, 'N')
    .trim();
  return `${err.name}: ${stem}`;
}

/**
 * Round-trips one BPMN document through the pinned CLI, `x' = build(parse(x))`,
 * and measures `imp(x)` against `imp(x')` with `compareDocuments`: every
 * process pairs with the rebuilt process of its id, and a process without a
 * partner is a difference. Files are written to `workDir`.
 * `xmlToIr` runs in-process only on a document a timed child already read.
 */
export async function roundTrip(
  xml: string,
  workDir: string,
): Promise<RoundTripResult> {
  await writeFile(join(workDir, 'original.bpmn'), xml);
  const parsed = await cli(
    ['parse', 'original.bpmn', '-o', 'printed.bpmnscript', '--force'],
    workDir,
  );
  if (parsed.code !== 0 && parsed.code !== 1) {
    return toolError(parseStep(parsed.code), exitMessage(parsed));
  }

  let original: Awaited<ReturnType<typeof xmlToIr>>;
  try {
    original = await xmlToIr(xml);
  } catch (err) {
    if (parsed.code === 1 && err instanceof ElementFailsEveryRunError) {
      // Before the refusal branch below: the error extends UnsupportedConstructError.
      return {
        measurement: {
          kind: 'always-fails',
          elementId: err.elementId,
          shape: err.shape,
        },
        printWarnings: 0,
        importWarnings: {},
      };
    }
    if (parsed.code === 1 && err instanceof UnsupportedConstructError) {
      return {
        measurement: {
          kind: 'refused',
          construct: err.name,
          reason: refusalReason(err, xml),
          message: err.message,
        },
        printWarnings: 0,
        importWarnings: {},
      };
    }
    return toolError('import', (err as Error).message);
  }
  const engineReadDrops = original.warnings.filter(
    (w) => w.engineReads === true,
  ).length;
  if (parsed.code === 1) {
    return {
      ...toolError(
        'import',
        `the CLI refused a document the importer reads: ${parsed.stderr}`,
      ),
      engineReadDrops,
    };
  }

  const importWarnings: Record<string, number> = {};
  for (const w of original.warnings) {
    importWarnings[w.category] = (importWarnings[w.category] ?? 0) + 1;
  }
  let printed: ReturnType<typeof irToDsl>['warnings'];
  try {
    printed = irToDsl(original.processes).warnings;
  } catch (err) {
    return {
      ...toolError('print', (err as Error).message),
      engineReadDrops,
    };
  }
  const printWarnings = printed.length;
  const measured = (
    measurement: Measurement,
    rest?: Partial<RoundTripResult>,
  ) => ({
    measurement,
    printWarnings,
    importWarnings,
    engineReadDrops,
    ...rest,
  });

  const printErrors = parsed.stderr.indexOf(PRINT_ERRORS);
  if (printErrors !== -1) {
    return measured({
      kind: 'tool-error',
      step: 'print',
      message: parsed.stderr.slice(printErrors),
    });
  }

  const built = await cli(
    ['build', 'printed.bpmnscript', '-o', 'rebuilt.bpmn', '--force'],
    workDir,
  );
  if (built.code !== 0) {
    return measured({
      kind: 'tool-error',
      step: 'build',
      message: exitMessage(built),
    });
  }
  const rebuilt = await readFile(join(workDir, 'rebuilt.bpmn'), 'utf8');

  let reimported: BpmnDocument;
  try {
    reimported = (await xmlToIr(rebuilt)).processes;
  } catch (err) {
    return measured(
      { kind: 'tool-error', step: 'reimport', message: (err as Error).message },
      { rebuilt },
    );
  }

  try {
    const report = compareDocuments(original.processes, reimported);
    const kinds = [
      ...differenceKinds(report.differences, original.processes, reimported),
      ...(engineReadDrops > 0 ? [ENGINE_READ_DROP] : []),
    ].sort();
    const noMatchAtGateway =
      exceptionsNeeded(report.normalizations.map((n) => n.names)).includes(
        'uncontrolled-flow',
      ) && failsAtInsertedGateway(original.processes);
    const warnedIds = [...original.warnings, ...printed].map(
      (w) => w.elementId,
    );
    return measured(
      {
        kind: 'compared',
        level: report.level,
        normalizations: report.normalizations.map((n) => n.names),
        engineReadDrops,
      },
      {
        rebuilt,
        inventory: await inventory(
          original.processes,
          reimported,
          xml,
          rebuilt,
        ),
        ...(kinds.length > 0 ? { differenceKinds: kinds } : {}),
        ...(report.differences.length > 0 || engineReadDrops > 0
          ? {
              unwarnedDifferences: unwarnedDifferences(
                report.differences,
                original.processes,
                warnedIds,
              ),
            }
          : {}),
        ...(noMatchAtGateway ? { noMatchAtGateway: true as const } : {}),
      },
    );
  } catch (err) {
    return measured(
      { kind: 'tool-error', step: 'compare', message: (err as Error).message },
      { rebuilt },
    );
  }
}

/**
 * Round-trips `xml` in a scratch directory, deploys the rebuild as
 * `rebuildName`, and returns the result-row fields the engine stages share.
 * `original` is the stage's deployment of `xml`. A rebuild deploys only when
 * it yields at least as many process definitions as the original: one that
 * loses a process the engine would have run has not reproduced the model.
 */
export async function roundTripRow(
  engine: Engine,
  xml: string,
  rebuildName: string,
  original: Deployment,
) {
  const workDir = await mkdtemp(join(tmpdir(), 'roundtrip-'));
  try {
    const rt = await roundTrip(xml, workDir);
    const rebuild =
      rt.rebuilt === undefined
        ? undefined
        : await deploy(engine, rt.rebuilt, rebuildName);
    const short =
      rebuild?.deployed === true && rebuild.definitions < original.definitions;
    const rebuildDeploys = rebuild && rebuild.deployed && !short;
    const rebuildError = short
      ? `deployed ${rebuild.definitions} of the original's ${original.definitions} process definitions`
      : rebuild?.error;
    const m: Measurement = demoteUndeployed(
      rt.measurement.kind === 'compared'
        ? { ...rt.measurement, rebuildDeploys }
        : rt.measurement,
      original,
    );
    const verdict = classify(m);
    const refused =
      m.kind === 'compared' &&
      rebuildDeploys === false &&
      verdict.category === 'TOOL_ERROR';
    return {
      ...verdict,
      rebuildDeploys,
      rebuildError,
      originalDefinitions: original.definitions,
      rebuildDefinitions: rebuild?.definitions,
      level: m.kind === 'compared' ? m.level : undefined,
      construct: m.kind === 'refused' ? m.construct : undefined,
      reason: m.kind === 'refused' ? m.reason : undefined,
      shape: m.kind === 'always-fails' ? m.shape : undefined,
      elementId: m.kind === 'always-fails' ? m.elementId : undefined,
      step: refused ? 'deploy' : m.kind === 'tool-error' ? m.step : undefined,
      message: refused
        ? rebuildError
        : m.kind === 'always-fails'
          ? alwaysFailsText(m.elementId, m.shape)
          : m.kind === 'refused' || m.kind === 'tool-error'
            ? m.message
            : undefined,
      importWarnings: rt.importWarnings,
      printWarnings: rt.printWarnings,
      engineReadDrops: rt.engineReadDrops,
      inventory: rt.inventory,
      differenceKinds: rt.differenceKinds,
      noMatchAtGateway: rt.noMatchAtGateway,
      unwarnedDifferences: rt.unwarnedDifferences,
    };
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

/**
 * ALWAYS_FAILS claims an original that deploys. One the engine refuses (a
 * stage that does not gate on the deployment, MIWG) stays an ordinary refusal.
 */
function demoteUndeployed(m: Measurement, original: Deployment): Measurement {
  if (m.kind !== 'always-fails' || original.deployed) return m;
  const message = `${m.elementId} fails every time it runs (${m.shape})`;
  return {
    kind: 'refused',
    construct: 'ElementFailsEveryRunError',
    reason: `ElementFailsEveryRunError: ${m.shape}`,
    message,
  };
}

/**
 * Whether some step of any process leaves through two or more flows, all
 * conditioned, and names no default, so a run where no condition holds stops
 * there. A single conditioned flow gets no gateway. The rebuild routes the
 * several flows through an inserted inclusive gateway: the run stops at the
 * same point and rolls back the same way, but Operaton's error is
 * ENGINE-02004 naming the gateway instead of ENGINE-02006 naming the step.
 */
export function failsAtInsertedGateway(document: BpmnDocument): boolean {
  return everyContainer(document).some((c) =>
    c.flowElements.some((el) => {
      if (isGateway(el)) return false;
      const out = c.sequenceFlows.filter((sf) => sf.sourceRef === el.id);
      return (
        out.length >= 2 &&
        out.every((sf) => sf.conditionExpression !== undefined) &&
        !('defaultFlowId' in el && el.defaultFlowId !== undefined)
      );
    }),
  );
}

function containers(c: FlowContainer): FlowContainer[] {
  return [
    c,
    ...c.flowElements.flatMap((el) =>
      'flowElements' in el ? containers(el) : [],
    ),
  ];
}

const everyContainer = (document: BpmnDocument): FlowContainer[] =>
  document.flatMap(containers);

/**
 * The element kind a difference key names. A key is an id of either side, or,
 * for an element the comparison re-keys, a signature it builds from the kind:
 * `Flow_<source>_<target>`, `Gateway_<kind>_...`, `Boundary_...`,
 * `EventSubProcess_...` or `EventSubProcess:...`, and `<kind>:...` for a
 * minted event id. A trailing `#n` or ` #n` tells apart keys that tie.
 */
function kindOfKey(key: string, kinds: Map<string, string>): string {
  const bare = key.replace(/\s?#\d+$/, '');
  const known = kinds.get(bare);
  if (known !== undefined) return known;
  if (bare.startsWith('Flow_')) return 'sequenceFlow';
  if (bare.startsWith('Boundary_')) return 'boundaryEvent';
  if (/^EventSubProcess[_:]/.test(bare)) return 'subProcess';
  return (
    /^Gateway_(\w+?)_\[/.exec(bare)?.[1] ??
    /^(\w+):/.exec(bare)?.[1] ??
    'unknown'
  );
}

/**
 * The causes of a divergence without its ids and values, sorted and unique:
 * `<kind>.<field path>` for a field that differs, and `only-a:<kind>` or
 * `only-b:<kind>` for an element only the original (`a`) or only the rebuild
 * (`b`) has. A container's own fields are keyed by the container itself, so
 * a process's are `process.<field path>`, and a process one side lacks is
 * `only-a:process` or `only-b:process`.
 */
export function differenceKinds(
  differences: readonly ElementDifference[],
  a: BpmnDocument,
  b: BpmnDocument,
): string[] {
  const kinds = new Map<string, string>(
    [...a, ...b].map((p) => [p.id, 'process']),
  );
  for (const c of [...everyContainer(a), ...everyContainer(b)]) {
    for (const el of c.flowElements) kinds.set(el.id, el.kind);
    for (const f of c.sequenceFlows) kinds.set(f.id, 'sequenceFlow');
  }
  const out = new Set<string>();
  for (const d of differences) {
    const kind = kindOfKey(d.element, kinds);
    if (d.only) out.add(`only-${d.only}:${kind}`);
    for (const f of d.fields) out.add(`${kind}.${f.path}`);
  }
  return [...out].sort();
}

// Ids can contain `_`, so a key is split at the ids it holds, longest first,
// not at its separators.
const ID_BEFORE = /[_[:, /]/;
const ID_AFTER = /[_\], #/]/;

/** The ids of `known` that `key` holds, each bounded by a separator. */
function idsIn(key: string, known: readonly string[]): string[] {
  const found: string[] = [];
  let rest = key;
  for (const id of [...known].sort((x, y) => y.length - x.length)) {
    for (let at = rest.indexOf(id); at !== -1; at = rest.indexOf(id, at + 1)) {
      const end = at + id.length;
      if (
        (at === 0 || ID_BEFORE.test(rest[at - 1]!)) &&
        (end === rest.length || ID_AFTER.test(rest[end]!))
      ) {
        found.push(id);
        rest = rest.slice(0, at) + '\0'.repeat(id.length) + rest.slice(end);
      }
    }
  }
  return found;
}

/**
 * How many of `differences` are on an element without a warning. A warning
 * belongs to the element whose id it carries. The comparison keys a gateway
 * by its neighbours, a sequence flow by its ends and a boundary event by its
 * host, never by their own ids, so a warning on one of those also covers what
 * it is keyed by. Matching is by id only, so a warning on the right element
 * may still be about another field.
 */
export function unwarnedDifferences(
  differences: readonly ElementDifference[],
  original: BpmnDocument,
  warnedIds: readonly string[],
): number {
  const all = everyContainer(original);
  const elements = all.flatMap((c) => c.flowElements);
  const flows = all.flatMap((c) => c.sequenceFlows);
  const named = new Set<string>();
  for (const id of new Set(warnedIds)) {
    named.add(id);
    const el = elements.find((e) => e.id === id);
    if (el?.kind === 'boundaryEvent') named.add(el.attachedToRef);
    for (const f of flows) {
      if (f.id === id) named.add(f.sourceRef).add(f.targetRef);
      if (el !== undefined && isGateway(el)) {
        if (f.sourceRef === id) named.add(f.targetRef);
        if (f.targetRef === id) named.add(f.sourceRef);
      }
    }
  }
  const known = [
    ...original.map((p) => p.id),
    ...elements.map((e) => e.id),
    ...flows.map((f) => f.id),
  ];
  return differences.filter(
    (d) => !idsIn(d.element, known).some((id) => named.has(id)),
  ).length;
}

/** How many of `original` have no partner left in `rebuilt`. */
function lost(original: string[], rebuilt: string[]): number {
  const left = new Map<string, number>();
  for (const n of rebuilt) left.set(n, (left.get(n) ?? 0) + 1);
  return original.filter((n) => {
    const k = left.get(n) ?? 0;
    left.set(n, k - 1);
    return k <= 0;
  }).length;
}

/**
 * Every `name` on a flow element or sequence flow of every process, read from
 * the XML as moddle sees it. The importer drops a name it can derive from the
 * id and the exporter writes it back, so the IR cannot show that label.
 */
async function xmlNames(
  xml: string,
): Promise<{ gateway: string[]; other: string[] }> {
  const { rootElement } = await new BpmnModdle().fromXML(xml);
  const seen = { gateway: [] as string[], other: [] as string[] };
  const walk = (flowElements: any[] = []) => {
    for (const el of flowElements) {
      if (el.name) {
        seen[el.$type.endsWith('Gateway') ? 'gateway' : 'other'].push(el.name);
      }
      walk(el.flowElements);
    }
  };
  for (const root of rootElements(rootElement)) {
    if (root.$type === 'bpmn:Process') walk(root.flowElements);
  }
  return seen;
}

const rootElements = (definitions: any): any[] =>
  definitions.rootElements ?? [];

/**
 * What a round trip loses beside the verdict. The rebuild's diagram is always
 * auto-laid out, so layout is lost exactly when the original had one.
 * - `layoutRegenerated`: the original XML has a diagram.
 * - `idsReplaced`: ids of flow elements and sequence flows in the original IR
 *   that are absent from the rebuilt IR.
 * - `labels` and `gatewayLabelsDropped`: names on flow elements and sequence
 *   flows, read from the original and rebuilt XML and matched as a multiset
 *   by name because ids are synthesized; gateways are counted apart, and
 *   `labels` counts every other original name and how many survive.
 */
export async function inventory(
  a: BpmnDocument,
  b: BpmnDocument,
  originalXml: string,
  rebuiltXml: string,
): Promise<Inventory> {
  const ids = (d: BpmnDocument) =>
    everyContainer(d).flatMap((c) => [
      ...c.flowElements.map((el) => el.id),
      ...c.sequenceFlows.map((f) => f.id),
    ]);
  const kept = new Set(ids(b));

  const before = await xmlNames(originalXml);
  const after = await xmlNames(rebuiltXml);

  return {
    layoutRegenerated: /<([\w.-]+:)?BPMNDiagram[\s/>]/.test(originalXml),
    idsReplaced: ids(a).filter((id) => !kept.has(id)).length,
    gatewayLabelsDropped: lost(before.gateway, after.gateway),
    labels: {
      original: before.other.length,
      preserved: before.other.length - lost(before.other, after.other),
    },
  };
}
