import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  irToDsl,
  xmlToIr,
} from '../../.tool/bpmnscript/packages/transform/out/index.js';
// @ts-expect-error bpmn-moddle ships no declarations resolvable from this package
import { BpmnModdle } from '../../.tool/bpmnscript/node_modules/bpmn-moddle/dist/index.js';
import {
  BPMN_FILE,
  CAMUNDA_EXAMPLES,
  fetchPinned,
  MIWG,
  OPERATON,
  pinnedFiles,
} from '../fetch.ts';
import { compile, local, operatonSet } from '../stages/purposive.ts';
import { TOOL_DIR } from '../tool.ts';
import { corpusBlob, readResults } from './inputs.ts';
import { mdTable, share } from './table.ts';

const MARKER = '// unstructured region: hand-repair required';
const DROPPED = new RegExp(`^${MARKER} \\(route into '(.+)' left out\\)$`);
const DEGRADED = new RegExp(
  `^${MARKER} \\(split '(.+)' printed as jumps, was ([\\w-]+)\\)$`,
);
const FLOW_CONTAINERS = ['process', 'subprocess', 'transaction'];

// Where a `goto` is printed; the first that applies wins.
export const PLACEMENTS = ['degraded', 'handler', 'block', 'top'] as const;
export type Placement = (typeof PLACEMENTS)[number];

export type Marker = { kind: 'dropped' } | { kind: 'degraded'; was: string };

/**
 * Relies on the printer opening every block on a line ending in `{` and closing
 * it on a line starting with `}`; fenced script and template bodies are skipped.
 * Placement precedence: `degraded` (the if-chain right after a degraded-split
 * marker), `handler` (an `on ...` block), `block` (any other block), `top`.
 */
export function scan(source: string) {
  const stack: { keyword: string; degraded: boolean }[] = [];
  const gotos: Placement[] = [];
  const markers: Marker[] = [];
  let pending: number | undefined;
  // The text before an open fence; a fenced condition opens its block after the closing ticks.
  let fence: string | undefined;
  for (const [n, raw] of source.split('\n').entries()) {
    let line = raw.trim();
    const ticks = line.split('```').length - 1;
    if (fence !== undefined) {
      if (ticks % 2 === 0) continue;
      line = fence + line.slice(line.lastIndexOf('```') + 3);
      fence = undefined;
    } else if (ticks % 2) {
      fence = line.slice(0, line.indexOf('```'));
      continue;
    }
    const depth = stack.length;
    if (line.startsWith(MARKER)) {
      const degraded = DEGRADED.exec(line);
      if (degraded === null && !DROPPED.test(line))
        throw new Error(`unknown marker form: ${line}`);
      if (degraded) {
        markers.push({ kind: 'degraded', was: degraded[2]! });
        pending = depth;
      } else markers.push({ kind: 'dropped' });
      continue;
    }
    if (line === '' || line.startsWith('//')) continue;
    const degradedHere = pending === depth;
    if (line.startsWith('}')) {
      const closed = stack.pop();
      if (closed === undefined)
        throw new Error(`unbalanced close at line ${n + 1}`);
      // `} else {` continues the chain it closes; a bare `} {` opens the body after a listener block.
      if (line.endsWith('{'))
        stack.push({
          keyword: line.slice(1, -1).trim().split(/\s+/)[0] || closed.keyword,
          degraded: closed.degraded,
        });
      else if (pending !== undefined && pending > stack.length)
        pending = undefined;
      continue;
    }
    if (/^goto \S/.test(line)) {
      const frames = stack.slice(1);
      gotos.push(
        degradedHere || frames.some((f) => f.degraded)
          ? 'degraded'
          : frames.some((f) => f.keyword === 'on')
            ? 'handler'
            : frames.some((f) => !FLOW_CONTAINERS.includes(f.keyword))
              ? 'block'
              : 'top',
      );
      if (degradedHere) pending = undefined;
      continue;
    }
    if (line.endsWith('{'))
      stack.push({
        keyword: line.split(/\s+/)[0]!.split('(')[0]!,
        degraded: degradedHere,
      });
    if (degradedHere) pending = undefined;
  }
  if (stack.length > 0 || fence !== undefined)
    throw new Error('unbalanced at end of source');
  return { gotos, markers };
}

type Input = {
  key: string;
  set: string;
  category: string;
  band?: string;
  xml: () => Promise<string>;
};

const ACCEPTED = [
  'EQUIVALENT',
  'EQUIVALENT_BY_EXCEPTION',
  'DIVERGENT',
  'TOOL_ERROR',
];

async function inputs(scratch: string): Promise<Input[]> {
  const out: Input[] = [];
  for (const r of readResults('corpus').filter((r) =>
    ACCEPTED.includes(r.category),
  )) {
    const sha = r.key.split('/')[1]!;
    out.push({
      key: r.key,
      set: 'corpus',
      category: r.category,
      band: r.band,
      xml: () => readFile(corpusBlob(sha), 'utf8'),
    });
  }

  const files = new Map<string, string>();
  const add = (list: { key: string; file: string }[]) =>
    list.forEach((x) => files.set(x.key, x.file));
  add(
    await local(
      'example',
      join(TOOL_DIR, 'examples', 'spring-boot', 'processes'),
      '.bpmnscript',
    ),
  );
  add(await local('golden', join(TOOL_DIR, 'tests', 'golden'), '.bpmn'));
  for (const [pin, setOf] of [
    [OPERATON, operatonSet],
    [CAMUNDA_EXAMPLES, () => 'camunda-examples'],
  ] as const) {
    const root = await fetchPinned(pin);
    add(
      pinnedFiles(root, BPMN_FILE).map((p) => ({
        key: `${setOf(p)}/${p.replace(/\.(bpmn|xml)$/, '')}`,
        file: join(root, p),
      })),
    );
  }
  for (const r of readResults('purposive').filter((r) =>
    ACCEPTED.includes(r.category),
  )) {
    const file = files.get(r.key);
    if (file === undefined) throw new Error(`no source for ${r.key}`);
    out.push({
      key: r.key,
      set: r.set,
      category: r.category,
      xml:
        r.set === 'example'
          ? () =>
              compile(file, scratch).then((c) => {
                if ('error' in c) throw new Error(`${r.key}: ${c.error}`);
                return c.xml;
              })
          : () => readFile(file, 'utf8'),
    });
  }

  const miwg = join(await fetchPinned(MIWG), 'Reference');
  for (const r of readResults('miwg').filter(
    (r) => r.conformant && ACCEPTED.includes(r.category),
  ))
    out.push({
      key: r.key,
      set: 'miwg',
      category: r.category,
      xml: () => readFile(join(miwg, `${r.key.split('/')[1]}.bpmn`), 'utf8'),
    });
  return out;
}

async function gatewayCount(xml: string): Promise<number> {
  const { rootElement } = await new BpmnModdle().fromXML(xml);
  const walk = (elements: any[] = []): number =>
    elements.reduce(
      (n, el) =>
        n +
        (String(el.$type).endsWith('Gateway') ? 1 : 0) +
        walk(el.flowElements),
      0,
    );
  return (rootElement.rootElements ?? [])
    .filter((r: any) => r.$type === 'bpmn:Process')
    .reduce((n: number, p: any) => n + walk(p.flowElements), 0);
}

export type ModelRow = {
  key: string;
  set: string;
  category: string;
  band?: string;
  gateways: number;
  gotos: Record<Placement, number>;
  markers: { dropped: number; degraded: Record<string, number> };
};

const total = (r: ModelRow) => PLACEMENTS.reduce((n, p) => n + r.gotos[p], 0);
const degradedMarkers = (r: ModelRow) =>
  Object.values(r.markers.degraded).reduce((a, b) => a + b, 0);
const marked = (r: ModelRow) => r.markers.dropped + degradedMarkers(r) > 0;

const SETS = [
  'corpus',
  'example',
  'golden',
  'operaton-examples',
  'operaton-tests',
  'operaton-other',
  'camunda-examples',
  'miwg',
];
const BANDS = ['1-10', '11-25', '26-50', '51+'];
const OUTCOMES: [string, (c: string) => boolean][] = [
  ['EQUIVALENT, EQUIVALENT_BY_EXCEPTION', (c) => c.startsWith('EQUIVALENT')],
  ['DIVERGENT', (c) => c === 'DIVERGENT'],
  ['TOOL_ERROR', (c) => c === 'TOOL_ERROR'],
];

const HEAD = [
  'Group',
  'Models',
  'Neither',
  'Goto',
  'Marker',
  'Dropped edge',
  'Degraded split',
];

function summary(name: string, rows: ModelRow[]): (string | number)[] {
  const n = rows.length;
  const count = (p: (r: ModelRow) => boolean) =>
    share(rows.filter(p).length, n);
  return [
    name,
    n,
    count((r) => total(r) === 0 && !marked(r)),
    count((r) => total(r) > 0),
    count(marked),
    count((r) => r.markers.dropped > 0),
    count((r) => degradedMarkers(r) > 0),
  ];
}

const groups = (list: [string, ModelRow[]][]) =>
  mdTable(
    HEAD,
    list.filter(([, r]) => r.length > 0).map(([n, r]) => summary(n, r)),
    [1, 2, 3, 4, 5, 6],
  );

export function render(rows: ModelRow[], spotCheck: string): string {
  const corpus = rows.filter((r) => r.set === 'corpus');
  const rest = rows.filter((r) => r.set !== 'corpus');
  const byGateways = (rs: ModelRow[]): [string, ModelRow[]][] => [
    ['no gateway', rs.filter((r) => r.gateways === 0)],
    ['with a gateway', rs.filter((r) => r.gateways > 0)],
  ];
  const byOutcome = (rs: ModelRow[]): [string, ModelRow[]][] =>
    OUTCOMES.map(([n, p]) => [n, rs.filter((r) => p(r.category))]);
  const noGateway = byGateways(corpus)[0]![1].filter((r) => total(r) > 0);
  const placement = (rs: ModelRow[]) => {
    const n = rs.reduce((a, r) => a + total(r), 0);
    return [
      n,
      ...PLACEMENTS.map((p) =>
        share(
          rs.reduce((a, r) => a + r.gotos[p], 0),
          n,
        ),
      ),
    ];
  };
  const kinds = (rs: ModelRow[]) => {
    const was = [
      ...new Set(rs.flatMap((r) => Object.keys(r.markers.degraded))),
    ].sort();
    return [
      [
        'dropped edge',
        rs.filter((r) => r.markers.dropped > 0),
        (r: ModelRow) => r.markers.dropped,
      ],
      ...was.map((w) => [
        `degraded split, was ${w}`,
        rs.filter((r) => (r.markers.degraded[w] ?? 0) > 0),
        (r: ModelRow) => r.markers.degraded[w] ?? 0,
      ]),
    ] as [string, ModelRow[], (r: ModelRow) => number][];
  };
  return [
    `Models printed: ${rows.length}.`,
    'Neither means no goto and no marker.',
    '',
    '## Per set',
    '',
    groups(SETS.map((s) => [s, rows.filter((r) => r.set === s)])),
    '## Corpus by size band (flow nodes)',
    '',
    groups(BANDS.map((b) => [b, corpus.filter((r) => r.band === b)])),
    '## By gateways in the original',
    '',
    groups([
      ...byGateways(corpus).map(([n, r]): [string, ModelRow[]] => [
        `corpus, ${n}`,
        r,
      ]),
      ...byGateways(rest).map(([n, r]): [string, ModelRow[]] => [
        `other sets, ${n}`,
        r,
      ]),
    ]),
    `Corpus models without a gateway that have a goto: ${noGateway.length}, of which ${noGateway.filter((r) => r.gotos.handler === total(r)).length} only in handler bodies.`,
    '',
    '## By outcome',
    '',
    groups([
      ...byOutcome(corpus).map(([n, r]): [string, ModelRow[]] => [
        `corpus, ${n}`,
        r,
      ]),
      ...byOutcome(rest).map(([n, r]): [string, ModelRow[]] => [
        `other sets, ${n}`,
        r,
      ]),
    ]),
    '## Placement of the gotos',
    '',
    mdTable(
      ['Set', 'Gotos', ...PLACEMENTS],
      SETS.map((s) => [
        s,
        ...placement(rows.filter((r) => r.set === s)),
      ]).filter((r) => r[1] !== 0),
      [1, 2, 3, 4, 5],
    ),
    spotCheck,
    '## Markers by kind',
    '',
    ...SETS.flatMap((s) => {
      const rs = rows.filter((r) => r.set === s);
      return rs.some(marked)
        ? [
            `### ${s}`,
            '',
            mdTable(
              ['Marker', 'Lines', 'Models'],
              kinds(rs)
                .filter(([, m]) => m.length > 0)
                .map(([n, m, lines]) => [
                  n,
                  m.reduce((a, r) => a + lines(r), 0),
                  m.length,
                ]),
              [1, 2],
            ),
            `Models with a degraded split: ${rs.filter((r) => degradedMarkers(r) > 0).length}; with both kinds of marker: ${rs.filter((r) => r.markers.dropped > 0 && degradedMarkers(r) > 0).length}.`,
            '',
          ]
        : [];
    }),
  ].join('\n');
}

const PLACEMENT_NAMES: Record<Placement, string> = {
  top: 'top level',
  block: 'inside a block',
  handler: 'event handler',
  degraded: 'degraded chain',
};

// A model whose scanned placement no longer matches its hand-inspected verdict fails the run.
async function spotCheck(): Promise<string> {
  const entries: { sha1: string; placement: Placement; verdict: string }[] =
    JSON.parse(
      readFileSync(
        join(import.meta.dirname, 'printed-source-spot-check.json'),
        'utf8',
      ),
    );
  const lines: string[][] = [];
  for (const e of entries) {
    const xml = readFileSync(corpusBlob(e.sha1), 'utf8');
    const { gotos } = scan(irToDsl((await xmlToIr(xml)).processes).source);
    if (new Set(gotos).size !== 1 || gotos[0] !== e.placement)
      throw new Error(`${e.sha1} no longer has only ${e.placement} gotos`);
    lines.push([e.sha1, PLACEMENT_NAMES[e.placement], e.verdict]);
  }
  return [
    '## Spot check',
    '',
    'These corpus models were inspected by hand.',
    'They show each placement, not how often it occurs.',
    '',
    mdTable(['Model', 'Placement', 'Verdict'], lines),
  ].join('\n');
}

export async function run() {
  const scratch = await mkdtemp(join(tmpdir(), 'printed-source-'));
  try {
    const all = await inputs(scratch);
    const rows: ModelRow[] = [];
    for (const [i, input] of all.entries()) {
      if (i % 500 === 0) process.stderr.write(`[${i}/${all.length}]\n`);
      const xml = await input.xml();
      const { gotos, markers } = scan(
        irToDsl((await xmlToIr(xml)).processes).source,
      );
      const degraded: Record<string, number> = {};
      for (const m of markers)
        if (m.kind === 'degraded') degraded[m.was] = (degraded[m.was] ?? 0) + 1;
      rows.push({
        key: input.key,
        set: input.set,
        category: input.category,
        ...(input.band ? { band: input.band } : {}),
        gateways: await gatewayCount(xml),
        gotos: Object.fromEntries(
          PLACEMENTS.map((p) => [p, gotos.filter((g) => g === p).length]),
        ) as Record<Placement, number>,
        markers: {
          dropped: markers.filter((m) => m.kind === 'dropped').length,
          degraded,
        },
      });
    }
    return { rows, report: render(rows, await spotCheck()) };
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}
