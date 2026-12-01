import assert from 'node:assert/strict';
import { test } from 'node:test';
import { levels, type CorpusRow } from './corpus-report.ts';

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
  row('corpus/4', 'DIVERGENT', 1, '1-10', 'S2'),
  row('corpus/5', 'EQUIVALENT_BY_EXCEPTION', 4, '1-10', 'S2', {
    exceptions: ['gateway-names'],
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
