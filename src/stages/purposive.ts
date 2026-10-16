import { execFile } from 'node:child_process';
import { copyFile, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { promisify } from 'node:util';
import { classify } from '../classify.ts';
import { deploy, type Engine } from '../engine.ts';
import {
  BPMN_FILE,
  CAMUNDA_EXAMPLES,
  fetchPinned,
  OPERATON,
  pinnedFiles,
  type Pin,
} from '../fetch.ts';
import {
  divergenceTable,
  refusalTable,
  sharedTables,
  tolerance,
  yesNo,
  type Row,
} from '../report.ts';
import { CHILD_TIMEOUT_MS, roundTripRow } from '../roundtrip.ts';
import { cliPath, TOOL_DIR } from '../tool.ts';

const exec = promisify(execFile);

export const needsEngine = true;

const SETS = [
  'example',
  'golden',
  'operaton-examples',
  'operaton-tests',
  'operaton-other',
  'camunda-examples',
] as const;
export type PurposiveSet = (typeof SETS)[number];

/** The Operaton set of a path in that repository: its examples, its test resources, or neither. */
export const operatonSet = (path: string): PurposiveSet =>
  path.startsWith('examples/')
    ? 'operaton-examples'
    : /(^|\/)src\/test\//.test(path)
      ? 'operaton-tests'
      : 'operaton-other';

type Source = { key: string; set: PurposiveSet; file: string };

/** Compiles a `.bpmnscript` example with the CLI; relative paths keep messages free of absolute ones. */
export async function compile(
  source: string,
  workDir: string,
): Promise<{ xml: string } | { error: string }> {
  await copyFile(source, join(workDir, 'example.bpmnscript'));
  try {
    await exec(
      process.execPath,
      [cliPath, 'build', 'example.bpmnscript', '-o', 'example.bpmn', '--force'],
      {
        cwd: workDir,
        timeout: CHILD_TIMEOUT_MS,
        env: { ...process.env, FORCE_COLOR: '0' },
      },
    );
  } catch (e) {
    const { stderr } = e as { stderr?: string };
    return { error: stderr?.trim() || (e as Error).message };
  }
  return { xml: await readFile(join(workDir, 'example.bpmn'), 'utf8') };
}

export async function local(
  set: PurposiveSet,
  dir: string,
  ext: string,
): Promise<Source[]> {
  const found = (await readdir(dir)).filter((f) => f.endsWith(ext));
  if (found.length === 0) throw new Error(`no ${ext} files in ${dir}`);
  return found.map((f) => ({
    key: `${set}/${basename(f, ext)}`,
    set,
    file: join(dir, f),
  }));
}

/**
 * Every BPMN file of a pinned repository, keyed by its path in the repository
 * without the last extension: `a.bpmn20.xml` keeps `.bpmn20`, since Operaton has
 * an `a.bpmn` beside it.
 */
async function pinned(
  pin: Pin,
  setOf: (path: string) => PurposiveSet,
): Promise<Source[]> {
  const root = await fetchPinned(pin);
  return pinnedFiles(root, BPMN_FILE).map((p) => {
    const set = setOf(p);
    return {
      key: `${set}/${p.replace(/\.(bpmn|xml)$/, '')}`,
      set,
      file: join(root, p),
    };
  });
}

/** Gate on the engine, then round-trip and deploy the rebuild; the rebuild never changes the verdict. */
async function measure(
  engine: Engine,
  { key, set }: Source,
  input: { xml: string } | { error: string },
): Promise<Row> {
  const invalid = (message: string, deploysAsWritten?: boolean): Row => ({
    key,
    set,
    ...classify({ kind: 'invalid-input', reason: message }),
    deploysAsWritten,
    message,
  });
  if ('error' in input) return invalid(input.error);
  const written = await deploy(engine, input.xml, key);
  if (!written.deployed) return invalid(written.error ?? '', false);

  return {
    key,
    set,
    deploysAsWritten: true,
    ...(await roundTripRow(engine, input.xml, `${key} rebuilt`)),
  };
}

export async function run(ctx: { engine?: Engine; args: string[] }) {
  const engine = ctx.engine!;
  const sources = [
    ...(await local(
      'example',
      join(TOOL_DIR, 'examples', 'spring-boot', 'processes'),
      '.bpmnscript',
    )),
    ...(await local('golden', join(TOOL_DIR, 'tests', 'golden'), '.bpmn')),
    ...(await pinned(OPERATON, operatonSet)),
    ...(await pinned(CAMUNDA_EXAMPLES, () => 'camunda-examples')),
  ].sort((a, b) => (a.key < b.key ? -1 : 1));
  const twice = sources.filter((x, i) => sources[i - 1]?.key === x.key);
  if (twice.length > 0)
    throw new Error(`duplicate keys: ${twice.map((x) => x.key).join(', ')}`);
  const counts = Object.fromEntries(
    SETS.map((s) => [s, sources.filter((x) => x.set === s).length]),
  );
  const empty = SETS.filter((s) => counts[s] === 0);
  if (empty.length > 0) throw new Error(`no models in ${empty.join(', ')}`);

  const rows: Row[] = [];
  const scratch = await mkdtemp(join(tmpdir(), 'purposive-build-'));
  try {
    for (const [i, source] of sources.entries()) {
      process.stderr.write(`[${i + 1}/${sources.length}] ${source.key}\n`);
      const input =
        source.set === 'example'
          ? await compile(source.file, scratch)
          : { xml: await readFile(source.file, 'utf8') };
      rows.push(await measure(engine, source, input));
    }
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
  const files = (pin: Pin, prefix: string) => ({
    repo: pin.repo,
    commit: pin.commit,
    files: sources.filter((x) => x.set.startsWith(prefix)).length,
  });
  return {
    inputs: {
      operaton: files(OPERATON, 'operaton-'),
      camundaExamples: files(CAMUNDA_EXAMPLES, 'camunda-'),
      counts,
    },
    rows,
  };
}

/** Per set: the shared tables, refusals by reason, divergences by kind, then one line per model in key order. */
export function render(rows: Row[]): string {
  return SETS.map((set) => {
    const mine = rows.filter((r) => r.set === set);
    const name = (r: Row) => r.key.slice(set.length + 1);
    const refusals = refusalTable(mine, name);
    const divergences = divergenceTable(mine, name);
    return [
      `## ${set} (${mine.length})`,
      '',
      sharedTables(mine),
      ...(refusals ? [refusals] : []),
      ...(divergences ? [divergences] : []),
      '| Model | Deploys as written | Category | Exceptions | Rebuild deploys | Construct or step |',
      '| --- | --- | --- | --- | --- | --- |',
      ...mine.map(
        (r) =>
          `| ${name(r)} | ${yesNo(r.deploysAsWritten)} | ${r.category} | ${r.exceptions.map(tolerance).join(', ') || '-'} | ${yesNo(r.rebuildDeploys)} | ${r.construct ?? r.step ?? '-'} |`,
      ),
      '',
      '',
    ].join('\n');
  }).join('');
}
