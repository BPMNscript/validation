import assert from 'node:assert/strict';
import { test } from 'node:test';
import { classify, type Category, type Measurement } from './classify.ts';

const compared = (
  level: 'same' | 'canonical' | 'restructured' | 'changed',
  normalizations: string[][],
  rebuildDeploys?: boolean,
  engineReadDrops = 0,
): Measurement => ({
  kind: 'compared',
  level,
  normalizations,
  engineReadDrops,
  rebuildDeploys,
});

const rows: [string, Measurement, Category, string[]][] = [
  [
    'a refused import',
    { kind: 'refused', construct: 'C', reason: 'r', message: 'm' },
    'OUT_OF_SCOPE',
    [],
  ],
  [
    'an original that deploys but holds an element failing every run',
    { kind: 'always-fails', elementId: 'flow', shape: 'flow-condition-empty' },
    'ALWAYS_FAILS',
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
    'unreachable elements are an exception (xii)',
    compared('canonical', [['unreachable']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['unreachable'],
  ],
  [
    'a single-token inclusive join is an exception (xiii)',
    compared('canonical', [['single-token-inclusive-join']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['single-token-inclusive-join'],
  ],
  [
    'bookkeeping alone, even grouped',
    compared('canonical', [['synthesized-ids', 'element-order']]),
    'EQUIVALENT',
    [],
  ],
  [
    'a group that holds a bookkeeping name is covered by it, so its exception is redundant',
    compared('canonical', [['expression-parse-trees', 'unreachable']]),
    'EQUIVALENT',
    [],
  ],
  [
    'a group of exceptions alone needs one of them, and all are named',
    compared('canonical', [['pass-through-gateways', 'uncontrolled-flow']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['pass-through-gateways', 'uncontrolled-flow'],
  ],
  [
    'a mixed group beside an exception-only group names only the latter',
    compared('canonical', [
      ['synthesized-ids', 'pass-through-gateways'],
      ['implicit-end', 'nested-forks'],
    ]),
    'EQUIVALENT_BY_EXCEPTION',
    ['implicit-end', 'nested-forks'],
  ],
  [
    'two exceptions are named in table order',
    compared('canonical', [['implicit-end'], ['gateway-names']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['gateway-names', 'implicit-end'],
  ],
  [
    'expression spellings, an unconditioned last route and a dangling error reference are bookkeeping (v, viii, x)',
    compared('canonical', [
      ['expression-parse-trees'],
      ['unconditioned-last-route'],
      ['dangling-error-reference'],
    ]),
    'EQUIVALENT',
    [],
  ],
  [
    'bookkeeping v, viii and x next to an exception names only the exception',
    compared('canonical', [
      ['expression-parse-trees', 'unconditioned-last-route'],
      ['dangling-error-reference'],
      ['gateway-names'],
    ]),
    'EQUIVALENT_BY_EXCEPTION',
    ['gateway-names'],
  ],
  [
    'a name the export derives from the id is the named exception (xi)',
    compared('canonical', [['derived-name']]),
    'EQUIVALENT_BY_EXCEPTION',
    ['derived-name'],
  ],
  [
    'an equal pair whose import dropped what Operaton reads is divergent',
    compared('same', [], undefined, 2),
    'DIVERGENT',
    [],
  ],
  [
    'an exception pair whose import dropped what Operaton reads is divergent without exceptions',
    compared('canonical', [['gateway-names']], undefined, 1),
    'DIVERGENT',
    [],
  ],
  [
    'a dropping pair whose rebuild the engine refuses stays divergent',
    compared('same', [], false, 1),
    'DIVERGENT',
    [],
  ],
  [
    'a restructured pair stays divergent even with exceptions',
    compared('restructured', [['gateway-names']]),
    'DIVERGENT',
    [],
  ],
  [
    'an equivalent pair whose rebuild the engine refuses is a tool error',
    compared('same', [], false),
    'TOOL_ERROR',
    [],
  ],
  [
    'an exception pair whose rebuild the engine refuses is a tool error without exceptions',
    compared('canonical', [['gateway-names']], false),
    'TOOL_ERROR',
    [],
  ],
  [
    'an equivalent pair whose rebuild deploys stays equivalent',
    compared('same', [], true),
    'EQUIVALENT',
    [],
  ],
  [
    'an exception pair whose rebuild deploys keeps its exception',
    compared('canonical', [['gateway-names']], true),
    'EQUIVALENT_BY_EXCEPTION',
    ['gateway-names'],
  ],
  [
    'a divergent pair stays divergent when its rebuild is refused',
    compared('changed', [], false),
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
