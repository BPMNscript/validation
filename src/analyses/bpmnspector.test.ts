import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  executableFlags,
  parseReport,
  singledOut,
  type Verdict,
} from './bpmnspector.ts';

const report = (valid: boolean, constraints: string[]) =>
  `<validationResult><valid>${valid}</valid><violations>${constraints
    .map(
      (c) =>
        `<violation constraint="${c}" fileName="a.bpmn" line="1" column="2"><message>m</message></violation>`,
    )
    .join('')}</violations></validationResult>`;

test('a report yields its validity and the violations per constraint', () => {
  assert.deepEqual(parseReport(report(true, [])), {
    valid: true,
    violations: {},
  });
  assert.deepEqual(
    parseReport(report(false, ['EXT.128', 'REF_TYPE', 'EXT.128'])),
    { valid: false, violations: { 'EXT.128': 2, REF_TYPE: 1 } },
  );
  assert.throws(() => parseReport('<validationResult/>'), /no <valid>/);
});

test('failing files split into operationRef, calledElement, their union and the rest', () => {
  const v = (valid: boolean, violations: Record<string, number>): Verdict => ({
    valid,
    violations,
  });
  const verdicts = new Map([
    ['a', v(false, { 'EXT.128': 2 })],
    ['b', v(false, { REF_EXISTENCE: 1 })],
    ['c', v(false, { 'EXT.128': 1, REF_TYPE: 1 })],
    ['d', v(false, { 'EXT.135': 2 })],
    ['e', v(true, {})],
  ]);
  assert.deepEqual(singledOut(verdicts), {
    operationRef: ['a', 'c'],
    calledElement: ['b', 'c'],
    union: ['a', 'b', 'c'],
    remaining: ['d'],
  });
});

test('the processes of a document are listed with their isExecutable flag', () => {
  assert.deepEqual(
    executableFlags(
      '<definitions><bpmn:process id="a" isExecutable="true"><task/></bpmn:process><process id="b" isExecutable = \'false\'/><process id="c"/><bpmn:processor/></definitions>',
    ),
    ['true', 'false', 'unset'],
  );
});
