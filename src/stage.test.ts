import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NORMALIZATIONS } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { sharedTables, type Row } from './report.ts';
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
  ];
  assert.equal(
    sharedTables(rows),
    [
      '| Category | Count |',
      '| --- | ---: |',
      '| EQUIVALENT | 1 |',
      '| EQUIVALENT_BY_EXCEPTION | 2 |',
      '| DIVERGENT | 2 |',
      '| OUT_OF_SCOPE | 1 |',
      '| TOOL_ERROR | 0 |',
      '| INVALID_INPUT | 0 |',
      '| Total | 6 |',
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
      '| (viii) uncontrolled-flow, engine error at the inserted gateway | 1 |',
      '',
      '| Divergence | Count |',
      '| --- | ---: |',
      '| DIVERGENT, every difference has a warning | 1 |',
      '| DIVERGENT, some difference has no warning | 1 |',
      '',
    ].join('\n'),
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
