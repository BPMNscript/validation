import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { NORMALIZATIONS } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { sharedTables, type Row } from './report.ts';
import { DEFAULT_SEEDS, toRow, type FuzzRow } from './stages/generated.ts';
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
    { key: 'j', category: 'INVALID_INPUT', exceptions: [] },
  ];
  assert.equal(
    sharedTables(rows),
    [
      '| Category | Count |',
      '| --- | ---: |',
      '| EQUIVALENT | 2 |',
      '| EQUIVALENT_BY_EXCEPTION | 2 |',
      '| DIVERGENT | 4 |',
      '| OUT_OF_SCOPE | 1 |',
      '| TOOL_ERROR | 0 |',
      '| INVALID_INPUT | 1 |',
      '| Total | 10 |',
      '',
      '| Pass rate | Count |',
      '| --- | ---: |',
      '| pass: equivalent | 4 (44.4%) |',
      '| strict pass: nothing dropped that Operaton reads | 2 (22.2%) |',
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

test('a divergent row that records neither per-element data nor whether it was warned stops the report', () => {
  assert.throws(
    () => sharedTables([{ key: 'i', category: 'DIVERGENT', exceptions: [] }]),
    /DIVERGENT row i records neither unwarnedDifferences nor warned/,
  );
});

const fuzzRow = (
  printWarningCategories: string[],
  importWarningCategories: string[],
  engineReadDrops?: number,
): FuzzRow => ({
  seed: 1,
  valid: true,
  outcome: {
    cls: 'clean',
    symptom: 'clean',
    comparison: 'same',
    printWarningCategories,
    importWarningCategories,
    engineReadDrops,
  },
});

const toRowCases: [string, FuzzRow, Record<string, unknown>][] = [
  [
    'no warning and no drop',
    fuzzRow([], [], 0),
    { warned: false, engineReadDrops: 0 },
  ],
  [
    'a print warning counts as warned',
    fuzzRow(['rewritten'], [], 3),
    { warned: true, engineReadDrops: 3 },
  ],
  [
    'an import warning counts as warned',
    fuzzRow([], ['extensionAttribute']),
    { warned: true, engineReadDrops: undefined },
  ],
  [
    'an invalid program records neither',
    { seed: 2, valid: false },
    { warned: undefined, engineReadDrops: undefined },
  ],
];

test('a generated row records whether its print or import warned and the engine-read drops of a successful first import', () => {
  assert.deepEqual(
    toRowCases.map(([title, r]) => {
      const row = toRow('document', r);
      return [
        title,
        { warned: row.warned, engineReadDrops: row.engineReadDrops },
      ];
    }),
    toRowCases.map(([title, , expected]) => [title, expected]),
  );
});

test('the README states the seed range the generated stage runs by default', () => {
  const [first, last] = DEFAULT_SEEDS.split('-');
  assert.match(
    readFileSync(new URL('../README.md', import.meta.url), 'utf8'),
    new RegExp(`seeds ${first} to ${last}\\b`),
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
