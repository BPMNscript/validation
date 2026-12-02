import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import {
  UnsupportedConstructError,
  xmlToIr,
  type BpmnDocument,
} from '../.tool/bpmnscript/packages/transform/out/index.js';
import { compareDocuments } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { classify } from './classify.ts';
import { deploy, startEngine, type Deployment } from './engine.ts';
import {
  differenceKinds,
  failsAtInsertedGateway,
  refusalReason,
  roundTrip,
  roundTripRow,
  unwarnedDifferences,
  type RoundTripResult,
} from './roundtrip.ts';

const definitions = (body: string): string =>
  `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
  xmlns:operaton="http://operaton.org/schema/1.0/bpmn"
  id="defs" targetNamespace="http://example.org">
${body}
</bpmn:definitions>`;

const executable = (body: string, after = ''): string =>
  definitions(`<bpmn:process id="p" isExecutable="true" operaton:historyTimeToLive="P1D">
${body}
</bpmn:process>
${after}`);

// `start` and `end` are DSL keywords, so ids that are would be rewritten.
const PLAIN = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="work" />
  <bpmn:userTask id="work" name="Work" />
  <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="done" />
  <bpmn:endEvent id="done" />`);

const MODELLED_GATEWAY = executable(
  `
  <bpmn:laneSet id="lanes">
    <bpmn:lane id="clerk" name="Clerk"><bpmn:flowNodeRef>pay</bpmn:flowNodeRef></bpmn:lane>
  </bpmn:laneSet>
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="ok" />
  <bpmn:exclusiveGateway id="ok" name="Approved?" default="no" />
  <bpmn:sequenceFlow id="yes" sourceRef="ok" targetRef="pay">
    <bpmn:conditionExpression>\${approved}</bpmn:conditionExpression>
  </bpmn:sequenceFlow>
  <bpmn:sequenceFlow id="no" sourceRef="ok" targetRef="reject" />
  <bpmn:userTask id="pay" name="Pay the invoice" />
  <bpmn:userTask id="reject" name="Reject the invoice" />
  <bpmn:exclusiveGateway id="merge" />
  <bpmn:sequenceFlow id="f2" sourceRef="pay" targetRef="merge" />
  <bpmn:sequenceFlow id="f3" sourceRef="reject" targetRef="merge" />
  <bpmn:sequenceFlow id="f4" sourceRef="merge" targetRef="done" />
  <bpmn:endEvent id="done" />`,
  `<bpmndi:BPMNDiagram id="diagram"><bpmndi:BPMNPlane id="plane" bpmnElement="p" /></bpmndi:BPMNDiagram>`,
);

// `review` leaves through two conditioned flows; `routes` closes them.
const fromReview = (routes: string, attrs = ''): string =>
  executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="review" />
  <bpmn:userTask id="review" name="Review"${attrs} />
  <bpmn:sequenceFlow id="big" sourceRef="review" targetRef="approve">
    <bpmn:conditionExpression>\${amount > 100}</bpmn:conditionExpression>
  </bpmn:sequenceFlow>
  ${routes}
  <bpmn:userTask id="approve" name="Approve" />
  <bpmn:userTask id="pay" name="Pay" />
  <bpmn:sequenceFlow id="f4" sourceRef="approve" targetRef="done" />
  <bpmn:sequenceFlow id="f5" sourceRef="pay" targetRef="paid" />
  <bpmn:endEvent id="done" />
  <bpmn:endEvent id="paid" />`);

const CONDITIONED_ONLY = fromReview(
  '<bpmn:sequenceFlow id="small" sourceRef="review" targetRef="pay"><bpmn:conditionExpression>${amount &lt; 50}</bpmn:conditionExpression></bpmn:sequenceFlow>',
);

// Two pools, each an executable process; `orders` calls `billing` by key.
// Only `billing` leaves a step through two conditioned flows.
const TWO_PROCESSES = definitions(`
<bpmn:collaboration id="c">
  <bpmn:participant id="ordersPool" processRef="orders" />
  <bpmn:participant id="billingPool" processRef="billing" />
</bpmn:collaboration>
<bpmn:process id="orders" isExecutable="true" operaton:historyTimeToLive="P1D">
  <bpmn:startEvent id="ordered" />
  <bpmn:sequenceFlow id="o1" sourceRef="ordered" targetRef="bill" />
  <bpmn:callActivity id="bill" name="Bill" calledElement="billing" />
  <bpmn:sequenceFlow id="o2" sourceRef="bill" targetRef="shipped" />
  <bpmn:endEvent id="shipped" />
</bpmn:process>
<bpmn:process id="billing" isExecutable="true" operaton:historyTimeToLive="P1D">
  <bpmn:startEvent id="invoiced" />
  <bpmn:sequenceFlow id="b1" sourceRef="invoiced" targetRef="charge" />
  <bpmn:userTask id="charge" name="Charge" />
  <bpmn:sequenceFlow id="b2" sourceRef="charge" targetRef="paid">
    <bpmn:conditionExpression>\${paid}</bpmn:conditionExpression>
  </bpmn:sequenceFlow>
  <bpmn:sequenceFlow id="b3" sourceRef="charge" targetRef="unpaid">
    <bpmn:conditionExpression>\${!paid}</bpmn:conditionExpression>
  </bpmn:sequenceFlow>
  <bpmn:endEvent id="paid" />
  <bpmn:endEvent id="unpaid" />
</bpmn:process>`);

const UNBOUND = (id: string) =>
  executable(
    `<bpmn:startEvent id="begin" /><bpmn:serviceTask id="${id}" name="Call &amp; wait" />`,
  );

let dir: string;
before(async () => {
  dir = await mkdtemp(join(tmpdir(), 'roundtrip-'));
});
after(() => rm(dir, { recursive: true, force: true }));

type Seen = Omit<RoundTripResult, 'rebuilt'> & { rebuilt: boolean };

const rows: [string, string, Seen][] = [
  [
    'a plain executable process round-trips equivalent',
    PLAIN,
    {
      measurement: {
        kind: 'compared',
        level: 'same',
        normalizations: [['synthesized-ids'], ['derived-name']],
        engineReadDrops: 0,
      },
      rebuilt: true,
      printWarnings: 0,
      importWarnings: {},
      engineReadDrops: 0,
      inventory: {
        layoutRegenerated: false,
        idsReplaced: 2,
        gatewayLabelsDropped: 0,
        // 'Work' is derivable from the id `work`: the IR drops it, the XML has it
        labels: { original: 1, preserved: 1 },
      },
    },
  ],
  [
    'a named gateway keeps its name and comes back without its layout and its ids',
    MODELLED_GATEWAY,
    {
      measurement: {
        kind: 'compared',
        level: 'same',
        normalizations: [
          ['synthesized-ids'],
          ['element-order'],
          ['derived-name'],
        ],
        engineReadDrops: 0,
      },
      rebuilt: true,
      printWarnings: 0,
      importWarnings: { lane: 1 },
      engineReadDrops: 0,
      inventory: {
        layoutRegenerated: true,
        idsReplaced: 8,
        gatewayLabelsDropped: 0,
        labels: { original: 2, preserved: 2 },
      },
    },
  ],
  [
    'a step leaving only through conditioned flows is tolerated, and its no-match run would fail at the inserted gateway',
    CONDITIONED_ONLY,
    {
      measurement: {
        kind: 'compared',
        level: 'same',
        normalizations: [
          ['synthesized-ids'],
          ['element-order'],
          ['uncontrolled-flow'],
          ['derived-name'],
        ],
        engineReadDrops: 0,
      },
      rebuilt: true,
      printWarnings: 0,
      importWarnings: {},
      engineReadDrops: 0,
      inventory: {
        layoutRegenerated: false,
        idsReplaced: 5,
        gatewayLabelsDropped: 0,
        labels: { original: 3, preserved: 3 },
      },
      noMatchAtGateway: true,
    },
  ],
  [
    'a file of two processes compares each with its rebuild, and a tolerance in the second counts',
    TWO_PROCESSES,
    {
      measurement: {
        kind: 'compared',
        level: 'same',
        normalizations: [
          ['synthesized-ids'],
          ['uncontrolled-flow'],
          ['derived-name'],
        ],
        engineReadDrops: 0,
      },
      rebuilt: true,
      printWarnings: 0,
      importWarnings: {},
      engineReadDrops: 0,
      inventory: {
        layoutRegenerated: false,
        idsReplaced: 5,
        gatewayLabelsDropped: 0,
        labels: { original: 2, preserved: 2 },
      },
      noMatchAtGateway: true,
    },
  ],
  [
    'an unsupported construct is refused with its error class as the construct',
    UNBOUND('t1'),
    {
      measurement: {
        kind: 'refused',
        construct: 'UnsupportedServiceTaskFormError',
        reason:
          "UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: no execution discriminator",
        message: [
          "service task 't1' uses an unsupported execution form: no execution discriminator",
          "help: the supported forms are a Java class ('operaton:class', or its deprecated alias 'camunda:class'), an expression ('operaton:expression'), a delegate expression ('operaton:delegateExpression'), an external task topic ('operaton:type=\"external\"' with 'operaton:topic'), a built-in mail or shell task with its fields ('operaton:type=\"mail\"' or 'operaton:type=\"shell\"' with their 'operaton:field' children), a decision reference on a business rule task ('operaton:decisionRef'), or a connector ('operaton:connector' with its 'operaton:connectorId')",
        ].join('\n'),
      },
      rebuilt: false,
      printWarnings: 0,
      importWarnings: {},
    },
  ],
];

for (const [title, xml, expected] of rows) {
  test(`a document's round trip yields exactly one measurement: ${title}`, async () => {
    const { rebuilt, ...rest } = await roundTrip(
      xml,
      await mkdtemp(join(dir, 'doc-')),
    );
    assert.deepEqual({ ...rest, rebuilt: rebuilt !== undefined }, expected);
  });
}

test('a round trip that compares equivalent but dropped what Operaton reads is divergent, on the warned line with its drop kind', async () => {
  const listener = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="work" />
  <bpmn:userTask id="work" operaton:formHandlerClass="com.acme.FormHandler" />
  <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="done" />
  <bpmn:endEvent id="done" />`);
  const control = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="work" />
  <bpmn:userTask id="work" />
  <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="done" />
  <bpmn:endEvent id="done" />`);
  const seen = await Promise.all(
    [listener, control].map(async (xml) => {
      const r = await roundTrip(xml, await mkdtemp(join(dir, 'doc-')));
      return [
        r.measurement.kind === 'compared' && r.measurement.level,
        r.engineReadDrops,
        classify(r.measurement).category,
        r.differenceKinds,
        r.unwarnedDifferences,
      ];
    }),
  );
  assert.deepEqual(seen, [
    ['same', 1, 'DIVERGENT', ['dropped what Operaton reads'], 0],
    ['same', 0, 'EQUIVALENT_BY_EXCEPTION', undefined, undefined],
  ]);
});

test('refusals share a reason exactly when they differ only in ids, names and counts', async () => {
  const processes = (n: number) =>
    definitions(
      Array.from(
        { length: n },
        (_, i) =>
          `<bpmn:process id="p${i}" isExecutable="false"><bpmn:startEvent id="s${i}" /></bpmn:process>`,
      ).join('\n'),
    );
  const cases: [string, string][] = [
    ['two processes, none executable', processes(2)],
    ['four processes, none executable', processes(4)],
    ['a service task without a binding', UNBOUND('t1')],
    ['another service task without a binding', UNBOUND('t2')],
  ];
  const reasons = await Promise.all(
    cases.map(async ([title, xml]) => {
      const err = await xmlToIr(xml).then(
        () => assert.fail(`${title} imported`),
        (e: unknown) => e,
      );
      assert.ok(err instanceof UnsupportedConstructError);
      return [title, refusalReason(err, xml)];
    }),
  );
  const none = `UnsupportedDocumentError: none of its N processes is marked 'isExecutable="true"'`;
  const service =
    "UnsupportedServiceTaskFormError: service task '...' uses an unsupported execution form: no execution discriminator";
  assert.deepEqual(reasons, [
    ['two processes, none executable', none],
    ['four processes, none executable', none],
    ['a service task without a binding', service],
    ['another service task without a binding', service],
  ]);
});

// A listener keeps the gateway from being folded into the start, so it stays an element of its own.
const LISTENER =
  '<bpmn:extensionElements><operaton:executionListener event="start" class="a.B" /></bpmn:extensionElements>';

// A route condition without `${}` is a string to Operaton, so the route fails on every evaluation.
const BARE_CONDITION = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="ok" />
  <bpmn:exclusiveGateway id="ok" default="no" />
  <bpmn:sequenceFlow id="yes" sourceRef="ok" targetRef="done">
    <bpmn:conditionExpression>approved</bpmn:conditionExpression>
  </bpmn:sequenceFlow>
  <bpmn:sequenceFlow id="no" sourceRef="ok" targetRef="done" />
  <bpmn:endEvent id="done" />`);

test('an original that deploys but fails every run is ALWAYS_FAILS, ahead of the refusals, and one the engine refuses is not', async () => {
  const engine = { url: 'unused', version: 'stub', stop: async () => {} };
  const deploys: Deployment = { deployed: true, definitions: 1 };
  const refused: Deployment = { deployed: false, definitions: 0, error: 'no' };
  const cases: [string, string, Deployment][] = [
    ['a route condition without an opener, deployed', BARE_CONDITION, deploys],
    ['the same document, not deployed', BARE_CONDITION, refused],
    ['another refusal', UNBOUND('t1'), deploys],
  ];
  const seen = [];
  for (const [title, xml, original] of cases) {
    const row = await roundTripRow(engine, xml, 'x', original);
    seen.push([
      title,
      {
        category: row.category,
        shape: row.shape,
        elementId: row.elementId,
        construct: row.construct,
        message:
          row.shape || row.construct === 'ElementFailsEveryRunError'
            ? row.message
            : undefined,
      },
    ]);
  }
  assert.deepEqual(seen, [
    [
      'a route condition without an opener, deployed',
      {
        category: 'ALWAYS_FAILS',
        shape: 'flow-condition-without-opener',
        elementId: 'yes',
        construct: undefined,
        message:
          'deploys, but yes fails every time it runs (flow-condition-without-opener)',
      },
    ],
    [
      'the same document, not deployed',
      {
        category: 'OUT_OF_SCOPE',
        shape: undefined,
        elementId: undefined,
        construct: 'ElementFailsEveryRunError',
        message: 'yes fails every time it runs (flow-condition-without-opener)',
      },
    ],
    [
      'another refusal',
      {
        category: 'OUT_OF_SCOPE',
        shape: undefined,
        elementId: undefined,
        construct: 'UnsupportedServiceTaskFormError',
        message: undefined,
      },
    ],
  ]);
});

// Nine differences: the gateway `ok`, the task `work`, the flow `ok -> work`,
// the flow `work -> done`, the boundary `late` on `work` and its flow to
// `done`, and the step `extra` with its two flows, which only the second model
// has.
async function divergentPair(): Promise<[BpmnDocument, BpmnDocument]> {
  const shared = (gateway: string, condition: string) => `
    <bpmn:startEvent id="begin" />
    <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="ok" />
    ${gateway}
    <bpmn:sequenceFlow id="yes" sourceRef="ok" targetRef="work">
      <bpmn:conditionExpression>\${${condition}}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="no" sourceRef="ok" targetRef="done" />
    <bpmn:endEvent id="done" />`;
  const original =
    executable(`${shared('<bpmn:exclusiveGateway id="ok" default="no">' + LISTENER + '</bpmn:exclusiveGateway>', 'approved')}
    <bpmn:userTask id="work" name="Work" />
    <bpmn:boundaryEvent id="late" attachedToRef="work">
      <bpmn:timerEventDefinition><bpmn:timeDuration>PT1H</bpmn:timeDuration></bpmn:timerEventDefinition>
    </bpmn:boundaryEvent>
    <bpmn:sequenceFlow id="f3" sourceRef="late" targetRef="done" />
    <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="done" />`);
  const changed =
    executable(`${shared('<bpmn:exclusiveGateway id="ok" default="no" operaton:asyncBefore="true">' + LISTENER + '</bpmn:exclusiveGateway>', 'rejected')}
    <bpmn:userTask id="work" name="Other" />
    <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="extra" />
    <bpmn:task id="extra" />
    <bpmn:sequenceFlow id="f4" sourceRef="extra" targetRef="done" />`);
  return [
    (await xmlToIr(original)).processes,
    (await xmlToIr(changed)).processes,
  ];
}

test('a divergence is named by the kinds and fields that differ, without ids or values', async () => {
  const [a, b] = await divergentPair();
  assert.deepEqual(differenceKinds(compareDocuments(a, b).differences, a, b), [
    // keyed by a gateway signature, not by the id `ok`
    'exclusiveGateway.asyncBefore',
    'only-a:boundaryEvent',
    'only-a:sequenceFlow',
    'only-b:sequenceFlow',
    'only-b:task',
    'sequenceFlow.conditionExpression',
    'userTask.name',
  ]);
});

test('a difference has a warning when its element has one, or the element a gateway, flow or boundary is keyed by', async () => {
  const [a, b] = await divergentPair();
  const { differences } = compareDocuments(a, b);
  const cases: [string, string[], number][] = [
    ['no warning', [], 9],
    ['the process, which no difference is on', ['p'], 9],
    ['the start, a neighbour of the gateway only', ['begin'], 7],
    ['the task, which every difference but `extra` touches', ['work'], 2],
    ['the boundary, keyed by its host `work`', ['late'], 2],
    ['the flow `work -> done`, keyed by both its ends', ['f2'], 1],
    ['the gateway, keyed by `begin`, `work` and `done`', ['ok'], 1],
  ];
  assert.deepEqual(
    cases.map(([title, ids]) => [
      title,
      unwarnedDifferences(differences, a, ids),
    ]),
    cases.map(([title, , n]) => [title, n]),
  );
});

test('a rebuild that loses a process diverges, and the loss is an unwarned process difference', async () => {
  const original = (await xmlToIr(TWO_PROCESSES)).processes;
  const rebuild: BpmnDocument = [original[0]];
  const { level, differences } = compareDocuments(original, rebuild);
  assert.deepEqual(
    [
      level,
      differenceKinds(differences, original, rebuild),
      unwarnedDifferences(differences, original, []),
      unwarnedDifferences(differences, original, ['billing']),
    ],
    ['changed', ['only-a:process'], 1, 0],
  );
});

test('a no-match split in the second process fails at the inserted gateway', async () => {
  const [conditioned] = (await xmlToIr(CONDITIONED_ONLY)).processes;
  const [plain] = (await xmlToIr(PLAIN)).processes;
  const second = { ...conditioned, id: 'second' };
  assert.deepEqual(
    [
      failsAtInsertedGateway([plain, second]),
      failsAtInsertedGateway([plain, { ...plain, id: 'second' }]),
    ],
    [true, false],
  );
});

const SMALL_COND =
  '<bpmn:sequenceFlow id="small" sourceRef="review" targetRef="pay"><bpmn:conditionExpression>${amount &lt; 50}</bpmn:conditionExpression></bpmn:sequenceFlow>';
const SMALL_PLAIN =
  '<bpmn:sequenceFlow id="small" sourceRef="review" targetRef="pay" />';

const NESTED_SPLIT = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="sub" />
  <bpmn:subProcess id="sub">
    <bpmn:startEvent id="inner" />
    <bpmn:sequenceFlow id="g1" sourceRef="inner" targetRef="review" />
    <bpmn:userTask id="review" name="Review" />
    <bpmn:sequenceFlow id="g2" sourceRef="review" targetRef="a"><bpmn:conditionExpression>\${x == 1}</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:sequenceFlow id="g3" sourceRef="review" targetRef="b"><bpmn:conditionExpression>\${x == 2}</bpmn:conditionExpression></bpmn:sequenceFlow>
    <bpmn:endEvent id="a" />
    <bpmn:endEvent id="b" />
  </bpmn:subProcess>
  <bpmn:sequenceFlow id="f2" sourceRef="sub" targetRef="done" />
  <bpmn:endEvent id="done" />`);

const insertedGatewayRows: [string, string, boolean][] = [
  ['one conditioned flow gets no inserted gateway', fromReview(''), false],
  ['two conditioned flows meet the inserted gateway', CONDITIONED_ONLY, true],
  [
    'two conditioned flows with a default leave through the default',
    fromReview(SMALL_COND, ' default="small"'),
    false,
  ],
  [
    'a conditioned and a plain flow need no inserted gateway',
    fromReview(SMALL_PLAIN),
    false,
  ],
  ['a conditioned split inside a sub-process counts', NESTED_SPLIT, true],
];

test('only a step left through two or more conditioned flows without a default fails at the inserted gateway', async () => {
  const seen = await Promise.all(
    insertedGatewayRows.map(async ([title, xml]) => [
      title,
      failsAtInsertedGateway((await xmlToIr(xml)).processes),
    ]),
  );
  assert.deepEqual(
    seen,
    insertedGatewayRows.map(([title, , fails]) => [title, fails]),
  );
});

const REFUSAL = 'ENGINE-09003 Unknown property used in expression';

// What a stub engine answers to the rebuild's deployment: a refusal, or a
// deployment of that many process definitions.
const deployCases: [
  string,
  { refused: true } | { definitions: number },
  Deployment,
  Record<string, unknown>,
][] = [
  [
    'a rebuild the engine refuses is a tool error at deploy',
    { refused: true },
    { deployed: true, definitions: 1 },
    {
      category: 'TOOL_ERROR',
      step: 'deploy',
      message: REFUSAL,
      rebuildDeploys: false,
      rebuildError: REFUSAL,
      originalDefinitions: 1,
      rebuildDefinitions: 0,
    },
  ],
  [
    'a rebuild that deploys fewer process definitions than the original is a tool error at deploy',
    { definitions: 1 },
    { deployed: true, definitions: 2 },
    {
      category: 'TOOL_ERROR',
      step: 'deploy',
      message: "deployed 1 of the original's 2 process definitions",
      rebuildDeploys: false,
      rebuildError: "deployed 1 of the original's 2 process definitions",
      originalDefinitions: 2,
      rebuildDefinitions: 1,
    },
  ],
  [
    'a rebuild that deploys as many process definitions as the original deploys',
    { definitions: 1 },
    { deployed: true, definitions: 1 },
    {
      category: 'EQUIVALENT_BY_EXCEPTION',
      step: undefined,
      message: undefined,
      rebuildDeploys: true,
      rebuildError: undefined,
      originalDefinitions: 1,
      rebuildDefinitions: 1,
    },
  ],
  [
    'an original that deploys no process definition leaves the rebuild ungated',
    { definitions: 1 },
    {
      deployed: false,
      definitions: 0,
      error: 'deployed no process definition',
    },
    {
      category: 'EQUIVALENT_BY_EXCEPTION',
      step: undefined,
      message: undefined,
      rebuildDeploys: true,
      rebuildError: undefined,
      originalDefinitions: 0,
      rebuildDefinitions: 1,
    },
  ],
];

test('whether an equivalent rebuild deploys counts its process definitions against the original', async () => {
  let answer: (typeof deployCases)[number][1] = { refused: true };
  const server = createServer((req, res) => {
    res.writeHead(
      req.method === 'DELETE' ? 204 : 'refused' in answer ? 500 : 200,
      { 'content-type': 'application/json' },
    );
    if (req.method === 'DELETE') return void res.end();
    res.end(
      JSON.stringify(
        'refused' in answer
          ? { type: 'ProcessEngineException', message: REFUSAL }
          : {
              id: 'd',
              deployedProcessDefinitions: Object.fromEntries(
                Array.from({ length: answer.definitions }, (_, i) => [
                  `p${i}`,
                  {},
                ]),
              ),
            },
      ),
    );
  });
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const engine = { url, version: 'stub', stop: async () => {} };
  try {
    const seen = [];
    for (const [title, rebuild, original, expected] of deployCases) {
      answer = rebuild;
      const row = await roundTripRow(engine, PLAIN, 'plain', original);
      seen.push([
        title,
        Object.fromEntries(
          Object.keys(expected).map((k) => [k, row[k as keyof typeof row]]),
        ),
      ]);
    }
    assert.deepEqual(
      seen,
      deployCases.map(([title, , , expected]) => [title, expected]),
    );
  } finally {
    server.close();
  }
});

// An HTTP connector with a headers map and a script response: the request
// parameters never become process variables, the response parameter does.
const CONNECTOR = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="call" />
  <bpmn:serviceTask id="call" name="Call the service">
    <bpmn:extensionElements>
      <operaton:connector>
        <operaton:connectorId>http-connector</operaton:connectorId>
        <operaton:inputOutput>
          <operaton:inputParameter name="url">http://localhost/api</operaton:inputParameter>
          <operaton:inputParameter name="method">POST</operaton:inputParameter>
          <operaton:inputParameter name="headers">
            <operaton:map>
              <operaton:entry key="Accept">application/json</operaton:entry>
            </operaton:map>
          </operaton:inputParameter>
          <operaton:outputParameter name="status">\${statusCode}</operaton:outputParameter>
          <operaton:outputParameter name="body">
            <operaton:script scriptFormat="groovy">S(response).prop("id").value()</operaton:script>
          </operaton:outputParameter>
        </operaton:inputOutput>
      </operaton:connector>
    </bpmn:extensionElements>
  </bpmn:serviceTask>
  <bpmn:sequenceFlow id="f2" sourceRef="call" targetRef="done" />
  <bpmn:endEvent id="done" />`);

const SAGA = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="book" />
  <bpmn:serviceTask id="book" name="Book" operaton:expression="\${true}" />
  <bpmn:boundaryEvent id="undoBook" attachedToRef="book">
    <bpmn:compensateEventDefinition id="undoBookDef" />
  </bpmn:boundaryEvent>
  <bpmn:serviceTask id="cancel" name="Cancel" isForCompensation="true" operaton:expression="\${true}" />
  <bpmn:sequenceFlow id="f2" sourceRef="book" targetRef="fail" />
  <bpmn:intermediateThrowEvent id="fail">
    <bpmn:compensateEventDefinition id="failDef" activityRef="book" />
  </bpmn:intermediateThrowEvent>
  <bpmn:sequenceFlow id="f3" sourceRef="fail" targetRef="done" />
  <bpmn:endEvent id="done" />
  <bpmn:association id="assoc" associationDirection="One" sourceRef="undoBook" targetRef="cancel" />`);

// A script task and an execution listener that load their scripts from files.
// The files are read when the script runs, so neither side needs them to deploy.
const LOADED_SCRIPTS = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="run" />
  <bpmn:scriptTask id="run" name="Run the script" scriptFormat="groovy" operaton:resource="deployment://scripts/run.groovy">
    <bpmn:extensionElements>
      <operaton:executionListener event="end">
        <operaton:script scriptFormat="groovy" resource="classpath://scripts/after.groovy" />
      </operaton:executionListener>
    </bpmn:extensionElements>
  </bpmn:scriptTask>
  <bpmn:sequenceFlow id="f2" sourceRef="run" targetRef="done" />
  <bpmn:endEvent id="done" />`);

// Models whose rebuild must deploy on the engine image with nothing dropped.
const ENGINE_MODELS: [string, string][] = [
  ['a connector-bound service task', CONNECTOR],
  ['a saga with a compensation association', SAGA],
  ['a script task and listener loading scripts from files', LOADED_SCRIPTS],
];

test('every engine model round-trips equivalent with no warning and nothing dropped that Operaton reads', async () => {
  const seen = await Promise.all(
    ENGINE_MODELS.map(async ([title, xml]) => {
      const r = await roundTrip(xml, await mkdtemp(join(dir, 'doc-')));
      return [
        title,
        r.measurement.kind,
        classify(r.measurement),
        r.engineReadDrops,
        r.importWarnings,
        r.printWarnings,
      ];
    }),
  );
  assert.deepEqual(
    seen,
    ENGINE_MODELS.map(([title]) => [
      title,
      'compared',
      { category: 'EQUIVALENT_BY_EXCEPTION', exceptions: ['derived-name'] },
      0,
      {},
      0,
    ]),
  );
});

// Needs Docker: BPMNSCRIPT_ENGINE=1 node --test src/roundtrip.test.ts
test(
  'the original and the rebuild of every engine model deploy one process definition each on the engine image',
  { skip: process.env.BPMNSCRIPT_ENGINE === undefined },
  async () => {
    const engine = await startEngine();
    try {
      const seen = [];
      for (const [title, xml] of ENGINE_MODELS) {
        const original = await deploy(engine, xml, `${title} original`);
        const row = await roundTripRow(engine, xml, title, original);
        seen.push([
          title,
          row.category,
          row.engineReadDrops,
          row.rebuildDeploys,
          row.originalDefinitions,
          row.rebuildDefinitions,
        ]);
      }
      assert.deepEqual(
        seen,
        ENGINE_MODELS.map(([title]) => [
          title,
          'EQUIVALENT_BY_EXCEPTION',
          0,
          true,
          1,
          1,
        ]),
      );
    } finally {
      await engine.stop();
    }
  },
);
