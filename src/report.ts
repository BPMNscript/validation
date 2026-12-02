import { CATEGORIES, TOLERANCES, type Category } from './classify.ts';

/** One result row of a stage; stages add their own fields after these. */
export type Row = {
  key: string;
  category: Category;
  exceptions: string[];
} & Record<string, unknown>;

/** How a tolerance is printed everywhere, e.g. `(iii) pass-through-gateways`. */
export const tolerance = (name: string): string =>
  `(${TOLERANCES[name]!.numeral}) ${name}`;

/**
 * The rows of `uncontrolled-flow` where a run in which no condition holds
 * fails with an engine error naming the inserted gateway instead of the step.
 */
export const NO_MATCH = `${tolerance('uncontrolled-flow')}, engine error at the inserted gateway`;

const ALL_WARNED = 'DIVERGENT, every difference has a warning';
const SOME_UNWARNED = 'DIVERGENT, some difference has no warning';
const UNMATCHED = 'DIVERGENT, warned, not matched to elements';

/**
 * The line of the divergence split a row falls on, by whether every remaining
 * difference is on an element with a warning (see `unwarnedDifferences` in
 * `roundtrip.ts`). Rows without per-element data (generated programs) fall
 * back to `warned`. A divergent row with neither field cannot be placed, so
 * it stops the report instead of landing on a line by default.
 */
function divergenceLine(r: Row): string | undefined {
  if (r.category !== 'DIVERGENT') return undefined;
  if (typeof r.unwarnedDifferences === 'number')
    return r.unwarnedDifferences === 0 ? ALL_WARNED : SOME_UNWARNED;
  if (r.warned === true) return UNMATCHED;
  if (r.warned === false) return SOME_UNWARNED;
  throw new Error(
    `DIVERGENT row ${r.key} records neither unwarnedDifferences nor warned`,
  );
}

/** The divergence split; every divergent row falls on exactly one line. */
export const WARNED_DIVERGENCE: [string, (r: Row) => boolean][] = [
  ALL_WARNED,
  SOME_UNWARNED,
  UNMATCHED,
].map((line) => [line, (r: Row) => divergenceLine(r) === line]);

/**
 * The two rates a report states over the rows outside `INVALID_INPUT`. A pass is an
 * equivalent row; a strict pass also lost nothing Operaton reads, meaning its
 * `engineReadDrops` is 0 (a row that never reached an import has none and
 * is no pass).
 */
export const PASS_RATES: [string, (r: Row) => boolean][] = [
  [
    'pass: equivalent',
    (r) =>
      r.category === 'EQUIVALENT' || r.category === 'EQUIVALENT_BY_EXCEPTION',
  ],
  [
    'strict pass: nothing dropped that Operaton reads',
    (r) =>
      (r.category === 'EQUIVALENT' ||
        r.category === 'EQUIVALENT_BY_EXCEPTION') &&
      r.engineReadDrops === 0,
  ],
];

export const pct = (n: number, total: number): string =>
  total === 0 ? '-' : `${((100 * n) / total).toFixed(1)}%`;

/** A count with its share of `total`, e.g. `3 (33.3%)`. */
export const share = (n: number, total: number): string =>
  `${n} (${pct(n, total)})`;

/** A boolean cell; `-` when the row does not record the value. */
export const yesNo = (v: unknown): string =>
  v === undefined ? '-' : v ? 'yes' : 'no';

const table = (head: string, lines: [string, number | string][]): string =>
  [
    `| ${head} | Count |`,
    '| --- | ---: |',
    ...lines.map(([label, n]) => `| ${label} | ${n} |`),
    '',
  ].join('\n');

/**
 * The tables every stage report starts with: rows per category, the pass
 * rates, rows per real exception and the divergence split, each printed even
 * at zero so two reports line up.
 */
export function sharedTables(rows: readonly Row[]): string {
  const count = (pred: (r: Row) => boolean) => rows.filter(pred).length;
  const categories = table('Category', [
    ...CATEGORIES.map((c): [string, number] => [
      c,
      count((r) => r.category === c),
    ]),
    ['Total', rows.length],
  ]);
  const measured = rows.filter((r) => r.category !== 'INVALID_INPUT');
  const rates = table(
    'Pass rate',
    PASS_RATES.map(([label, p]): [string, string] => [
      label,
      share(measured.filter(p).length, measured.length),
    ]),
  );
  const exceptions = table(
    'Exception',
    Object.keys(TOLERANCES)
      .filter((n) => TOLERANCES[n]!.exception)
      .map((n): [string, number] => [
        tolerance(n),
        count((r) => r.exceptions.includes(n)),
      ])
      .concat([[NO_MATCH, count((r) => r.noMatchAtGateway === true)]]),
  );
  const warned = table(
    'Divergence',
    WARNED_DIVERGENCE.map(([label, p]): [string, number] => [label, count(p)]),
  );
  return `${categories}\n${rates}\n${exceptions}\n${warned}`;
}

/**
 * Refusals grouped by reason, most frequent first, each with the models it
 * covers as `name` prints them; empty when no row was refused.
 */
export function refusalTable(
  rows: readonly Row[],
  name: (r: Row) => string,
): string {
  const byReason = new Map<string, string[]>();
  for (const r of rows) {
    if (typeof r.reason !== 'string') continue;
    byReason.set(r.reason, [...(byReason.get(r.reason) ?? []), name(r)]);
  }
  if (byReason.size === 0) return '';
  return [
    '| Refusal | Count | Models |',
    '| --- | ---: | --- |',
    ...[...byReason]
      .sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1))
      .map(([c, ms]) => `| ${c} | ${ms.length} | ${ms.join(', ')} |`),
    '',
  ].join('\n');
}

/**
 * Divergence kinds (see `differenceKinds` in `roundtrip.ts`) by how many rows
 * show each, most frequent first, with up to three of those rows as `name`
 * prints them; empty when no row has one.
 */
export function divergenceTable(
  rows: readonly Row[],
  name: (r: Row) => string,
): string {
  const byKind = new Map<string, string[]>();
  for (const r of rows) {
    if (!Array.isArray(r.differenceKinds)) continue;
    for (const k of r.differenceKinds as string[]) {
      byKind.set(k, [...(byKind.get(k) ?? []), name(r)]);
    }
  }
  if (byKind.size === 0) return '';
  return [
    '| Divergence kind | Count | Examples |',
    '| --- | ---: | --- |',
    ...[...byKind]
      .sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1))
      .map(
        ([k, ms]) => `| ${k} | ${ms.length} | ${ms.slice(0, 3).join(', ')} |`,
      ),
    '',
  ].join('\n');
}
