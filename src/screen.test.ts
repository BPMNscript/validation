import assert from 'node:assert/strict';
import { test } from 'node:test';
import { xmlToIr } from '../.tool/bpmnscript/packages/transform/out/index.js';
import { screen, sizeBand, structuralKey } from './screen.ts';

const CAM = 'http://camunda.org/schema/1.0/bpmn';
const OPE = 'http://operaton.org/schema/1.0/bpmn';
const ACT = 'http://activiti.org/bpmn';
const EXE = 'isExecutable="true"';

const doc = (
  ns: string,
  prefix: string,
  flag: string,
  body = `<bpmn:userTask id="t" ${prefix}:assignee="bob"/>`,
) =>
  `<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:${prefix}="${ns}"><bpmn:process id="p" ${flag}>${body}</bpmn:process></bpmn:definitions>`;

test('each document gets exactly one screening reason, and the prefilter needs an executable process using the extension', async () => {
  const rows: [string, string, { reason: string; size?: number }][] = [
    ['an empty file', '  \n', { reason: 'empty' }],
    [
      'malformed XML',
      `<bpmn:definitions xmlns:camunda="${CAM}"><bpmn:process ${EXE}>`,
      { reason: 'unparseable' },
    ],
    ['no executable flag', doc(CAM, 'camunda', ''), { reason: 'no-candidate' }],
    [
      'only activiti:assignee',
      doc(ACT, 'activiti', EXE),
      { reason: 'no-candidate' },
    ],
    [
      'camunda:assignee',
      doc(CAM, 'camunda', EXE),
      { reason: 'prefiltered', size: 1 },
    ],
    [
      'operaton:assignee',
      doc(OPE, 'operaton', EXE),
      { reason: 'prefiltered', size: 1 },
    ],
    [
      'the namespace declared, never used',
      doc(CAM, 'camunda', EXE, '<bpmn:userTask id="t"/>'),
      { reason: 'no-extension-usage' },
    ],
    [
      'every process non-executable',
      doc(CAM, 'camunda', 'isExecutable="false"'),
      { reason: 'no-executable-process' },
    ],
    [
      'a sub-process counts its inner flow nodes, not flows or data objects',
      doc(
        CAM,
        'camunda',
        EXE,
        '<bpmn:startEvent id="s"/><bpmn:subProcess id="sp"><bpmn:userTask id="a" camunda:assignee="b"/><bpmn:task id="b"/><bpmn:dataObject id="d"/><bpmn:sequenceFlow id="f" sourceRef="a" targetRef="b"/></bpmn:subProcess>',
      ),
      { reason: 'prefiltered', size: 4 },
    ],
  ];
  assert.deepEqual(
    await Promise.all(
      rows.map(async ([title, xml]) => [title, await screen(xml)]),
    ),
    rows.map(([title, , expected]) => [title, expected]),
  );
  assert.deepEqual([1, 10, 11, 25, 26, 50, 51].map(sizeBand), [
    '1-10',
    '1-10',
    '11-25',
    '11-25',
    '26-50',
    '26-50',
    '51+',
  ]);
});

test('documents that differ only in layout, formatting and element order share a structural key, a renamed task does not', async () => {
  const model = (name: string, reversed = false, extra = '') => {
    const parts = [
      '<bpmn:startEvent id="s"/>',
      `<bpmn:task id="t" name="${name}"/>`,
      '<bpmn:endEvent id="e"/>',
      '<bpmn:sequenceFlow id="f1" sourceRef="s" targetRef="t"/><bpmn:sequenceFlow id="f2" sourceRef="t" targetRef="e"/>',
    ];
    if (reversed) parts.reverse();
    return `<?xml version="1.0"?>\n\n<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" targetNamespace="x"><bpmn:process id="p" ${EXE}>${parts.join('')}</bpmn:process>${extra}</bpmn:definitions>`;
  };
  const key = async (xml: string) =>
    structuralKey((await xmlToIr(xml)).processes);
  const plain = await key(model('Work'));
  const diagram =
    '<bpmndi:BPMNDiagram id="d"><bpmndi:BPMNPlane id="pl" bpmnElement="p"/></bpmndi:BPMNDiagram>';
  assert.equal(await key(model('Work', true, diagram)), plain);
  assert.notEqual(await key(model('Other')), plain);
});

test('two-process documents share a structural key exactly when every process does, in any order', async () => {
  const proc = (id: string, task: string) =>
    `<bpmn:process id="${id}" ${EXE}><bpmn:startEvent id="${id}s"/><bpmn:task id="${id}t" name="${task}"/><bpmn:sequenceFlow id="${id}f" sourceRef="${id}s" targetRef="${id}t"/></bpmn:process>`;
  const file = (...processes: string[]) =>
    `<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" targetNamespace="x">${processes.join('')}</bpmn:definitions>`;
  const key = async (xml: string) =>
    structuralKey((await xmlToIr(xml)).processes);
  const base = await key(file(proc('a', 'Work'), proc('b', 'Bill')));
  const rows: [string, string, boolean][] = [
    [
      'the processes in the other order',
      file(proc('b', 'Bill'), proc('a', 'Work')),
      true,
    ],
    [
      'the second process renamed a task',
      file(proc('a', 'Work'), proc('b', 'Pay')),
      false,
    ],
    ['the second process left out', file(proc('a', 'Work')), false],
  ];
  assert.deepEqual(
    await Promise.all(
      rows.map(async ([title, xml]) => [title, (await key(xml)) === base]),
    ),
    rows.map(([title, , same]) => [title, same]),
  );
});
