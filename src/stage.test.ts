import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NORMALIZATIONS } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { sharedTables, type Row } from './report.ts';
import { toRow, type FuzzRow } from './stages/generated.ts';
import { toleranceDrift } from './stage.ts';

test('the shared report tables count every category and name each exception with its numeral', () => {
  const rows: Row[] = [
    { key: 'a', category: 'EQUIVALENT', exceptions: [] },
    {
      key: 'b',
      category: 'EQUIVALENT_BY_EXCEPTION',
      exceptions: ['gateway-names', 'pass-through-gateways'],
    },
    {
      key: 'c',
      category: 'EQUIVALENT_BY_EXCEPTION',
      exceptions: ['pass-through-gateways', 'uncontrolled-flow'],
      noMatchAtGateway: true,
    },
    { key: 'd', category: 'OUT_OF_SCOPE', exceptions: [] },
    { key: 'e', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 0 },
    { key: 'f', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 3 },
    { key: 'g', category: 'DIVERGENT', exceptions: [], warned: false },
    { key: 'h', category: 'DIVERGENT', exceptions: [], warned: true },
  ];
  assert.equal(
    sharedTables(rows),
    [
      '| Category | Count |',
      '| --- | ---: |',
      '| EQUIVALENT | 1 |',
      '| EQUIVALENT_BY_EXCEPTION | 2 |',
      '| DIVERGENT | 4 |',
      '| OUT_OF_SCOPE | 1 |',
      '| TOOL_ERROR | 0 |',
      '| INVALID_INPUT | 0 |',
      '| Total | 8 |',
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
      '| DIVERGENT, warned, not matched to elements | 1 |',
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
