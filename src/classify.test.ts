import assert from 'node:assert/strict';
import { test } from 'node:test';
import { classify, type Category, type Measurement } from './classify.ts';

const compared = (
  level: 'same' | 'canonical' | 'restructured' | 'changed',
  normalizations: string[][],
): Measurement => ({ kind: 'compared', level, normalizations, warned: false });

const rows: [string, Measurement, Category, string[]][] = [
  [
    'a refused import',
    { kind: 'refused', construct: 'C', reason: 'r', message: 'm' },
    'OUT_OF_SCOPE',
    [],
  ],
  [
    'an invalid input',
    { kind: 'invalid-input', reason: 'r' },
    'INVALID_INPUT',
    [],
  ],
  [
    'a crash',
    { kind: 'tool-error', step: 'import', message: 'm' },
    'TOOL_ERROR',
    [],
  ],
  [
    'bookkeeping alone, even grouped',
    compared('canonical', [['synthesized-ids', 'element-order']]),
    'EQUIVALENT',
    [],
  ],
  [
    'a group of bookkeeping and an exception names only the exception',
    compared('canonical', [['synthesized-ids', 'pass-through-gateways']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['pass-through-gateways'],
  ],
  [
    'two exceptions are named in table order',
    compared('canonical', [
      ['default-history-time-to-live'],
      ['gateway-names'],
    ]),
    'EQUIVALENT_BY_EXCEPTION',
    ['gateway-names', 'default-history-time-to-live'],
  ],
  [
    'a restructured pair stays divergent even with exceptions',
    compared('restructured', [['gateway-names']]),
    'DIVERGENT',
    [],
  ],
];

test('each measurement lands in exactly one category', () => {
  assert.deepEqual(
    rows.map(([title, m]) => [title, classify(m)]),
    rows.map(([title, , category, exceptions]) => [
      title,
      { category, exceptions },
    ]),
  );
  assert.throws(
    () => classify(compared('canonical', [['made-up']])),
    /made-up/,
  );
});
