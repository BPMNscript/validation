import assert from 'node:assert/strict';
import { test } from 'node:test';
import { levels, render, type CorpusRow } from './corpus-report.ts';

const row = (
  key: string,
  category: CorpusRow['category'],
  copies: number,
  band: string,
  structure: string | null,
  rest: Record<string, unknown> = {},
): CorpusRow => ({
  key,
  category,
  exceptions: [],
  copies,
  repos: 1,
  size: 1,
  band,
  deploysAsWritten: category !== 'INVALID_INPUT',
  structure,
  ...rest,
});

const ROWS: CorpusRow[] = [
  // Two structural duplicates with the same outcome: one structural model.
  row('corpus/1', 'EQUIVALENT', 3, '1-10', 'S1'),
  row('corpus/2', 'EQUIVALENT', 1, '1-10', 'S1'),
  // Refused, so no structural key.
  row('corpus/3', 'OUT_OF_SCOPE', 2, '11-25', null, { reason: 'R: x' }),
  // One structure, two outcomes: split, each member counts.
  row('corpus/4', 'DIVERGENT', 1, '1-10', 'S2', { unwarnedDifferences: 1 }),
  row('corpus/5', 'EQUIVALENT_BY_EXCEPTION', 4, '1-10', 'S2', {
    exceptions: ['gateway-names'],
  }),
  row('corpus/6', 'INVALID_INPUT', 5, '1-10', null),
  row('corpus/7', 'TOOL_ERROR', 1, '51+', 'S3', { step: 'build' }),
  // Deploys, but the importer filters it out for a failing element: outside every rate, no structural key.
  row('corpus/8', 'ALWAYS_FAILS', 6, '1-10', null, {
    shape: 'flow-condition-empty',
    message: 'flow_1 fails whenever a run reaches it (flow-condition-empty)',
  }),
  row('corpus/9', 'ALWAYS_FAILS', 2, '11-25', null, {
    shape: 'flow-condition-empty',
    message: 'flow_2 fails whenever a run reaches it (flow-condition-empty)',
  }),
];

test('the three levels count copies, contents and structural groups, split groups count every member, and invalid inputs and originals that always fail stay outside every denominator', () => {
  const zero = { raw: 0, sha1: 0, structural: 0 };
  const none = {
    EQUIVALENT: zero,
    EQUIVALENT_BY_EXCEPTION: zero,
    DIVERGENT: zero,
    OUT_OF_SCOPE: zero,
    TOOL_ERROR: zero,
  };
  assert.deepEqual(levels(ROWS), {
    population: { raw: 12, sha1: 6, structural: 5 },
    invalid: { raw: 5, sha1: 1 },
    alwaysFails: { raw: 8, sha1: 2 },
    categories: {
      EQUIVALENT: { raw: 4, sha1: 2, structural: 1 },
      EQUIVALENT_BY_EXCEPTION: { raw: 4, sha1: 1, structural: 1 },
      DIVERGENT: { raw: 1, sha1: 1, structural: 1 },
      OUT_OF_SCOPE: { raw: 2, sha1: 1, structural: 1 },
      TOOL_ERROR: { raw: 1, sha1: 1, structural: 1 },
    },
    exceptions: {
      'gateway-names': { raw: 4, sha1: 1, structural: 1 },
      'pass-through-gateways': zero,
      'implicit-end': zero,
      'uncontrolled-flow': zero,
      'nested-forks': zero,
      'derived-name': zero,
      unreachable: zero,
      'single-token-inclusive-join': zero,
    },
    passes: { raw: 8, sha1: 3, structural: 2 },
    bands: {
      '1-10': {
        ...none,
        EQUIVALENT: { raw: 4, sha1: 2, structural: 1 },
        EQUIVALENT_BY_EXCEPTION: { raw: 4, sha1: 1, structural: 1 },
        DIVERGENT: { raw: 1, sha1: 1, structural: 1 },
      },
      '11-25': { ...none, OUT_OF_SCOPE: { raw: 2, sha1: 1, structural: 1 } },
      '26-50': none,
      '51+': { ...none, TOOL_ERROR: { raw: 1, sha1: 1, structural: 1 } },
    },
    withoutStructure: 1,
    merged: 1,
    split: 1,
  });
});

test('the report states the one pass rate over copies, contents and structural groups', () => {
  const report = render(ROWS, {
    frame: {
      source: { path: 'frame.csv' },
      sha256: 'frame-digest',
      rows: 17,
      artifacts: 7,
      repositories: 1,
    },
    acquisition: { started: 'a', finished: 'b', limit: null },
    decay: {
      repositories: { total: 1, resolved: 1, branchMissing: 0, unavailable: 0 },
      artifacts: {
        total: 7,
        intact: 7,
        changed: 0,
        missing: 0,
        unavailable: 0,
      },
      placeholder: { contents: 0, rows: 0 },
    },
    screening: { prefiltered: 0 },
  });
  const lines = report.split('\n');
  const at = lines.indexOf('| Pass rate | Raw | SHA-1 | Structural |');
  assert.deepEqual(lines.slice(at, at + 4), [
    '| Pass rate | Raw | SHA-1 | Structural |',
    '| --- | ---: | ---: | ---: |',
    '| pass: equivalent, nothing dropped that Operaton reads | 8 (66.7%) | 3 (50.0%) | 2 (40.0%) |',
    '',
  ]);
});

test('the report counts the originals that always fail beside the undeployed ones and lists them per shape', () => {
  const report = render(ROWS, {
    frame: {
      source: { path: 'frame.csv' },
      sha256: 'frame-digest',
      rows: 25,
      artifacts: 9,
      repositories: 1,
    },
    acquisition: { started: 'a', finished: 'b', limit: null },
    decay: {
      repositories: { total: 1, resolved: 1, branchMissing: 0, unavailable: 0 },
      artifacts: {
        total: 9,
        intact: 9,
        changed: 0,
        missing: 0,
        unavailable: 0,
      },
      placeholder: { contents: 0, rows: 0 },
    },
    screening: { prefiltered: 0 },
  });
  const lines = report.split('\n');
  assert.deepEqual(
    lines.filter(
      (l) =>
        l.startsWith('| Not deployed') ||
        l.startsWith('| Contains an element') ||
        l.startsWith('| Deployed, sent through') ||
        l.startsWith('| flow-condition-'),
    ),
    [
      '| Not deployed (INVALID_INPUT) | 1 |',
      '| Contains an element Operaton fails on whenever a run reaches it (ALWAYS_FAILS) | 2 |',
      '| Deployed, sent through the round trip (population) | 6 |',
      '| flow-condition-without-opener | 0 | 0 | - |',
      '| flow-condition-text-around-template | 0 | 0 | - |',
      '| flow-condition-empty | 8 | 2 | flow_1 fails whenever a run reaches it (flow-condition-empty) |',
    ],
  );
});
