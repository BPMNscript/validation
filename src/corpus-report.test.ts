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
  row('corpus/1', 'EQUIVALENT', 3, '1-10', 'S1', { engineReadDrops: 0 }),
  row('corpus/2', 'EQUIVALENT', 1, '1-10', 'S1', { engineReadDrops: 2 }),
  // Refused, so no structural key.
  row('corpus/3', 'OUT_OF_SCOPE', 2, '11-25', null, { reason: 'R: x' }),
  // One structure, two outcomes: split, each member counts.
  row('corpus/4', 'DIVERGENT', 1, '1-10', 'S2'),
  row('corpus/5', 'EQUIVALENT_BY_EXCEPTION', 4, '1-10', 'S2', {
    exceptions: ['gateway-names'],
    engineReadDrops: 0,
  }),
  row('corpus/6', 'INVALID_INPUT', 5, '1-10', null),
  row('corpus/7', 'TOOL_ERROR', 1, '51+', 'S3', { step: 'build' }),
];

test('the three levels count copies, contents and structural groups, split groups count every member, and invalid inputs stay outside every denominator', () => {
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
      'expression-parse-trees': zero,
      'default-history-time-to-live': zero,
      'implicit-end': zero,
      'uncontrolled-flow': zero,
      'unconditioned-last-route': zero,
      'nested-forks': zero,
      'dangling-error-reference': zero,
    },
    noMatchAtGateway: zero,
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

test('the report states the pass rate and the strict pass rate over copies and contents, with no equivalent-rows deploy table', () => {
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
  const at = lines.indexOf('| Pass rate | Raw | SHA-1 |');
  assert.deepEqual(lines.slice(at, at + 5), [
    '| Pass rate | Raw | SHA-1 |',
    '| --- | ---: | ---: |',
    '| pass: equivalent | 8 (66.7%) | 3 (50.0%) |',
    '| strict pass: nothing dropped that Operaton reads | 7 (58.3%) | 2 (33.3%) |',
    '',
  ]);
  assert.equal(report.includes('Rebuild deploys'), false);
});
