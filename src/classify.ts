import type { ModelComparison } from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';

export const CATEGORIES = [
  'EQUIVALENT',
  'EQUIVALENT_BY_EXCEPTION',
  'DIVERGENT',
  'OUT_OF_SCOPE',
  'TOOL_ERROR',
  'INVALID_INPUT',
] as const;

export type Category = (typeof CATEGORIES)[number];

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
  | 'xii';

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
  'default-history-time-to-live': { numeral: 'vi', exception: true },
  'implicit-end': { numeral: 'vii', exception: true },
  'uncontrolled-flow': { numeral: 'viii', exception: true },
  'unconditioned-last-route': { numeral: 'ix', exception: false },
  'nested-forks': { numeral: 'x', exception: true },
  'dangling-error-reference': { numeral: 'xi', exception: false },
  'derived-name': { numeral: 'xii', exception: true },
};

export type Measurement =
  | { kind: 'invalid-input'; reason: string }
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
    case 'refused':
      return { category: 'OUT_OF_SCOPE', exceptions: [] };
    case 'tool-error':
      return { category: 'TOOL_ERROR', exceptions: [] };
    case 'compared': {
      const used = new Set<string>();
      for (const name of m.normalizations.flat()) {
        if (!(name in TOLERANCES))
          throw new Error(`Unknown normalization: ${name}`);
        if (TOLERANCES[name].exception) used.add(name);
      }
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
