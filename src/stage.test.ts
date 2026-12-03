import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ALWAYS_FAILING_SHAPES } from '../.tool/bpmnscript/packages/transform/out/index.js';
import { NORMALIZATIONS } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
import { sharedTables, type Row } from './report.ts';
import { DEFAULT_SEEDS, toRow, type FuzzRow } from './stages/generated.ts';
import { toleranceDrift } from './stage.ts';

test('the shared report tables count every category, state one pass rate by category alone and name each exception with its numeral', () => {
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
      exceptions: [
        'pass-through-gateways',
        'uncontrolled-flow',
        'derived-name',
      ],
      noMatchAtGateway: true,
    },
    { key: 'k', category: 'EQUIVALENT', exceptions: [] },
    { key: 'd', category: 'OUT_OF_SCOPE', exceptions: [] },
    { key: 'e', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 0 },
    { key: 'f', category: 'DIVERGENT', exceptions: [], unwarnedDifferences: 3 },
    { key: 'g', category: 'DIVERGENT', exceptions: [], warned: false },
    { key: 'h', category: 'DIVERGENT', exceptions: [], warned: true },
    { key: 'j', category: 'INVALID_INPUT', exceptions: [] },
    {
      key: 'l',
      category: 'ALWAYS_FAILS',
      exceptions: [],
      shape: 'task-date-unreadable',
      elementId: 'review',
    },
    {
      key: 'm',
      category: 'ALWAYS_FAILS',
      exceptions: [],
      shape: 'task-date-unreadable',
      elementId: 'other',
    },
    {
      key: 'n',
      category: 'EQUIVALENT_BY_EXCEPTION',
      exceptions: ['unreachable'],
    },
  ];
  assert.equal(
    sharedTables(rows),
    [
      '| Category | Count |',
      '| --- | ---: |',
      '| EQUIVALENT | 2 |',
      '| EQUIVALENT_BY_EXCEPTION | 3 |',
      '| DIVERGENT | 4 |',
      '| OUT_OF_SCOPE | 1 |',
      '| TOOL_ERROR | 0 |',
      '| INVALID_INPUT | 1 |',
      '| ALWAYS_FAILS | 2 |',
      '| Total | 13 |',
      '',
      '| Pass rate | Count |',
      '| --- | ---: |',
      '| pass: equivalent, nothing dropped that Operaton reads | 5 (50.0%) |',
      '',
      '| Exception | Count |',
      '| --- | ---: |',
      '| (ii) gateway-names | 1 |',
      '| (iii) pass-through-gateways | 2 |',
      '| (vi) implicit-end | 0 |',
      '| (vii) uncontrolled-flow | 1 |',
      '| (ix) nested-forks | 0 |',
      '| (xi) derived-name | 1 |',
      '| (xii) unreachable | 1 |',
      '| (xiii) single-token-inclusive-join | 0 |',
      '| (vii) uncontrolled-flow, engine error at the inserted gateway | 1 |',
      '',
      '| Divergence | Count |',
      '| --- | ---: |',
      '| DIVERGENT, every difference has a warning | 1 |',
      '| DIVERGENT, some difference has no warning | 2 |',
      '| DIVERGENT, warned, not matched to elements | 1 |',
      '',
      '| Always fails, by shape | Count | First row |',
      '| --- | ---: | --- |',
      ...ALWAYS_FAILING_SHAPES.map((shape) =>
        shape === 'task-date-unreadable'
          ? `| ${shape} | 2 | deploys, but review fails every time it runs (${shape}) |`
          : `| ${shape} | 0 | - |`,
      ),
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
  cls = 'clean',
): FuzzRow => ({
  seed: 1,
  valid: true,
  outcome: {
    cls,
    symptom: cls,
    comparison: cls === 'clean' ? 'same' : 'changed',
    printWarningCategories,
    importWarningCategories,
    engineReadDrops,
  },
});

const toRowCases: [string, FuzzRow, Record<string, unknown>][] = [
  [
    'no warning and no drop is equivalent',
    fuzzRow([], [], 0),
    { category: 'EQUIVALENT', warned: false, engineReadDrops: 0 },
  ],
  [
    'an import warning counts as warned',
    fuzzRow([], ['extensionAttribute'], 0),
    { category: 'EQUIVALENT', warned: true, engineReadDrops: 0 },
  ],
  [
    'a clean comparison whose import dropped what Operaton reads is divergent',
    fuzzRow(['rewritten'], ['extensionAttribute'], 3),
    { category: 'DIVERGENT', warned: true, engineReadDrops: 3 },
  ],
  [
    'an invalid program records neither',
    { seed: 2, valid: false },
    {
      category: 'INVALID_INPUT',
      warned: undefined,
      engineReadDrops: undefined,
    },
  ],
];

test('a generated row is divergent when its import dropped what Operaton reads, and records whether it warned', () => {
  assert.deepEqual(
    toRowCases.map(([title, r]) => {
      const row = toRow('document', r);
      return [
        title,
        {
          category: row.category,
          warned: row.warned,
          engineReadDrops: row.engineReadDrops,
        },
      ];
    }),
    toRowCases.map(([title, , expected]) => [title, expected]),
  );
});

test('a compared generated row without engine-read drops stops the stage', () => {
  assert.deepEqual(
    ['clean', 'silent-change'].map((cls) => {
      try {
        return toRow('document', fuzzRow([], [], undefined, cls));
      } catch (err) {
        return (err as Error).message;
      }
    }),
    [
      'clean seed 1 carries no engine-read drops',
      'silent-change seed 1 carries no engine-read drops',
    ],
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
