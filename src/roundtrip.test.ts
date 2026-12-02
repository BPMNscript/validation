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
import { startEngine } from './engine.ts';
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
        normalizations: [['synthesized-ids']],
        warned: false,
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
    'a named gateway comes back without its name, its layout and its ids',
    MODELLED_GATEWAY,
    {
      measurement: {
        kind: 'compared',
        level: 'same',
        normalizations: [
          ['synthesized-ids'],
          ['gateway-names'],
          ['element-order'],
        ],
        warned: true,
      },
      rebuilt: true,
      printWarnings: 1,
      importWarnings: { lane: 1 },
      engineReadDrops: 0,
      inventory: {
        layoutRegenerated: true,
        idsReplaced: 8,
        gatewayLabelsDropped: 1,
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
        ],
        warned: false,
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
        normalizations: [['synthesized-ids'], ['uncontrolled-flow']],
        warned: false,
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
          'note: the supported forms are a Java class, an expression, a delegate expression, an external task topic, a built-in mail or shell task with its fields, a decision reference on a business rule task, or a connector',
          "note: their attributes are 'operaton:class' (or the deprecated 'camunda:class' alias), 'operaton:expression', 'operaton:delegateExpression', 'operaton:type=\"external\"' with 'operaton:topic', 'operaton:type=\"mail\"' or 'operaton:type=\"shell\"' with their 'operaton:field' children, 'operaton:decisionRef', and 'operaton:connector' with its 'operaton:connectorId'",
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

test('a model that drops a setting Operaton reads is equivalent but counts the drop', async () => {
  const listener = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="done">
    <bpmn:extensionElements>
      <operaton:executionListener expression="\${log}" />
    </bpmn:extensionElements>
  </bpmn:sequenceFlow>
  <bpmn:endEvent id="done" />`);
  const control = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="done" />
  <bpmn:endEvent id="done" />`);
  const seen = await Promise.all(
    [listener, control].map(async (xml) => {
      const r = await roundTrip(xml, await mkdtemp(join(dir, 'doc-')));
      return [r.engineReadDrops, classify(r.measurement).category];
    }),
  );
  assert.deepEqual(seen, [
    [1, 'EQUIVALENT'],
    [0, 'EQUIVALENT'],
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
    executable(`${shared('<bpmn:exclusiveGateway id="ok" default="no" />', 'approved')}
    <bpmn:userTask id="work" name="Work" />
    <bpmn:boundaryEvent id="late" attachedToRef="work">
      <bpmn:timerEventDefinition><bpmn:timeDuration>PT1H</bpmn:timeDuration></bpmn:timerEventDefinition>
    </bpmn:boundaryEvent>
    <bpmn:sequenceFlow id="f3" sourceRef="late" targetRef="done" />
    <bpmn:sequenceFlow id="f2" sourceRef="work" targetRef="done" />`);
  const changed =
    executable(`${shared('<bpmn:exclusiveGateway id="ok" default="no" operaton:asyncBefore="true" />', 'rejected')}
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

test('an equivalent round trip whose rebuild the engine refuses is a tool error at deploy', async () => {
  const refusal = 'ENGINE-09003 Unknown property used in expression';
  const server = createServer((req, res) => {
    res.writeHead(500, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify({ type: 'ProcessEngineException', message: refusal }),
    );
  });
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    const row = await roundTripRow(
      { url, version: 'stub', stop: async () => {} },
      PLAIN,
      'plain',
    );
    assert.deepEqual(
      [
        row.category,
        row.exceptions,
        row.step,
        row.message,
        row.rebuildDeploys,
        row.rebuildError,
      ],
      ['TOOL_ERROR', [], 'deploy', refusal, false, refusal],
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

test('a connector-bound model round-trips equivalent and drops nothing Operaton reads', async () => {
  const r = await roundTrip(CONNECTOR, await mkdtemp(join(dir, 'doc-')));
  assert.deepEqual(
    [r.measurement.kind, r.engineReadDrops, r.importWarnings, r.printWarnings],
    ['compared', 0, {}, 0],
  );
  const verdict = classify(r.measurement);
  assert.deepEqual([verdict.category, verdict.exceptions], ['EQUIVALENT', []]);
});

// Needs Docker: BPMNSCRIPT_ENGINE=1 npm test
test(
  'the rebuild of a connector-bound model deploys on the engine image',
  { skip: process.env.BPMNSCRIPT_ENGINE === undefined },
  async () => {
    const engine = await startEngine();
    try {
      const row = await roundTripRow(engine, CONNECTOR, 'connector');
      assert.deepEqual(
        [row.category, row.engineReadDrops, row.rebuildDeploys],
        ['EQUIVALENT', 0, true],
      );
    } finally {
      await engine.stop();
    }
  },
);

const SAGA = executable(`
  <bpmn:startEvent id="begin" />
  <bpmn:sequenceFlow id="f1" sourceRef="begin" targetRef="book" />
  <bpmn:serviceTask id="book" name="Book" operaton:expression="\${true}" />
  <bpmn:boundaryEvent id="undoBook" attachedToRef="book">
    <bpmn:compensateEventDefinition id="undoBookDef" />
  </bpmn:boundaryEvent>
  <bpmn:serviceTask id="cancel" name="Cancel" isForCompensation="true" operaton:expression="\${true}" />
  <bpmn:association id="assoc" associationDirection="One" sourceRef="undoBook" targetRef="cancel" />
  <bpmn:sequenceFlow id="f2" sourceRef="book" targetRef="fail" />
  <bpmn:intermediateThrowEvent id="fail">
    <bpmn:compensateEventDefinition id="failDef" activityRef="book" />
  </bpmn:intermediateThrowEvent>
  <bpmn:sequenceFlow id="f3" sourceRef="fail" targetRef="done" />
  <bpmn:endEvent id="done" />`);

test('a saga with a compensation association round-trips equivalent and drops nothing Operaton reads', async () => {
  const r = await roundTrip(SAGA, await mkdtemp(join(dir, 'doc-')));
  assert.deepEqual(
    [r.measurement.kind, r.engineReadDrops, r.importWarnings, r.printWarnings],
    ['compared', 0, {}, 0],
  );
  const verdict = classify(r.measurement);
  assert.deepEqual([verdict.category, verdict.exceptions], ['EQUIVALENT', []]);
});

test(
  'the rebuild of a saga deploys on the engine image',
  { skip: process.env.BPMNSCRIPT_ENGINE === undefined },
  async () => {
    const engine = await startEngine();
    try {
      const row = await roundTripRow(engine, SAGA, 'saga');
      assert.deepEqual(
        [row.category, row.engineReadDrops, row.rebuildDeploys],
        ['EQUIVALENT', 0, true],
      );
    } finally {
      await engine.stop();
    }
  },
);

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

test('a model whose script task and listener load scripts from files round-trips equivalent and drops nothing Operaton reads', async () => {
  const r = await roundTrip(LOADED_SCRIPTS, await mkdtemp(join(dir, 'doc-')));
  assert.deepEqual(
    [r.measurement.kind, r.engineReadDrops, r.importWarnings, r.printWarnings],
    ['compared', 0, {}, 0],
  );
  const verdict = classify(r.measurement);
  assert.deepEqual([verdict.category, verdict.exceptions], ['EQUIVALENT', []]);
});

test(
  'the rebuild of a model with scripts loaded from files deploys on the engine image',
  { skip: process.env.BPMNSCRIPT_ENGINE === undefined },
  async () => {
    const engine = await startEngine();
    try {
      const row = await roundTripRow(engine, LOADED_SCRIPTS, 'loaded-scripts');
      assert.deepEqual(
        [row.category, row.engineReadDrops, row.rebuildDeploys],
        ['EQUIVALENT', 0, true],
      );
    } finally {
      await engine.stop();
    }
  },
);
