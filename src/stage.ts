import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { TOLERANCES } from './classify.ts';
import {
  ENGINE_ADDITIONS,
  ENGINE_ENV,
  ENGINE_IMAGE,
  startEngine,
  type Engine,
} from './engine.ts';
/** What `results.jsonl` needs of a row; round-trip stages write a `Row` of `report.ts`. */
export type StageRow = { key: string } & Record<string, unknown>;
import { ensureTool, type ToolProvenance } from './tool.ts';

/** What every module in `src/stages/` exports. */
export type Stage = {
  needsEngine: boolean;
  run(ctx: {
    engine?: Engine;
    args: string[];
  }): Promise<{ inputs: Record<string, unknown>; rows: StageRow[] }>;
  /**
   * The report body after the run header, shared tables included: a stage prints them per population it keeps apart.
   * `inputs` is what `run` returned, for numbers that are not rows.
   */
  render(rows: StageRow[], inputs: Record<string, unknown>): string;
};

const ROOT = resolve(import.meta.dirname, '..');
const STAGES = join(ROOT, 'src', 'stages');

/**
 * Compares the tolerance table with the helper's normalization names, order
 * included, and describes the mismatch. A helper that gains, loses or reorders
 * a normalization must stop a run instead of being classified by a stale table.
 */
export function toleranceDrift(names: readonly string[]): string | undefined {
  const table = Object.keys(TOLERANCES);
  if (table.join('\n') === names.join('\n')) return undefined;
  return [
    "The tolerance table in src/classify.ts does not match the helper's NORMALIZATIONS.",
    `  tolerances: ${table.join(', ')}`,
    `  helper:     ${names.join(', ')}`,
  ].join('\n');
}

/**
 * Writes `results.jsonl`: one row per line, sorted by key with a plain code
 * unit comparison (locale-independent), so a re-run is byte-identical.
 */
export function writeResults(out: string, rows: readonly StageRow[]): void {
  const sorted = [...rows].sort((a, b) =>
    a.key < b.key ? -1 : a.key > b.key ? 1 : 0,
  );
  sorted.forEach((r, i) => {
    if (i > 0 && sorted[i - 1]!.key === r.key)
      throw new Error(`duplicate row key ${r.key}`);
  });
  mkdirSync(out, { recursive: true });
  writeFileSync(
    join(out, 'results.jsonl'),
    sorted.map((r) => `${JSON.stringify(r)}\n`).join(''),
  );
}

/** `results/` is excluded because the stages write their output there. */
export function evaluationCommit(cwd = ROOT): {
  commit: string;
  dirty: boolean;
} {
  const git = (...args: string[]) =>
    execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  return {
    commit: git('rev-parse', 'HEAD'),
    dirty: git('status', '--porcelain', '--', '.', ':(exclude)results') !== '',
  };
}

function header(
  name: string,
  finished: string,
  tool: ToolProvenance,
  engine: Engine | undefined,
  evaluation: { commit: string; dirty: boolean },
): string {
  return [
    `# Stage ${name}`,
    '',
    `- Run: ${finished}`,
    `- BPMNscript: ${tool.tag ?? 'untagged'} ${tool.sha}`,
    ...(engine ? [`- Operaton: ${engine.version} (${ENGINE_IMAGE})`] : []),
    `- Evaluation repository: ${evaluation.commit}${evaluation.dirty ? ' (dirty)' : ''}`,
    '',
    '',
  ].join('\n');
}

function stageNames(): string[] {
  return existsSync(STAGES)
    ? readdirSync(STAGES)
        .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
        .map((f) => f.slice(0, -'.ts'.length))
        .sort()
    : [];
}

async function main(argv: string[]): Promise<void> {
  const [name, ...rest] = argv;
  const available = stageNames();
  if (name === undefined || !available.includes(name)) {
    console.error(
      `usage: npm run stage -- <stage> [--out <dir>] [stage flags]\nstages: ${available.join(', ') || '(none)'}`,
    );
    process.exitCode = 2;
    return;
  }
  const outAt = rest.indexOf('--out');
  if (outAt >= 0 && rest[outAt + 1] === undefined)
    throw new Error('--out needs a directory');
  const out =
    outAt >= 0 ? resolve(rest[outAt + 1]!) : join(ROOT, 'results', name);
  const args = outAt >= 0 ? rest.toSpliced(outAt, 2) : rest;

  const started = new Date().toISOString();
  // Read before the run writes into the default output directory.
  const evaluation = evaluationCommit();
  const tool = await ensureTool();
  const { NORMALIZATIONS } =
    await import('../.tool/bpmnscript/tests/helpers/model-equivalence.ts');
  const drift = toleranceDrift(NORMALIZATIONS);
  if (drift !== undefined) {
    console.error(drift);
    process.exitCode = 1;
    return;
  }

  const stage: Stage = await import(
    pathToFileURL(join(STAGES, `${name}.ts`)).href
  );
  const engine = stage.needsEngine ? await startEngine() : undefined;
  try {
    const { inputs, rows } = await stage.run({ engine, args });
    const finished = new Date().toISOString();
    writeResults(out, rows);
    const [image, digest] = ENGINE_IMAGE.split('@');
    const run = {
      stage: name,
      started,
      finished,
      tool,
      engine: engine
        ? {
            image,
            digest,
            additions: ENGINE_ADDITIONS,
            version: engine.version,
            env: ENGINE_ENV,
          }
        : null,
      evaluation,
      node: process.version,
      inputs,
    };
    writeFileSync(join(out, 'run.json'), `${JSON.stringify(run, null, 2)}\n`);
    writeFileSync(
      join(out, 'report.md'),
      header(name, finished, tool, engine, evaluation) +
        stage.render(rows, inputs),
    );
    console.log(`${rows.length} rows written to ${out}`);
  } finally {
    await engine?.stop();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main(process.argv.slice(2));
}
