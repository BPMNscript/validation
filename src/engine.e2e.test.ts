import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { deploy, startEngine, type Deployment, type Engine } from './engine.ts';

const bpmn = (
  attrs: string,
  start = '<bpmn:startEvent id="s"/>',
) => `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:operaton="http://operaton.org/schema/1.0/bpmn" targetNamespace="t">
  <bpmn:message id="m" name="go"/>
  <bpmn:process id="p" ${attrs}>${start}<bpmn:endEvent id="e"/>
    <bpmn:sequenceFlow id="f" sourceRef="s" targetRef="e"/>
  </bpmn:process>
</bpmn:definitions>`;

describe("the engine's verdict on a document", () => {
  let engine: Engine;
  before(async () => {
    engine = await startEngine();
  });
  after(async () => {
    await engine?.stop();
  });

  const rows: [string, string, Deployment][] = [
    [
      'an executable process with a time to live deploys one definition',
      bpmn('isExecutable="true" operaton:historyTimeToLive="P1D"'),
      { deployed: true, definitions: 1 },
    ],
    [
      'an executable process without a time to live deploys (enforcement is off)',
      bpmn('isExecutable="true"'),
      { deployed: true, definitions: 1 },
    ],
    [
      'a document whose only process is not executable deploys nothing',
      bpmn('isExecutable="false"'),
      {
        deployed: false,
        definitions: 0,
        error: 'deployed no process definition',
      },
    ],
  ];
  for (const [title, xml, expected] of rows) {
    it(title, async () => {
      assert.deepEqual(await deploy(engine, xml, 'verdict'), expected);
    });
  }

  it('a document the engine cannot parse, or whose timer start needs a bean or variables, has an unreadable cycle or no due date left, is refused with the engine message', async () => {
    const unbound = bpmn(
      'isExecutable="true"',
      '<bpmn:startEvent id="s"/><bpmn:serviceTask id="t"/>',
    );
    const twoCollaborations = bpmn('isExecutable="true"').replace(
      '<bpmn:message',
      '<bpmn:collaboration id="c1"/><bpmn:collaboration id="c2"/><bpmn:message',
    );
    const timerStart = (attrs: string, cycle: string) =>
      bpmn(
        'isExecutable="true"',
        `<bpmn:startEvent id="s" ${attrs}><bpmn:timerEventDefinition><bpmn:timeCycle>${cycle}</bpmn:timeCycle></bpmn:timerEventDefinition></bpmn:startEvent>`,
      );
    assert.deepEqual(
      [
        await deploy(engine, '<nope', 'broken'),
        await deploy(engine, unbound, 'unbound'),
        await deploy(engine, twoCollaborations, 'twoCollaborations'),
        await deploy(engine, timerStart('', '${missing.cycle}'), 'bean'),
        await deploy(
          engine,
          timerStart('operaton:jobPriority="${p.get()}"', 'R3/PT10H'),
          'priority',
        ),
        await deploy(engine, timerStart('', '* 9 * * Mon-Fri *'), 'cron'),
        await deploy(
          engine,
          timerStart('', 'R12/2020-09-27T18:05:00Z/P1M'),
          'expired',
        ),
      ].map((r) => ({
        ...r,
        error: r.error?.split(' ').slice(0, 5).join(' '),
      })),
      [
        {
          deployed: false,
          definitions: 0,
          error: "ENGINE-09003 Could not parse 'model.bpmn'.",
        },
        {
          deployed: false,
          definitions: 0,
          error: 'ENGINE-09005 Could not parse BPMN',
        },
        {
          deployed: false,
          definitions: 0,
          error: 'ENGINE-01009 Error while parsing process.',
        },
        {
          deployed: false,
          definitions: 0,
          error: 'Unknown property used in expression:',
        },
        {
          deployed: false,
          definitions: 0,
          error: "UTILS-02001 Parameter 'variableScope' is null",
        },
        {
          deployed: false,
          definitions: 0,
          error: 'ENGINE-09026 Exception while parsing cycle',
        },
        {
          deployed: false,
          definitions: 0,
          error: 'duedate is null',
        },
      ],
    );
  });

  it('a failure that is no parse refusal stops the caller', async () => {
    await assert.rejects(
      deploy({ ...engine, url: `${engine.url}/missing` }, bpmn(''), 'lost'),
      /^Error: deploying lost: HTTP 404 /,
    );
  });
});
