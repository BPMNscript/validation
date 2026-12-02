import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { classify, type Measurement } from '../classify.ts';
import { sharedTables, tolerance, type Row } from '../report.ts';
import { TOOL_DIR } from '../tool.ts';

export const needsEngine = false;

/** `FUZZ_SHUFFLE` per ordering: unset keeps document order. */
const ORDERINGS = {
  document: undefined,
  reverse: 'reverse',
  shuffled: '1',
} as const;
type Ordering = keyof typeof ORDERINGS;

/** The seed range a run without `--seeds` covers; the README states it. */
export const DEFAULT_SEEDS = '1-2000';

/** One line of the fuzz suite's `results.jsonl`, as far as this stage reads it. */
export type FuzzRow = {
  seed: number;
  valid: boolean;
  statements?: number;
  outcome?: {
    cls: string;
    symptom: string;
    comparison?: 'same' | 'canonical' | 'restructured' | 'changed';
    normalizations?: string[][];
    printWarningCategories: string[];
    importWarningCategories: string[];
    secondPassStable?: boolean;
    /** Present only when the first import succeeded. */
    engineReadDrops?: number;
  };
};

function measure(r: FuzzRow): Measurement {
  const o = r.outcome;
  if (!o) return { kind: 'invalid-input', reason: 'generated program invalid' };
  // A compared row always reached its first import, so a missing count is a
  // fuzz-suite defect, not a row without drops.
  const drops = (): number => {
    if (o.engineReadDrops === undefined)
      throw new Error(`${o.cls} seed ${r.seed} carries no engine-read drops`);
    return o.engineReadDrops;
  };
  switch (o.cls) {
    case 'crash':
    case 'timeout':
    case 'import-refused':
    case 'dsl-invalid':
      return { kind: 'tool-error', step: o.cls, message: o.symptom };
    case 'silent-change':
    case 'warned-restructuring':
      return {
        kind: 'compared',
        level: 'changed',
        normalizations: [],
        engineReadDrops: drops(),
      };
    case 'clean':
      if (!o.comparison)
        throw new Error(`clean seed ${r.seed} carries no comparison`);
      return {
        kind: 'compared',
        level: o.comparison,
        normalizations: o.normalizations ?? [],
        engineReadDrops: drops(),
      };
    default:
      throw new Error(`unknown fuzz class ${o.cls} (seed ${r.seed})`);
  }
}

/** Maps one fuzz row to a result row. */
export function toRow(ordering: Ordering, r: FuzzRow): Row {
  const o = r.outcome;
  const { category, exceptions } = classify(measure(r));
  return {
    key: `${ordering}/${String(r.seed).padStart(5, '0')}`,
    ordering,
    seed: r.seed,
    statements: r.statements,
    category,
    exceptions,
    ...(o && { cls: o.cls }),
    ...(o?.comparison && { level: o.comparison }),
    ...(o && o.symptom !== 'clean' && { symptom: o.symptom }),
    printWarnings: o?.printWarningCategories ?? [],
    ...(o && {
      warned:
        o.printWarningCategories.length + o.importWarningCategories.length > 0,
    }),
    ...(o?.engineReadDrops !== undefined && {
      engineReadDrops: o.engineReadDrops,
    }),
    ...(o?.secondPassStable !== undefined && {
      secondPassStable: o.secondPassStable,
    }),
  };
}

function parseSeeds(args: string[]): { first: number; last: number } {
  const at = args.indexOf('--seeds');
  const spec = at >= 0 ? args[at + 1] : DEFAULT_SEEDS;
  const m = /^(\d+)-(\d+)$/.exec(spec ?? '');
  if (!m || Number(m[1]) > Number(m[2]))
    throw new Error('--seeds needs a range such as 1-2000');
  return { first: Number(m[1]), last: Number(m[2]) };
}

/** Says so unless `rows` hold exactly the seeds `first..last`, once each. */
export function seedMismatch(
  rows: readonly FuzzRow[],
  first: number,
  last: number,
): string | undefined {
  const seeds = rows.map((r) => r.seed).sort((a, b) => a - b);
  const exact =
    seeds.length === last - first + 1 && seeds.every((s, i) => s === first + i);
  return exact
    ? undefined
    : `seeds ${first}-${last} were not each run once (${seeds.length} rows)`;
}

/**
 * Runs the fuzz suite where it lives and reads its rows. Its exit code is
 * ignored because the suite fails whenever any seed fails, which is a
 * measurement; only a missing row or summary makes the run incomplete. The
 * output directory is scratch because the suite also writes time-bounded
 * minimized programs there, which are diagnostics and never results.
 */
async function fuzz(
  ordering: Ordering,
  first: number,
  last: number,
): Promise<{ rows: FuzzRow[]; tree: string }> {
  const n = last - first + 1;
  const dir = mkdtempSync(join(tmpdir(), 'fuzz-'));
  try {
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      FUZZ_N: `${n}`,
      FUZZ_SEED: `${first}`,
      FUZZ_OUT: dir,
      FUZZ_SHUFFLE: ORDERINGS[ordering],
    };
    await promisify(execFile)(
      'npx',
      ['vitest', 'run', '--project', 'unit', 'fuzz.test.ts'],
      { cwd: join(TOOL_DIR, 'tests'), env, maxBuffer: 1 << 28 },
    ).catch(() => undefined);
    const rows = readFileSync(join(dir, 'results.jsonl'), 'utf8')
      .split('\n')
      .filter(Boolean)
      .map((l) => JSON.parse(l) as FuzzRow);
    const summary = JSON.parse(readFileSync(join(dir, 'summary.json'), 'utf8'));
    const mismatch = seedMismatch(rows, first, last);
    if (mismatch !== undefined) throw new Error(`${ordering}: ${mismatch}`);
    return { rows, tree: summary.invocation.tree };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export async function run(ctx: { args: string[] }) {
  const { first, last } = parseSeeds(ctx.args);
  const rows: Row[] = [];
  const trees: Record<string, string> = {};
  for (const ordering of Object.keys(ORDERINGS) as Ordering[]) {
    const out = await fuzz(ordering, first, last);
    trees[ordering] = out.tree;
    rows.push(...out.rows.map((r) => toRow(ordering, r)));
  }
  return {
    inputs: {
      seeds: `${first}-${last}`,
      orderings: Object.keys(ORDERINGS),
      trees,
    },
    rows,
  };
}

const pct = (n: number, d: number) =>
  d === 0 ? 'n/a' : `${((100 * n) / d).toFixed(1)}%`;

export function render(rows: Row[]): string {
  return `${sharedTables(rows)}\n${Object.keys(ORDERINGS)
    .map((ordering) =>
      section(
        ordering,
        rows.filter((r) => r.ordering === ordering),
      ),
    )
    .join('\n')}`;
}

function section(ordering: string, rows: Row[]): string {
  const valid = rows.filter((r) => r.category !== 'INVALID_INPUT');
  const cleanPrint = valid.filter(
    (r) => r.cls === 'clean' && (r.printWarnings as string[]).length === 0,
  ).length;
  const reached = valid.filter((r) => r.secondPassStable !== undefined);
  const stable = reached.filter((r) => r.secondPassStable).length;

  const categories = new Map<string, number>();
  const exceptions = new Map<string, number>();
  const defects = new Map<string, { count: number; example: number }>();
  for (const r of rows) {
    categories.set(r.category, (categories.get(r.category) ?? 0) + 1);
    for (const e of r.exceptions)
      exceptions.set(e, (exceptions.get(e) ?? 0) + 1);
    if (typeof r.symptom === 'string') {
      const d = defects.get(r.symptom) ?? {
        count: 0,
        example: r.seed as number,
      };
      d.count++;
      defects.set(r.symptom, d);
    }
  }
  const list = (m: Map<string, number>, label: (k: string) => string) =>
    [...m].map(([k, n]) => `- ${label(k)}: ${n}`).join('\n') || '- none';

  return [
    `## Ordering: ${ordering}`,
    '',
    `- Generated: ${rows.length}`,
    `- Valid: ${valid.length}`,
    `- Clean print rate: ${cleanPrint} of ${valid.length} (${pct(cleanPrint, valid.length)})`,
    `- Second print stable: ${stable} of ${reached.length} (${pct(stable, reached.length)})`,
    '',
    'Categories',
    '',
    list(categories, (k) => k),
    '',
    'Exceptions',
    '',
    list(exceptions, tolerance),
    '',
    'Defect classes',
    '',
    '| Symptom | Seeds | Example seed |',
    '| --- | ---: | ---: |',
    ...[...defects]
      .sort((a, b) => b[1].count - a[1].count || (a[0] < b[0] ? -1 : 1))
      .map(([s, d]) => `| ${s} | ${d.count} | ${d.example} |`),
    '',
    '',
  ].join('\n');
}
