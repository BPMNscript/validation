import {
  CATEGORIES,
  inRate,
  TOLERANCES,
  type Category,
  type RatedCategory,
} from './classify.ts';
import {
  PASS_RATE,
  share,
  tolerance,
  WARNED_DIVERGENCE,
  type Row,
} from './report.ts';
import { ALWAYS_FAILING_SHAPES } from '../.tool/bpmnscript/packages/transform/out/index.js';
import { BANDS } from './screen.ts';

/** A row of the corpus stage: one distinct content (SHA-1) of the frame that passed the prefilter. */
export type CorpusRow = Row & {
  /** Frame rows carrying this content. */
  copies: number;
  /** Distinct repositories among those rows. */
  repos: number;
  /** Flow nodes of the original XML, see `screen` in `screen.ts`. */
  size: number;
  band: string;
  deploysAsWritten: boolean;
  /** See `structuralKey` in `screen.ts`; `null` for a document the importer refused or failed on, and for one outside the population. */
  structure: string | null;
};

type Counts = { raw: number; sha1: number; structural: number };

/** The categories a deployable row can end in. */
const MEASURED = CATEGORIES.filter(inRate);
const EXCEPTIONS = Object.keys(TOLERANCES).filter(
  (n) => TOLERANCES[n]!.exception,
);

/**
 * What a structural group's members must share to count once. The band is
 * part of it so no member's band ever stands for the group's.
 */
const outcome = (r: CorpusRow) =>
  `${r.category}\t${r.exceptions.join(',')}\t${r.band}`;

/**
 * The counting units of the structural level: rows with one structural key
 * form a group, and a group counts once only when all its members end in the
 * same outcome. A group whose members disagree is split and every member counts
 * on its own; no member is ever chosen to represent a group. A row without a
 * key is its own unit.
 */
export function structuralUnits(rows: readonly CorpusRow[]) {
  const groups = new Map<string, CorpusRow[]>();
  for (const r of rows) {
    const k = r.structure ?? `sha1 ${r.key}`;
    groups.set(k, [...(groups.get(k) ?? []), r]);
  }
  const units: CorpusRow[][] = [];
  let merged = 0;
  let split = 0;
  for (const members of groups.values()) {
    if (new Set(members.map(outcome)).size === 1) {
      units.push(members);
      if (members.length > 1) merged++;
    } else {
      units.push(...members.map((m) => [m]));
      split++;
    }
  }
  return { units, merged, split };
}

/**
 * The counting core: the deployable population and its categories, passes,
 * exceptions and size bands at three levels. Raw weights each content by its frame
 * copies, SHA-1 counts contents, structural counts the units of
 * {@link structuralUnits}. `INVALID_INPUT` and `ALWAYS_FAILS` rows are outside
 * the population and every denominator; neither has a structural key, since
 * the importer reads neither.
 */
export function levels(all: readonly CorpusRow[]) {
  const rows = all.filter((r) => inRate(r.category));
  const { units, merged, split } = structuralUnits(rows);
  // Members of a unit share category, exceptions and band, so testing the first tests them all.
  const at = (p: (r: CorpusRow) => boolean): Counts => ({
    raw: rows.filter(p).reduce((n, r) => n + r.copies, 0),
    sha1: rows.filter(p).length,
    structural: units.filter((u) => p(u[0]!)).length,
  });
  const outside = (c: Category) => {
    const hit = all.filter((r) => r.category === c);
    return { raw: hit.reduce((n, r) => n + r.copies, 0), sha1: hit.length };
  };
  return {
    population: at(() => true),
    invalid: outside('INVALID_INPUT'),
    alwaysFails: outside('ALWAYS_FAILS'),
    categories: Object.fromEntries(
      MEASURED.map((c) => [c, at((r) => r.category === c)]),
    ) as Record<RatedCategory, Counts>,
    exceptions: Object.fromEntries(
      EXCEPTIONS.map((n) => [n, at((r) => r.exceptions.includes(n))]),
    ),
    passes: at(PASS_RATE[1]),
    bands: Object.fromEntries(
      BANDS.map((b) => [
        b,
        Object.fromEntries(
          MEASURED.map((c) => [c, at((r) => r.band === b && r.category === c)]),
        ),
      ]),
    ) as Record<string, Record<string, Counts>>,
    withoutStructure: rows.filter((r) => r.structure === null).length,
    merged,
    split,
  };
}

const table = (head: string[], lines: (string | number)[][]) =>
  [
    `| ${head.join(' | ')} |`,
    `| --- |${' ---: |'.repeat(head.length - 1)}`,
    ...lines.map((l) => `| ${l.join(' | ')} |`),
    '',
  ].join('\n');

/** Raw and SHA-1 counts per label, most contents first; a row may carry several labels. */
function byLabel(
  rows: readonly CorpusRow[],
  labels: (r: CorpusRow) => string[],
) {
  const counts = new Map<string, { raw: number; sha1: number }>();
  for (const r of rows)
    for (const l of new Set(labels(r))) {
      const c = counts.get(l) ?? { raw: 0, sha1: 0 };
      counts.set(l, { raw: c.raw + r.copies, sha1: c.sha1 + 1 });
    }
  return [...counts]
    .sort((a, b) => b[1].sha1 - a[1].sha1 || (a[0] < b[0] ? -1 : 1))
    .map(([l, c]) => [l, c.raw, c.sha1]);
}

type Inputs = {
  frame: {
    source: { doi?: string; version?: string; path?: string };
    sha256: string;
    rows: number;
    artifacts: number;
    repositories: number;
  };
  acquisition: { started: string; finished: string; limit: number | null };
  decay: {
    repositories: {
      total: number;
      resolved: number;
      branchMissing: number;
      unavailable: number;
    };
    artifacts: Record<
      'total' | 'intact' | 'changed' | 'missing' | 'unavailable',
      number
    >;
    /** The frame's rows that name no file, left out of every decay number. */
    placeholder: { contents: number; rows: number };
  };
  screening: Record<string, number>;
};

export function render(all: Row[], inputs: Record<string, unknown>): string {
  const rows = all as CorpusRow[];
  const { frame, acquisition, decay, screening } = inputs as Inputs;
  const l = levels(rows);
  const population = rows.filter((r) => inRate(r.category));
  const { repositories: rep, artifacts: art } = decay;
  const source = frame.source.doi
    ? `${frame.source.doi} (version ${frame.source.version})`
    : frame.source.path;
  const triple = (c: Counts) => [
    share(c.raw, l.population.raw),
    share(c.sha1, l.population.sha1),
    share(c.structural, l.population.structural),
  ];
  const inventoried = population.filter((r) => r.inventory !== undefined);
  const inv = (r: CorpusRow) =>
    r.inventory as {
      layoutRegenerated: boolean;
      idsReplaced: number;
      gatewayLabelsDropped: number;
      labels: { original: number; preserved: number };
    };
  const sum = (f: (r: CorpusRow) => number, weighted: boolean) =>
    inventoried.reduce((n, r) => n + f(r) * (weighted ? r.copies : 1), 0);
  const labels = (w: boolean) =>
    `${sum((r) => inv(r).labels.preserved, w)} of ${sum((r) => inv(r).labels.original, w)}`;
  const atRawAndSha1 = ([label, p]: [string, (r: Row) => boolean]) => {
    const hit = population.filter(p);
    return [
      label,
      share(
        hit.reduce((n, r) => n + r.copies, 0),
        l.population.raw,
      ),
      share(hit.length, l.population.sha1),
    ];
  };
  const optional = (title: string, head: string[], lines: unknown[][]) =>
    lines.length === 0
      ? []
      : [`## ${title}`, '', table(head, lines as string[][])];

  return [
    '## Frame and decay',
    '',
    `Frame ${source}, sha256 ${frame.sha256}${acquisition.limit === null ? '' : `, first ${acquisition.limit} contents only`}.`,
    `Acquired from ${acquisition.started} to ${acquisition.finished}.`,
    '',
    table(
      ['Frame', 'Count'],
      [
        ['Rows', frame.rows],
        ['Distinct contents', frame.artifacts],
        ['Repositories', frame.repositories],
      ],
    ),
    table(
      ['Repository and branch', 'Count'],
      [
        ['resolved', share(rep.resolved, rep.total)],
        ['branch missing', share(rep.branchMissing, rep.total)],
        ['unavailable', share(rep.unavailable, rep.total)],
        ['Total', rep.total],
      ],
    ),
    table(
      ['Content', 'Count'],
      [
        ...(['intact', 'changed', 'missing', 'unavailable'] as const).map(
          (s) => [s, share(art[s], art.total)],
        ),
        ['Total', art.total],
        [
          'Placeholder rows (no file, not counted above)',
          decay.placeholder.rows,
        ],
      ],
    ),
    '## Screening',
    '',
    table(
      ['Step', 'Count'],
      [
        ['Intact contents', art.intact],
        ...Object.entries(screening)
          .filter(([reason]) => reason !== 'prefiltered')
          .map(([reason, n]) => [`screened out: ${reason}`, n]),
        ['Prefiltered', screening.prefiltered!],
        ['Not deployed (INVALID_INPUT)', l.invalid.sha1],
        [
          'Contains an element Operaton fails on whenever a run reaches it (ALWAYS_FAILS)',
          l.alwaysFails.sha1,
        ],
        [
          'Deployed, sent through the round trip (population)',
          l.population.sha1,
        ],
      ],
    ),
    '## Outcomes',
    '',
    'Each cell is a count and its share of the deployable population at that level.',
    'Raw weights every content by its frame copies, SHA-1 counts distinct contents, and structural counts structural groups, a group whose members disagree counting each member.',
    '',
    table(
      ['Category', 'Raw', 'SHA-1', 'Structural'],
      [
        ...MEASURED.map((c) => [c, ...triple(l.categories[c])]),
        ['Total', l.population.raw, l.population.sha1, l.population.structural],
      ],
    ),
    // The pass rate depends on the category alone, which every member of a
    // structural unit shares.
    table(
      ['Pass rate', 'Raw', 'SHA-1', 'Structural'],
      [[PASS_RATE[0], ...triple(l.passes)]],
    ),
    table(
      ['Exception', 'Raw', 'SHA-1', 'Structural'],
      EXCEPTIONS.map((n) => [tolerance(n), ...triple(l.exceptions[n]!)]),
    ),
    // A unit can mix warnings, which its key does not cover, so the divergence
    // split stops at SHA-1.
    table(['Divergence', 'Raw', 'SHA-1'], WARNED_DIVERGENCE.map(atRawAndSha1)),
    '## Size bands',
    '',
    table(
      ['Band', 'Level', ...MEASURED, 'Total'],
      BANDS.flatMap((b) =>
        (['raw', 'sha1', 'structural'] as const).map((level) => {
          const cells = MEASURED.map((c) => l.bands[b]![c]![level]);
          return [
            b,
            { raw: 'Raw', sha1: 'SHA-1', structural: 'Structural' }[level],
            ...cells,
            cells.reduce((n, x) => n + x, 0),
          ];
        }),
      ),
    ),
    '## Structural groups',
    '',
    table(
      ['Structural groups', 'Count'],
      [
        ['Contents without a structural key (SHA-1 only)', l.withoutStructure],
        ['Groups of several contents counted once', l.merged],
        ['Groups split because their members disagree', l.split],
      ],
    ),
    '## Always fails',
    '',
    'Originals that deploy but contain an element Operaton fails on whenever a run reaches it, filtered out before the round trip and outside every rate.',
    '',
    table(
      ['Always fails, by shape', 'Raw', 'SHA-1', 'First row'],
      ALWAYS_FAILING_SHAPES.map((shape) => {
        const hit = rows.filter(
          (r) => r.category === 'ALWAYS_FAILS' && r.shape === shape,
        );
        return [
          shape,
          hit.reduce((n, r) => n + r.copies, 0),
          hit.length,
          hit[0] ? String(hit[0].message) : '-',
        ];
      }),
    ),
    ...optional(
      'Refusals',
      ['Refusal', 'Raw', 'SHA-1'],
      byLabel(population, (r) =>
        typeof r.reason === 'string' ? [r.reason] : [],
      ),
    ),
    ...optional(
      'Divergence kinds',
      ['Divergence kind', 'Raw', 'SHA-1'],
      byLabel(population, (r) => (r.differenceKinds as string[]) ?? []),
    ),
    ...optional(
      'Tool errors',
      ['Step', 'Raw', 'SHA-1'],
      byLabel(population, (r) =>
        r.category === 'TOOL_ERROR' ? [String(r.step)] : [],
      ),
    ),
    '## Information loss',
    '',
    table(
      ['Inventory', 'Raw', 'SHA-1'],
      [
        ['Compared rows', sum(() => 1, true), inventoried.length],
        [
          'Layout regenerated',
          sum((r) => Number(inv(r).layoutRegenerated), true),
          sum((r) => Number(inv(r).layoutRegenerated), false),
        ],
        [
          'Ids replaced',
          sum((r) => Number(inv(r).idsReplaced > 0), true),
          sum((r) => Number(inv(r).idsReplaced > 0), false),
        ],
        [
          'Gateway labels dropped',
          sum((r) => Number(inv(r).gatewayLabelsDropped > 0), true),
          sum((r) => Number(inv(r).gatewayLabelsDropped > 0), false),
        ],
        ['Labels preserved', labels(true), labels(false)],
      ],
    ),
  ].join('\n');
}
