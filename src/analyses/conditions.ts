import { readFileSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isDeepStrictEqual } from 'node:util';
import { join } from 'node:path';
import {
  irToDsl,
  xmlToIr,
  type BpmnDocument,
  type BpmnProcess,
  type ConditionValue,
  type FlowContainer,
} from '../../.tool/bpmnscript/packages/transform/out/index.js';
import {
  compareModels,
  conditionKey,
  type ElementDifference,
} from '../../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { roundTrip } from '../roundtrip.ts';
import { loadHelperInternals } from './helper-internals.ts';
import { corpusBlob, readResults } from './inputs.ts';
import { mdTable } from './table.ts';

export const SIGIL = 'sigil';
export const LOOP = 'loop-exit';
export const LOOP_GATEWAY = 'loop-exit-into-gateway';
export const BARE = 'bare-text';
export const ONLY_ROUTE = 'only-route';
export const WHITESPACE = 'whitespace';
export const PARALLEL = 'parallel-branch';
export const DECIMAL = 'decimal';
export const EVENT_BASED = 'event-based-branch';
export const REKEY = 'rekeyed-gateway';
export const UNCLASSIFIED = 'unclassified';

export const CAUSES: [string, string][] = [
  [SIGIL, '`#{}` becomes `${}`'],
  [LOOP, 'loop exit dropped, the exit becomes the default'],
  [BARE, 'bare text wrapped in `${}`'],
  [ONLY_ROUTE, 'only route out of a task or event dropped'],
  [LOOP_GATEWAY, 'loop exit into a gateway'],
  [WHITESPACE, 'whitespace trimmed'],
  [PARALLEL, 'parallel branch dropped'],
  [DECIMAL, 'zero-fraction decimal'],
  [EVENT_BASED, 'event-based branch dropped'],
  [REKEY, 'target gateway keyed differently'],
  [UNCLASSIFIED, 'unclassified'],
];

export const UNWARNED = [WHITESPACE, DECIMAL];

type Flow = {
  id: string;
  sourceRef: string;
  targetRef: string;
  conditionExpression?: string;
  canonical?: string;
};
type Element = { id: string; kind: string; defaultFlowId?: string };
export type Side = { container: string; elements: Element[]; flows: Flow[] }[];

export type ModelData = {
  differences: ElementDifference[];
  original: Side;
  rebuilt: Side;
  reducedOriginal: Side;
  reducedRebuilt: Side;
  importWarnings: { elementId: string; category: string }[];
  printWarnings: { elementId: string; category: string }[];
  gatewayKeys: Map<string, string>;
};

export type FlowCause = {
  cause: string;
  element: string;
  warnings: string[];
  matchedBy: 'ends' | 'neighbourhood' | 'condition' | 'ambiguous' | 'none';
  print: boolean;
};

export type LoopShape = { twoConditioned: boolean; exitSecond: boolean };

export const CONDITION_WARNINGS = ['rewritten', 'behaviourChanged'];
export type GatewayCause = { causes: string[]; reordered: boolean };

function ast(condition: string | undefined): any {
  if (condition === undefined || !/^[$#]\{/.test(condition)) return undefined;
  try {
    return JSON.parse(condition.slice(1));
  } catch {
    return undefined;
  }
}

function intDecimals(n: any): any {
  if (Array.isArray(n)) return n.map(intDecimals);
  if (n === null || typeof n !== 'object') return n;
  if (n.kind === 'decimal' && Number.isInteger(Number(n.value)))
    return { kind: 'int', value: Number(n.value) };
  return Object.fromEntries(
    Object.entries(n).map(([k, v]) => [k, intDecimals(v)]),
  );
}

export function valueChange(a: string, b: string): string {
  if (a.startsWith('#{') && b === `$${a.slice(1)}`) return SIGIL;
  // A script's fence key is not bare text.
  if (
    !a.startsWith('```') &&
    !a.includes('${') &&
    !a.includes('#{') &&
    b.startsWith('${')
  )
    return BARE;
  if (a !== b && a.trim() === b.trim()) return WHITESPACE;
  const [ta, tb] = [ast(a), ast(b)];
  if (
    ta !== undefined &&
    tb !== undefined &&
    !isDeepStrictEqual(ta, tb) &&
    isDeepStrictEqual(intDecimals(ta), intDecimals(tb))
  )
    return DECIMAL;
  return UNCLASSIFIED;
}

/** A condition as one string, so a script is compared by its fence key. */
const asKey = (c: unknown): string | undefined =>
  c === undefined ? undefined : conditionKey(c as ConditionValue);

const at = (container: string, id: string) => `${container}\t${id}`;

function index(side: Side) {
  const flows = new Map<string, Flow>();
  const elements = new Map<string, Element>();
  for (const c of side) {
    for (const f of c.flows) flows.set(at(c.container, f.id), f);
    for (const e of c.elements) elements.set(at(c.container, e.id), e);
  }
  return { flows, elements };
}

const sorted = (xs: string[]) => [...xs].sort();

/**
 * The reduced model inlines pass-through joins, so the rebuilt gateway is found
 * in the raw rebuild by its other routes' conditions. Several can match; this
 * holds only when all their defaults run into a gateway or none does.
 */
function rebuiltExitIsGateway(
  m: ModelData,
  flowKey: string,
  container: string,
) {
  const reduced = index(m.reducedRebuilt).flows;
  const flow = reduced.get(at(container, flowKey));
  if (flow === undefined) throw new Error(`no rebuilt flow ${flowKey}`);
  const conditions = sorted(
    [...reduced]
      .filter(
        ([k, f]) =>
          k.startsWith(`${container}\t`) &&
          f.sourceRef === flow.sourceRef &&
          f.id !== flowKey,
      )
      .map(([, f]) => f.conditionExpression ?? ''),
  );
  const flows = m.rebuilt.flatMap((c) => c.flows);
  const elements = new Map(
    m.rebuilt.flatMap((c) => c.elements).map((e) => [e.id, e]),
  );
  const found = new Set<string>();
  for (const e of elements.values()) {
    if (e.kind !== 'exclusiveGateway' || e.defaultFlowId === undefined)
      continue;
    const out = flows.filter((f) => f.sourceRef === e.id);
    const others = out
      .filter((f) => f.id !== e.defaultFlowId)
      .map((f) => f.canonical ?? '');
    if (isDeepStrictEqual(sorted(others), conditions)) {
      const exit = out.find((f) => f.id === e.defaultFlowId)!;
      found.add(elements.get(exit.targetRef)?.kind ?? '?');
    }
  }
  const intoGateway = new Set([...found].map((k) => k.endsWith('Gateway')));
  if (intoGateway.size !== 1)
    throw new Error(
      `the rebuilt loop gateway of ${flowKey} is not decided by its exit: ${[...found].sort()}`,
    );
  return [...intoGateway][0]!;
}

export function classifyModel(m: ModelData) {
  const a = index(m.reducedOriginal);
  const b = index(m.reducedRebuilt);
  const flows: FlowCause[] = [];
  const gateways: GatewayCause[] = [];
  const other: string[] = [];
  const loops = new Map<
    string,
    { cause: string; condition: string; flow: string }
  >();
  const loopShapes: LoopShape[] = [];

  for (const d of m.differences) {
    for (const f of d.fields) {
      if (f.path === 'routeOrder') continue;
      if (f.path !== 'conditionExpression') {
        other.push(f.path);
        continue;
      }
      const key = at(d.container, d.element);
      // A trailing `#n` separates differences whose keys tie.
      const flow =
        a.flows.get(key) ??
        a.flows.get(at(d.container, d.element.replace(/\s?#\d+$/, '')));
      const [from, to] = [asKey(f.a), asKey(f.b)];
      const source = flow && a.elements.get(at(d.container, flow.sourceRef));
      const match = flow && matchOriginal(m, d.container, flow, from);
      const originals = match?.flows ?? [];
      // Candidates with different warnings are never merged.
      const evidence = originals.map((o) => ({
        warnings: [
          ...new Set(
            m.importWarnings
              .filter((w) => w.elementId === o.id)
              .map((w) => w.category),
          ),
        ].sort(),
        print:
          to === undefined &&
          m.printWarnings.some(
            (w) =>
              w.category === 'droppedCondition' && w.elementId === o.sourceRef,
          ),
      }));
      const ambiguous =
        new Set(evidence.map((e) => JSON.stringify(e))).size > 1;
      let cause: string;
      if (from !== undefined && to !== undefined) cause = valueChange(from, to);
      else if (from !== undefined && source !== undefined) {
        const gateway = at(d.container, source.id);
        if (
          source.kind === 'exclusiveGateway' &&
          b.elements.get(gateway)?.defaultFlowId === d.element
        ) {
          cause = rebuiltExitIsGateway(m, d.element, d.container)
            ? LOOP_GATEWAY
            : LOOP;
          loops.set(gateway, { cause, condition: from, flow: d.element });
          if (match === undefined)
            throw new Error(`no original flow for loop exit ${d.element}`);
          const shapes = match.flows.map((o) => loopShape(match.container, o));
          if (new Set(shapes.map((x) => JSON.stringify(x))).size !== 1)
            throw new Error(`the loop exit ${d.element} has several shapes`);
          loopShapes.push(shapes[0]!);
        } else if (source.kind === 'parallelGateway') cause = PARALLEL;
        else if (source.kind === 'eventBasedGateway') cause = EVENT_BASED;
        else if (!source.kind.endsWith('Gateway')) cause = ONLY_ROUTE;
        else cause = UNCLASSIFIED;
      } else cause = UNCLASSIFIED;
      flows.push({
        cause,
        element: d.element,
        matchedBy: ambiguous ? 'ambiguous' : (match?.by ?? 'none'),
        warnings: ambiguous ? [] : (evidence[0]?.warnings ?? []),
        print: !ambiguous && (evidence[0]?.print ?? false),
      });
    }
    if (d.only) other.push(`only-${d.only}`);
  }

  for (const d of m.differences) {
    for (const f of d.fields) {
      if (f.path !== 'routeOrder') continue;
      const gateway = at(d.container, d.element);
      let routesA = [...((f.a as string[] | undefined) ?? [])];
      const routesB = [...((f.b as string[] | undefined) ?? [])];
      const causes = new Set<string>();
      const loop = loops.get(gateway);
      if (loop) {
        causes.add(loop.cause);
        const exit = a.flows.get(at(d.container, loop.flow))!.targetRef;
        routesA = routesA.filter((r) => r !== `${exit} ${loop.condition}`);
      }
      // The helper lists routes only for more than one, so a two-route loop has none left.
      const nothingLeft =
        loop !== undefined && routesA.length <= 1 && routesB.length === 0;
      let reordered = false;
      if (!nothingLeft) {
        if (routesA.length !== routesB.length) causes.add(UNCLASSIFIED);
        else reordered = compareRoutes(routesA, routesB, causes);
      }
      if (causes.size === 0) causes.add(UNCLASSIFIED);
      gateways.push({ causes: [...causes].sort(), reordered });
    }
  }
  return { flows, gateways, other, loops: loopShapes };
}

function compareRoutes(
  routesA: string[],
  routesB: string[],
  causes: Set<string>,
): boolean {
  routesA.forEach((x, i) => {
    const y = routesB[i]!;
    if (x === y) return;
    const [ta, ca] = splitRoute(x);
    const [tb, cb] = splitRoute(y);
    if (ta !== tb)
      causes.add(
        ta.startsWith('Gateway_') && tb.startsWith('Gateway_')
          ? REKEY
          : UNCLASSIFIED,
      );
    if (ca !== cb)
      causes.add(
        ca !== '<none>' && cb !== '<none>' ? valueChange(ca, cb) : UNCLASSIFIED,
      );
  });
  const [targetsA, targetsB] = [
    routesA.map((r) => splitRoute(r)[0]),
    routesB.map((r) => splitRoute(r)[0]),
  ];
  return (
    isDeepStrictEqual([...targetsA].sort(), [...targetsB].sort()) &&
    !isDeepStrictEqual(targetsA, targetsB)
  );
}

/**
 * The reduced model keys gateways by their neighbours and re-keys minted events
 * and event sub-processes, so the first tier that finds a flow decides:
 * - `ends`: source and target keep their ids.
 * - `neighbourhood`: an end is a gateway, matched by `gatewayKeys`.
 * - `condition`: a pass-through gateway was inlined; match by condition and target, else condition.
 * The container path only separates containers that both hold a match.
 */
function matchOriginal(
  m: ModelData,
  container: string,
  flow: Flow,
  condition: string | undefined,
) {
  const search = (pick: (f: Flow) => boolean) => {
    const found = m.original
      .map((c) => ({ container: c, flows: c.flows.filter(pick) }))
      .filter((x) => x.flows.length > 0)
      .map((x) => {
        const same = x.flows.filter((f) => f.canonical === condition);
        return { ...x, flows: same.length > 0 ? same : x.flows };
      });
    return found.find((x) => x.container.container === container) ?? found[0];
  };
  const id = (raw: string, reduced: string) => raw === reduced;
  const key = (raw: string, reduced: string) =>
    raw === reduced || m.gatewayKeys.get(raw) === reduced;
  const ends = (same: typeof id) => (f: Flow) =>
    same(f.sourceRef, flow.sourceRef) && same(f.targetRef, flow.targetRef);
  const byEnds = search(ends(id));
  if (byEnds) return { ...byEnds, by: 'ends' as const };
  const byKey = search(ends(key));
  if (byKey) return { ...byKey, by: 'neighbourhood' as const };
  if (condition === undefined) return undefined;
  const sameCondition = (f: Flow) => f.canonical === condition;
  const bySource = search(
    (f) => sameCondition(f) && key(f.sourceRef, flow.sourceRef),
  );
  if (bySource && [...m.gatewayKeys.values()].includes(flow.sourceRef))
    return { ...bySource, by: 'neighbourhood' as const };
  const byCondition =
    search((f) => sameCondition(f) && key(f.targetRef, flow.targetRef)) ??
    search(sameCondition);
  return byCondition && { ...byCondition, by: 'condition' as const };
}

function loopShape(c: Side[number], exit: Flow): LoopShape {
  const routes = c.flows.filter((f) => f.sourceRef === exit.sourceRef);
  return {
    twoConditioned:
      routes.length === 2 &&
      routes.every((f) => f.conditionExpression !== undefined) &&
      c.elements.find((e) => e.id === exit.sourceRef)?.defaultFlowId ===
        undefined,
    exitSecond: routes.indexOf(exit) === routes.length - 1,
  };
}

function splitRoute(route: string): [string, string] {
  const i = route.indexOf(' ');
  return i < 0 ? [route, ''] : [route.slice(0, i), route.slice(i + 1)];
}

const containers = (c: FlowContainer, path = ''): [string, FlowContainer][] => {
  const here = path ? `${path}/${c.id}` : c.id;
  return [
    [here, c],
    ...c.flowElements.flatMap((el) =>
      'flowElements' in el ? containers(el as FlowContainer, here) : [],
    ),
  ];
};

function side(ir: BpmnProcess, canonicalExpressions: <T>(v: T) => T): Side {
  return containers(ir).map(([container, c]) => ({
    container,
    elements: c.flowElements.map((e) => ({
      id: e.id,
      kind: e.kind,
      ...('defaultFlowId' in e && e.defaultFlowId
        ? { defaultFlowId: e.defaultFlowId as string }
        : {}),
    })),
    flows: c.sequenceFlows.map((f) => ({
      id: f.id,
      sourceRef: f.sourceRef,
      targetRef: f.targetRef,
      ...(f.conditionExpression !== undefined
        ? {
            conditionExpression: conditionKey(f.conditionExpression),
            canonical: conditionKey(
              (
                canonicalExpressions({
                  conditionExpression: f.conditionExpression,
                }) as { conditionExpression: ConditionValue }
              ).conditionExpression,
            ),
          }
        : {}),
    })),
  }));
}

const TARGET = [
  'sequenceFlow.conditionExpression',
  'exclusiveGateway.routeOrder',
];

type Warning = { elementId: string; category: string };

/**
 * {@link classifyModel} over every process of `original` paired with the
 * rebuilt process of its id, results concatenated in `original`'s order. A
 * process one side lacks adds `only-a` or `only-b` to `other`, as the
 * difference `compareDocuments` reports for it would.
 */
export function classifyDocument(
  original: BpmnDocument,
  rebuilt: BpmnDocument,
  importWarnings: Warning[],
  printWarnings: Warning[],
  internals: Awaited<ReturnType<typeof loadHelperInternals>>,
): ReturnType<typeof classifyModel> {
  const { reduce, canonicalExpressions } = internals;
  const out: ReturnType<typeof classifyModel> = {
    flows: [],
    gateways: [],
    other: [],
    loops: [],
  };
  const partners = new Map(rebuilt.map((p) => [p.id, p]));
  for (const a of original) {
    const b = partners.get(a.id);
    if (b === undefined) {
      out.other.push('only-a');
      continue;
    }
    const r = classifyModel({
      differences: compareModels(a, b).differences,
      original: side(a, canonicalExpressions),
      rebuilt: side(b, canonicalExpressions),
      reducedOriginal: side(reduce(a), canonicalExpressions),
      reducedRebuilt: side(reduce(b), canonicalExpressions),
      importWarnings,
      printWarnings,
      gatewayKeys: internals.gatewayKeys(a),
    });
    out.flows.push(...r.flows);
    out.gateways.push(...r.gateways);
    out.other.push(...r.other);
    out.loops.push(...r.loops);
  }
  const ids = new Set(original.map((p) => p.id));
  for (const b of rebuilt) if (!ids.has(b.id)) out.other.push('only-b');
  return out;
}

type CorpusRow = {
  key: string;
  category: string;
  differenceKinds?: string[];
};

type ModelRow = {
  key: string;
  flows: Omit<FlowCause, 'element'>[];
  loops: LoopShape[];
  gateways: GatewayCause[];
  other: number;
};

async function measure(
  row: CorpusRow,
  internals: Awaited<ReturnType<typeof loadHelperInternals>>,
): Promise<ModelRow> {
  const sha = row.key.split('/')[1]!;
  const xml = readFileSync(corpusBlob(sha), 'utf8');
  const workDir = await mkdtemp(join(tmpdir(), 'conditions-'));
  try {
    const rt = await roundTrip(xml, workDir);
    if (rt.measurement.kind !== 'compared' || rt.rebuilt === undefined)
      throw new Error(
        `${row.key} no longer round-trips: ${rt.measurement.kind}`,
      );
    const original = await xmlToIr(xml);
    const result = classifyDocument(
      original.processes,
      (await xmlToIr(rt.rebuilt)).processes,
      original.warnings,
      irToDsl(original.processes).warnings,
      internals,
    );
    return {
      key: row.key,
      flows: result.flows.map(({ cause, warnings, matchedBy, print }) => ({
        cause,
        warnings,
        matchedBy,
        print,
      })),
      loops: result.loops,
      gateways: result.gateways,
      other: result.other.length,
    };
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

const label = new Map(CAUSES);

export function render(rows: ModelRow[], divergent: CorpusRow[]): string {
  const flowModels = rows.filter((r) => r.flows.length > 0);
  const routeModels = rows.filter((r) => r.gateways.length > 0);
  const causesOf = (r: ModelRow) =>
    new Set([
      ...r.flows.map((f) => f.cause),
      ...r.gateways.flatMap((g) => g.causes),
    ]);
  const count = (xs: Iterable<unknown>) => [...xs].length;
  const models = (pick: (r: ModelRow) => string[]) =>
    CAUSES.map(([id, name]) => {
      const mine = rows.filter((r) => pick(r).includes(id));
      return [
        name,
        mine.length,
        count(rows.flatMap((r) => pick(r).filter((c) => c === id))),
      ];
    }).filter(
      ([, models], i) => models !== 0 || CAUSES[i]![0] === UNCLASSIFIED,
    );

  const warnings = new Map<string, Map<string, number>>();
  for (const f of rows
    .flatMap((r) => r.flows)
    .filter((f) => f.matchedBy !== 'ambiguous')) {
    const per = warnings.get(f.cause) ?? new Map<string, number>();
    const w = f.warnings.join(', ') || 'none';
    warnings.set(f.cause, per.set(w, (per.get(w) ?? 0) + 1));
  }
  const warned = (cause: string) => {
    const all = rows.flatMap((r) => r.flows).filter((f) => f.cause === cause);
    const flows = all.filter((f) => f.matchedBy !== 'ambiguous');
    const imported = (f: (typeof flows)[number]) =>
      f.warnings.some((w) => CONDITION_WARNINGS.includes(w));
    return [
      flows.filter((f) => imported(f) && !f.print).length,
      flows.filter((f) => !imported(f) && f.print).length,
      flows.filter((f) => imported(f) && f.print).length,
      flows.filter((f) => !imported(f) && !f.print).length,
      all.length - flows.length,
    ];
  };
  const matchedBy = (by: string) =>
    rows.flatMap((r) => r.flows).filter((f) => f.matchedBy === by).length;
  const loops = rows.flatMap((r) => r.loops);
  const loopModels = rows.filter((r) =>
    r.flows.some((f) => f.cause === LOOP || f.cause === LOOP_GATEWAY),
  );
  const unwarned = rows.filter((r) =>
    [...causesOf(r)].some((c) => UNWARNED.includes(c)),
  );
  return [
    `Divergent corpus models: ${divergent.length}.`,
    `With a condition or route-order difference: ${rows.length}.`,
    `With no other kind of difference: ${divergent.filter((r) => (r.differenceKinds ?? []).every((k) => TARGET.includes(k))).length}.`,
    '',
    `## Conditions (${flowModels.length} models, ${count(flowModels.flatMap((r) => r.flows))} flows)`,
    '',
    'Each differing flow has one cause.',
    '',
    mdTable(
      ['Cause', 'Models', 'Flows'],
      models((r) => r.flows.map((f) => f.cause)),
      [1, 2],
    ),
    '## Warnings per cause',
    '',
    `An import warning is a \`${CONDITION_WARNINGS.join('\` or \`')}\` warning on the original flow behind a differing flow.`,
    "A print warning is the printer's dropped-condition warning on that flow's source, counted only where the rebuild lacks the condition.",
    `The original flow is found by its ids for ${matchedBy('ends')} flows, by the comparison's key of an original gateway for ${matchedBy('neighbourhood')}, and by its condition for ${matchedBy('condition')}.`,
    `${matchedBy('ambiguous')} flows match several original flows with different warnings and are counted as ambiguous.`,
    ...(matchedBy('none') > 0 ? [`${matchedBy('none')} are not found.`] : []),
    '',
    mdTable(
      ['Cause', 'Import', 'Print', 'Both', 'None', 'Ambiguous'],
      CAUSES.filter(([id]) => warned(id).some((n) => n > 0)).map(
        ([id, name]) => [name, ...warned(id)],
      ),
      [1, 2, 3, 4, 5],
    ),
    'Import warnings of every category on those flows:',
    '',
    mdTable(
      ['Cause', 'Warnings', 'Flows'],
      CAUSES.flatMap(([id, name]) =>
        [...(warnings.get(id) ?? [])]
          .sort(([x], [y]) => (x < y ? -1 : 1))
          .map(([w, n]) => [name, w, n]),
      ),
      [2],
    ),
    '## Loop gateways whose exit condition is dropped',
    '',
    mdTable(
      ['Measure', 'Count'],
      [
        ['loop gateways', loops.length],
        ['models with a dropped loop-exit condition', loopModels.length],
        [
          'gateways with exactly two routes, both conditioned, no default',
          count(loops.filter((l) => l.twoConditioned)),
        ],
        [
          'gateways whose exit is the second route',
          count(loops.filter((l) => l.exitSecond)),
        ],
      ],
      [1],
    ),
    `## Route order (${routeModels.length} models, ${count(routeModels.flatMap((r) => r.gateways))} gateways)`,
    '',
    'A gateway can have several causes, one per route.',
    '',
    mdTable(
      ['Cause', 'Models', 'Gateways'],
      models((r) => r.gateways.flatMap((g) => g.causes)),
      [1, 2],
    ),
    mdTable(
      ['Measure', 'Count'],
      [
        [
          'gateways with more than one cause',
          count(
            routeModels
              .flatMap((r) => r.gateways)
              .filter((g) => g.causes.length > 1),
          ),
        ],
        [
          'gateways whose routes are reordered',
          count(
            routeModels.flatMap((r) => r.gateways).filter((g) => g.reordered),
          ),
        ],
        [
          'models with both kinds of difference',
          count(
            rows.filter((r) => r.flows.length > 0 && r.gateways.length > 0),
          ),
        ],
        [
          'models whose every difference is the `#{}` to `${}` rewrite',
          count(
            rows.filter(
              (r) =>
                r.other === 0 && isDeepStrictEqual([...causesOf(r)], [SIGIL]),
            ),
          ),
        ],
        [
          'models with a cause that has no warning (whitespace, decimal)',
          unwarned.length,
        ],
        [
          'of those, models where it is the only cause',
          count(
            unwarned.filter((r) =>
              [...causesOf(r)].every((c) => UNWARNED.includes(c)),
            ),
          ),
        ],
      ],
      [1],
    ),
    '## Divergent models per cause (both kinds of difference)',
    '',
    mdTable(
      ['Cause', 'Models'],
      CAUSES.map(([id, name]) => [
        name,
        rows.filter((r) => causesOf(r).has(id)).length,
      ]).filter(([name, n]) => n !== 0 || name === label.get(UNCLASSIFIED)),
      [1],
    ),
  ].join('\n');
}

export async function run() {
  const divergent = (readResults('corpus') as CorpusRow[]).filter(
    (r) => r.category === 'DIVERGENT',
  );
  const todo = divergent.filter((r) =>
    (r.differenceKinds ?? []).some((k) => TARGET.includes(k)),
  );
  const internals = await loadHelperInternals();
  const rows: ModelRow[] = new Array(todo.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (next < todo.length) {
        const i = next++;
        process.stderr.write(`[${i + 1}/${todo.length}] ${todo[i]!.key}\n`);
        rows[i] = await measure(todo[i]!, internals);
      }
    }),
  );
  return { rows, report: render(rows, divergent) };
}
