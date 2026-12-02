import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BARE,
  classifyDocument,
  classifyModel,
  DECIMAL,
  EVENT_BASED,
  LOOP,
  LOOP_GATEWAY,
  ONLY_ROUTE,
  PARALLEL,
  REKEY,
  SIGIL,
  UNCLASSIFIED,
  valueChange,
  WHITESPACE,
  type ModelData,
  type Side,
} from './conditions.ts';
import { xmlToIr } from '../../.tool/bpmnscript/packages/transform/out/index.js';
import { loadHelperInternals } from './helper-internals.ts';

const tree = (value: unknown) =>
  '$' +
  JSON.stringify({
    kind: 'binary',
    op: '<',
    left: { kind: 'varRef', name: 'x' },
    right: value,
  });

test('a condition rewritten from one text to another gets the first cause that applies', () => {
  const cases: [string, string, string, string][] = [
    ['sigil', '#{a}', '${a}', SIGIL],
    ['bare text', 'x == 1', '${x == 1}', BARE],
    ['whitespace', '#{f()} ', '#{f()}', WHITESPACE],
    [
      'zero-fraction decimal, with the sigil changed too',
      tree({ kind: 'decimal', value: 1000 }).replace('$', '#'),
      tree({ kind: 'int', value: 1000 }),
      DECIMAL,
    ],
    [
      'real decimal',
      tree({ kind: 'decimal', value: 0.5 }),
      tree({ kind: 'int', value: 0 }),
      UNCLASSIFIED,
    ],
    ['another expression', '${a}', '${b}', UNCLASSIFIED],
    [
      'trailing whitespace on an otherwise equal decimal tree',
      tree({ kind: 'decimal', value: 1000 }) + ' ',
      tree({ kind: 'decimal', value: 1000 }),
      WHITESPACE,
    ],
    [
      'zero-fraction decimal with trailing whitespace on the rebuild',
      tree({ kind: 'decimal', value: 1000 }),
      tree({ kind: 'int', value: 1000 }) + ' ',
      DECIMAL,
    ],
  ];
  for (const [title, a, b, cause] of cases)
    assert.equal(valueChange(a, b), cause, title);
});

/**
 * A gateway `G` with routes `f1` to X (condition a) and `f2` to Y (condition b).
 * The rebuild either keeps both conditions or makes `f1` the default.
 */
function model(
  sourceKind: string,
  exitKind: string,
  rebuildDefault: boolean,
): ModelData {
  const flows = (withCondition: boolean): Side[number]['flows'] => [
    {
      id: 'f1',
      sourceRef: 'G',
      targetRef: 'X',
      ...(withCondition
        ? { conditionExpression: '${a}', canonical: '${a}' }
        : {}),
    },
    {
      id: 'f2',
      sourceRef: 'G',
      targetRef: 'Y',
      conditionExpression: '${b}',
      canonical: '${b}',
    },
  ];
  const side = (kind: string, rebuilt: boolean): Side => [
    {
      container: 'p',
      elements: [
        {
          id: 'G',
          kind,
          ...(rebuilt && rebuildDefault ? { defaultFlowId: 'f1' } : {}),
        },
        { id: 'X', kind: exitKind },
        { id: 'Y', kind: 'task' },
      ],
      flows: flows(!(rebuilt && rebuildDefault)),
    },
  ];
  return {
    differences: [
      {
        container: 'p',
        element: 'f1',
        fields: [{ path: 'conditionExpression', a: '${a}' }],
      },
    ],
    original: side(sourceKind, false),
    rebuilt: side('exclusiveGateway', true),
    reducedOriginal: side(sourceKind, false),
    reducedRebuilt: side('exclusiveGateway', true),
    // `f2` runs to another target, so its warning is not attributed to `f1`.
    importWarnings: [
      { elementId: 'f1', category: 'rewritten' },
      { elementId: 'f2', category: 'behaviourChanged' },
    ],
    printWarnings: [{ elementId: 'G', category: 'droppedCondition' }],
    gatewayKeys: new Map(),
  };
}

test('a dropped condition is a loop exit only when the rebuild makes it the default, else by what it leaves', () => {
  const cases: [string, string, string, boolean, string][] = [
    ['loop exit into a task', 'exclusiveGateway', 'task', true, LOOP],
    [
      'loop exit into a gateway',
      'exclusiveGateway',
      'exclusiveGateway',
      true,
      LOOP_GATEWAY,
    ],
    ['parallel branch', 'parallelGateway', 'task', false, PARALLEL],
    ['event-based branch', 'eventBasedGateway', 'task', false, EVENT_BASED],
    ['only route out of a task', 'task', 'task', false, ONLY_ROUTE],
    [
      'exclusive branch without a default',
      'exclusiveGateway',
      'task',
      false,
      UNCLASSIFIED,
    ],
  ];
  for (const [title, source, exit, asDefault, cause] of cases)
    assert.deepEqual(
      classifyModel(model(source, exit, asDefault)),
      {
        flows: [
          {
            cause,
            element: 'f1',
            matchedBy: 'ends',
            warnings: ['rewritten'],
            print: true,
          },
        ],
        gateways: [],
        other: [],
        loops:
          cause === LOOP || cause === LOOP_GATEWAY
            ? [{ twoConditioned: true, exitSecond: false }]
            : [],
      },
      title,
    );
});

test('a route-order difference has the causes of its routes, and a loop head keeps only the loop', () => {
  const gateway = (a?: string[], b?: string[]): ModelData => ({
    ...model('exclusiveGateway', 'task', false),
    differences: [
      {
        container: 'p',
        element: 'G',
        fields: [{ path: 'routeOrder', a, b }],
      },
    ],
  });
  const route = (m: ModelData) => classifyModel(m).gateways;
  assert.deepEqual(route(gateway(['X #{a}', 'Y ${b}'], ['X ${a}', 'Y ${b}'])), [
    { causes: [SIGIL], reordered: false },
  ]);
  assert.deepEqual(
    route(gateway(['Gateway_a ${a}', 'Y ${b}'], ['Gateway_b ${a}', 'Y ${b}'])),
    [{ causes: [REKEY], reordered: false }],
  );
  assert.deepEqual(route(gateway(['X ${a}'], ['Y ${a}'])), [
    { causes: [UNCLASSIFIED], reordered: false },
  ]);
  assert.deepEqual(route(gateway(['X ${a}', 'Y ${b}'], ['Y ${b}', 'X ${a}'])), [
    { causes: [UNCLASSIFIED], reordered: true },
  ]);
  const loop = model('exclusiveGateway', 'task', true);
  loop.differences.push({
    container: 'p',
    element: 'G',
    fields: [{ path: 'routeOrder', a: ['X ${a}', 'Y ${b}'] }],
  });
  assert.deepEqual(classifyModel(loop).gateways, [
    { causes: [LOOP], reordered: false },
  ]);
});

test('the helper internals give both openers one sigil and reduce a model', async () => {
  const { canonicalExpressions, reduce } = await loadHelperInternals();
  const canonical = (c: string) =>
    canonicalExpressions({ conditionExpression: c }).conditionExpression;
  assert.equal(canonical('#{ok}'), canonical('${ok}'));
  assert.equal(canonical('${ok}')[0], '$');
  const {
    processes: [ir],
  } = await xmlToIr(`<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:camunda="http://camunda.org/schema/1.0/bpmn" id="d">
  <bpmn:process id="p" isExecutable="true">
    <bpmn:startEvent id="s"/>
    <bpmn:exclusiveGateway id="g"/>
    <bpmn:endEvent id="e"/>
    <bpmn:endEvent id="f"/>
    <bpmn:sequenceFlow id="f0" sourceRef="s" targetRef="g"/>
    <bpmn:sequenceFlow id="f1" sourceRef="g" targetRef="e"><bpmn:conditionExpression>\${ok}</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="f2" sourceRef="g" targetRef="f"><bpmn:conditionExpression>\${not ok}</bpmn:conditionExpression></bpmn:sequenceFlow>
  </bpmn:process>
</bpmn:definitions>`);
  const reduced = reduce(ir);
  assert.equal(reduced.id, 'p');
  assert.deepEqual(
    reduced.sequenceFlows.flatMap((f) => f.conditionExpression ?? []).sort(),
    [canonical('${ok}'), canonical('${not ok}')].sort(),
  );
});

test('flows that share a condition are told apart by the comparison keys, and never merged when they still differ', () => {
  const flow = (id: string, sourceRef: string) => ({
    id,
    sourceRef,
    targetRef: 'X',
    conditionExpression: '#{a}',
    canonical: '#{a}',
  });
  const side = (flows: ReturnType<typeof flow>[]): Side => [
    { container: 'p', elements: [], flows },
  ];
  const data = (gatewayKeys: Map<string, string>): ModelData => ({
    differences: [
      {
        container: 'p',
        element: 'rf',
        fields: [{ path: 'conditionExpression', a: '#{a}', b: '${a}' }],
      },
    ],
    original: side([flow('f1', 'G1'), flow('f2', 'G2')]),
    rebuilt: side([]),
    reducedOriginal: side([flow('rf', 'Gateway_k')]),
    reducedRebuilt: side([]),
    importWarnings: [
      { elementId: 'f1', category: 'rewritten' },
      { elementId: 'f2', category: 'label' },
    ],
    printWarnings: [],
    gatewayKeys,
  });
  const result = (m: ModelData) =>
    classifyModel(m).flows.map(({ matchedBy, warnings, print }) => ({
      matchedBy,
      warnings,
      print,
    }));
  assert.deepEqual(
    result(
      data(
        new Map([
          ['G1', 'Gateway_k'],
          ['G2', 'Gateway_j'],
        ]),
      ),
    ),
    [{ matchedBy: 'neighbourhood', warnings: ['rewritten'], print: false }],
  );
  assert.deepEqual(result(data(new Map())), [
    { matchedBy: 'ambiguous', warnings: [], print: false },
  ]);
});

test('a two-process document is classified process by process, and a lost process is one other difference', async () => {
  const internals = await loadHelperInternals();
  const process = (id: string, condition: string) =>
    `<bpmn:process id="${id}" isExecutable="true">
    <bpmn:startEvent id="${id}s"/>
    <bpmn:exclusiveGateway id="${id}g"/>
    <bpmn:endEvent id="${id}e"/>
    <bpmn:endEvent id="${id}f"/>
    <bpmn:sequenceFlow id="${id}0" sourceRef="${id}s" targetRef="${id}g"/>
    <bpmn:sequenceFlow id="${id}1" sourceRef="${id}g" targetRef="${id}e"><bpmn:conditionExpression>\${${condition}}</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="${id}2" sourceRef="${id}g" targetRef="${id}f"><bpmn:conditionExpression>\${not ok}</bpmn:conditionExpression></bpmn:sequenceFlow>
  </bpmn:process>`;
  const document = async (...processes: string[]) =>
    (
      await xmlToIr(
        `<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" id="d">${processes.join('')}</bpmn:definitions>`,
      )
    ).processes;
  const original = await document(process('a', 'ok'), process('b', 'ok'));
  const rows: [string, Awaited<ReturnType<typeof document>>, unknown][] = [
    [
      'a condition changed in the second process',
      await document(process('a', 'ok'), process('b', 'fine')),
      {
        flows: [UNCLASSIFIED],
        gateways: [{ causes: [UNCLASSIFIED], reordered: false }],
        other: [],
        loops: [],
      },
    ],
    [
      'the first process lost',
      await document(process('b', 'ok')),
      { flows: [], gateways: [], other: ['only-a'], loops: [] },
    ],
  ];
  assert.deepEqual(
    rows.map(([title, rebuilt]) => {
      const r = classifyDocument(original, rebuilt, [], [], internals);
      return [title, { ...r, flows: r.flows.map((f) => f.cause) }];
    }),
    rows.map(([title, , expected]) => [title, expected]),
  );
});

test('a script condition is classified through its fence key, whether it changes, turns into an expression or is dropped', async () => {
  const internals = await loadHelperInternals();
  const process = (condition: string) =>
    `<bpmn:process id="p" isExecutable="true">
    <bpmn:startEvent id="s"/>
    <bpmn:exclusiveGateway id="g"/>
    <bpmn:endEvent id="e"/>
    <bpmn:endEvent id="f"/>
    <bpmn:sequenceFlow id="f0" sourceRef="s" targetRef="g"/>
    <bpmn:sequenceFlow id="f1" sourceRef="g" targetRef="e">${condition}</bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="f2" sourceRef="g" targetRef="f"><bpmn:conditionExpression>\${not ok}</bpmn:conditionExpression></bpmn:sequenceFlow>
  </bpmn:process>`;
  const script = (code: string) =>
    `<bpmn:conditionExpression xsi:type="bpmn:tFormalExpression" language="JavaScript">${code}</bpmn:conditionExpression>`;
  const document = async (condition: string) =>
    (
      await xmlToIr(
        `<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" id="d">${process(condition)}</bpmn:definitions>`,
      )
    ).processes;
  const rows: [string, string, string, unknown][] = [
    ['an unchanged script', script('x > 1'), script('x > 1'), []],
    [
      'a script that turns into an expression',
      script('x > 1'),
      '<bpmn:conditionExpression>${x > 1}</bpmn:conditionExpression>',
      [UNCLASSIFIED],
    ],
    ['a script that is dropped', script('x > 1'), '', [UNCLASSIFIED]],
  ];
  const result = [];
  for (const [title, a, b] of rows) {
    const r = classifyDocument(
      await document(a),
      await document(b),
      [],
      [],
      internals,
    );
    result.push([title, r.flows.map((f) => f.cause)]);
  }
  assert.deepEqual(
    result,
    rows.map(([title, , , causes]) => [title, causes]),
  );
});
