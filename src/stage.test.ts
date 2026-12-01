import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NORMALIZATIONS } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { sharedTables, type Row } from './report.ts';
import { toRow, type FuzzRow } from './stages/generated.ts';
import { toleranceDrift } from './stage.ts';

test('the shared report tables count every category and name each exception with its numeral', () => {
  const rows: Row[] = [
    { key: 'a', category: 'EQUIVALENT', exceptions: [], engineReadDrops: 0 },
    {
      key: 'b',
      category: 'EQUIVALENT_BY_EXCEPTION',
      exceptions: ['gateway-names', 'pass-through-gateways'],
      engineReadDrops: 2,
    },
    {
      key: 'c',
      category: 'EQUIVALENT_BY_EXCEPTION',
      exceptions: ['pass-through-gateways', 'uncontrolled-flow'],
      noMatchAtGateway: true,
      engineReadDrops: 0,
    },
    { key: 'k', category: 'EQUIVALENT', exceptions: [] },
    { key: 'd', category: 'OUT_OF_SCOPE', exceptions: [] },
    { key: 'e', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 0 },
    { key: 'f', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 3 },
    { key: 'g', category: 'DIVERGENT', exceptions: [], warned: false },
    { key: 'h', category: 'DIVERGENT', exceptions: [], warned: true },
    { key: 'i', category: 'DIVERGENT', exceptions: [] },
    { key: 'j', category: 'INVALID_INPUT', exceptions: [] },
  ];
  assert.equal(
    sharedTables(rows),
    [
      '| Category | Count |',
      '| --- | ---: |',
      '| EQUIVALENT | 2 |',
      '| EQUIVALENT_BY_EXCEPTION | 2 |',
      '| DIVERGENT | 5 |',
      '| OUT_OF_SCOPE | 1 |',
      '| TOOL_ERROR | 0 |',
      '| INVALID_INPUT | 1 |',
      '| Total | 11 |',
      '',
      '| Pass rate | Count |',
      '| --- | ---: |',
      '| pass: equivalent | 4 (40.0%) |',
      '| strict pass: nothing dropped that Operaton reads | 2 (20.0%) |',
      '',
      '| Exception | Count |',
      '| --- | ---: |',
      '| (ii) gateway-names | 1 |',
      '| (iii) pass-through-gateways | 2 |',
      '| (v) expression-parse-trees | 0 |',
      '| (vi) default-history-time-to-live | 0 |',
      '| (vii) implicit-end | 0 |',
      '| (viii) uncontrolled-flow | 1 |',
      '| (ix) unconditioned-last-route | 0 |',
      '| (x) nested-forks | 0 |',
      '| (xi) dangling-error-reference | 0 |',
      '| (viii) uncontrolled-flow, engine error at the inserted gateway | 1 |',
      '',
      '| Divergence | Count |',
      '| --- | ---: |',
      '| DIVERGENT, every difference has a warning | 1 |',
      '| DIVERGENT, some difference has no warning | 2 |',
      '| DIVERGENT, warned, not matched to elements | 2 |',
      '',
    ].join('\n'),
  );
});

test('a generated row records whether its outcome carried any warning', () => {
  const outcome = (printWarningCategories: string[], imported: string[]) =>
    ({
      seed: 1,
      valid: true,
      outcome: {
        cls: 'clean',
        symptom: 'clean',
        comparison: 'changed',
        printWarningCategories,
        importWarningCategories: imported,
      },
    }) satisfies FuzzRow;
  assert.deepEqual(
    [
      outcome([], []),
      outcome(['rewritten'], []),
      outcome([], ['extensionAttribute']),
    ].map((r) => toRow('document', r).warned),
    [false, true, true],
  );
  assert.equal(toRow('document', { seed: 2, valid: false }).warned, undefined);
});

test('a generated row carries the engine-read drops of its outcome, absent when the first import did not succeed', () => {
  const clean = (drops?: number) =>
    toRow('document', {
      seed: 1,
      valid: true,
      outcome: {
        cls: 'clean',
        symptom: 'clean',
        comparison: 'same',
        printWarningCategories: [],
        importWarningCategories: [],
        engineReadDrops: drops,
      },
    });
  const invalid = toRow('document', { seed: 2, valid: false });
  assert.deepEqual(
    [clean(0), clean(3), clean(), invalid].map((r) => r.engineReadDrops),
    [0, 3, undefined, undefined],
  );
});

test('the tolerance table must name exactly the helper normalizations, in order', () => {
  const names = [...NORMALIZATIONS];
  const swapped = [names[1]!, names[0]!, ...names.slice(2)];
  assert.deepEqual(
    [names, names.slice(1), [...names, 'new'], swapped].map(
      (n) => toleranceDrift(n) !== undefined,
    ),
    [false, true, true, true],
  );
});
