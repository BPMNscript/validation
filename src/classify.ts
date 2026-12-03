import type { ModelComparison } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';

export const CATEGORIES = [
  'EQUIVALENT',
  'EQUIVALENT_BY_EXCEPTION',
  'DIVERGENT',
  'OUT_OF_SCOPE',
  'TOOL_ERROR',
  'INVALID_INPUT',
  'ALWAYS_FAILS',
] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * The categories outside every rate, both filters applied before the round
 * trip: an original Operaton refuses, and one it deploys that contains an
 * element Operaton fails on whenever a run reaches it. Neither says anything
 * about the rebuild, so neither is in a denominator.
 */
export const OUTSIDE_RATE = [
  'INVALID_INPUT',
  'ALWAYS_FAILS',
] as const satisfies readonly Category[];

export type RatedCategory = Exclude<Category, (typeof OUTSIDE_RATE)[number]>;

export const inRate = (c: Category): c is RatedCategory =>
  !(OUTSIDE_RATE as readonly Category[]).includes(c);

/** The message of a row whose importer found an element that always fails. */
export const alwaysFailsText = (elementId: string, shape: string): string =>
  `${elementId} fails whenever a run reaches it (${shape})`;

type Numeral =
  | 'i'
  | 'ii'
  | 'iii'
  | 'iv'
  | 'v'
  | 'vi'
  | 'vii'
  | 'viii'
  | 'ix'
  | 'x'
  | 'xi'
  | 'xii'
  | 'xiii';

/**
 * Normalization name -> tolerance numeral, in the order of the pinned helper's
 * `NORMALIZATIONS`. Only a real exception (`exception: true`) makes a pair
 * EQUIVALENT_BY_EXCEPTION. The bookkeeping normalizations (id synthesis, element
 * order, expression spelling, an unconditioned last route, a dangling error
 * reference) equate spellings Operaton executes identically.
 */
export const TOLERANCES: Record<
  string,
  { numeral: Numeral; exception: boolean }
> = {
  'synthesized-ids': { numeral: 'i', exception: false },
  'gateway-names': { numeral: 'ii', exception: true },
  'pass-through-gateways': { numeral: 'iii', exception: true },
  'element-order': { numeral: 'iv', exception: false },
  'expression-parse-trees': { numeral: 'v', exception: false },
  'implicit-end': { numeral: 'vi', exception: true },
  'uncontrolled-flow': { numeral: 'vii', exception: true },
  'unconditioned-last-route': { numeral: 'viii', exception: false },
  'nested-forks': { numeral: 'ix', exception: true },
  'dangling-error-reference': { numeral: 'x', exception: false },
  'derived-name': { numeral: 'xi', exception: true },
  unreachable: { numeral: 'xii', exception: true },
  'single-token-inclusive-join': { numeral: 'xiii', exception: true },
};

export type Measurement =
  | { kind: 'invalid-input'; reason: string }
  | { kind: 'always-fails'; elementId: string; shape: string }
  | { kind: 'refused'; construct: string; reason: string; message: string }
  | { kind: 'tool-error'; step: string; message: string }
  | {
      kind: 'compared';
      level: ModelComparison;
      normalizations: string[][];
      /** Import warnings of the original that report a drop of content Operaton reads. */
      engineReadDrops: number;
      /** Whether the engine accepted the rebuild; `undefined` when no engine ran. */
      rebuildDeploys?: boolean;
    };

/**
 * The exception names a comparison needs. A group lists names of which any one
 * suffices, and bookkeeping always applies, so a group holding a bookkeeping
 * name is covered without its exceptions; only groups made of exceptions alone
 * count.
 */
export function exceptionsNeeded(normalizations: string[][]): string[] {
  const needed = new Set<string>();
  for (const group of normalizations) {
    for (const name of group) {
      if (!(name in TOLERANCES))
        throw new Error(`Unknown normalization: ${name}`);
    }
    if (group.every((name) => TOLERANCES[name].exception))
      group.forEach((name) => needed.add(name));
  }
  return [...needed];
}

/**
 * The category of one measurement. A compared pair is DIVERGENT when the
 * comparison found it changed or restructured, and also when it compares
 * equivalent but its import dropped something Operaton reads, since the
 * rebuild then runs differently. Only an otherwise equivalent pair whose
 * rebuild the engine refuses is a TOOL_ERROR.
 */
export function classify(m: Measurement): {
  category: Category;
  exceptions: string[];
} {
  switch (m.kind) {
    case 'invalid-input':
      return { category: 'INVALID_INPUT', exceptions: [] };
    case 'always-fails':
      return { category: 'ALWAYS_FAILS', exceptions: [] };
    case 'refused':
      return { category: 'OUT_OF_SCOPE', exceptions: [] };
    case 'tool-error':
      return { category: 'TOOL_ERROR', exceptions: [] };
    case 'compared': {
      const used = new Set(exceptionsNeeded(m.normalizations));
      if (
        m.level === 'restructured' ||
        m.level === 'changed' ||
        m.engineReadDrops > 0
      ) {
        return { category: 'DIVERGENT', exceptions: [] };
      }
      if (m.rebuildDeploys === false) {
        return { category: 'TOOL_ERROR', exceptions: [] };
      }
      const exceptions = Object.keys(TOLERANCES).filter((n) => used.has(n));
      return exceptions.length === 0
        ? { category: 'EQUIVALENT', exceptions }
        : { category: 'EQUIVALENT_BY_EXCEPTION', exceptions };
    }
  }
}
