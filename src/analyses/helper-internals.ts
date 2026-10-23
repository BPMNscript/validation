import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { BpmnProcess } from '../../.tool/bpmnscript/packages/transform/out/index.js';
import { TOOL_DIR } from '../tool.ts';

export type HelperInternals = {
  reduce(ir: BpmnProcess): BpmnProcess;
  canonicalExpressions<T>(value: T): T;
  /** Keys by original gateway id; a gateway inlined as a pass-through has none. */
  gatewayKeys(ir: BpmnProcess): Map<string, string>;
};

/**
 * The helper keeps `reduce` and `canonicalExpressions` private, and differences
 * are only readable on the reduced models. This loads the helper's own source
 * from a scratch copy with them exported, leaving the checkout untouched.
 */
export async function loadHelperInternals(): Promise<HelperInternals> {
  const tests = join(TOOL_DIR, 'tests', 'helpers');
  const transform = pathToFileURL(
    join(TOOL_DIR, 'packages', 'transform', 'out', 'index.js'),
  ).href;
  const language = pathToFileURL(
    join(TOOL_DIR, 'packages', 'language', 'out', 'index.js'),
  ).href;
  const normalizer = (await readFile(join(tests, 'normalize-ir.ts'), 'utf8'))
    .replaceAll("'@bpmn-script/transform'", `'${transform}'`)
    .replaceAll("'@bpmn-script/language'", `'${language}'`)
    .replace(
      '\nfunction normalizeContainer<',
      '\nexport const GATEWAY_KEYS = new Map<string, string>();\nfunction normalizeContainer<',
    )
    .replace(
      '  const handlerIdMap = keyed(',
      '  for (const [id, key] of gatewayIdMap) GATEWAY_KEYS.set(id, key);\n  const handlerIdMap = keyed(',
    );
  if (
    !normalizer.includes('GATEWAY_KEYS.set(') ||
    !normalizer.includes('export const GATEWAY_KEYS')
  )
    throw new Error(
      'the pinned normalizer no longer keys gateways as expected',
    );
  const source = (await readFile(join(tests, 'model-equivalence.ts'), 'utf8'))
    .replaceAll("'@bpmn-script/transform'", `'${transform}'`)
    .replace('\nfunction reduce(', '\nexport function reduce(')
    .replace(
      '\nfunction canonicalExpressions<',
      '\nexport function canonicalExpressions<',
    );
  if (
    !source.includes('export function reduce(') ||
    !source.includes('export function canonicalExpressions<')
  )
    throw new Error(
      'the pinned comparison helper no longer has reduce and canonicalExpressions',
    );
  const dir = await mkdtemp(join(tmpdir(), 'helper-'));
  try {
    const file = join(dir, 'model-equivalence.ts');
    await writeFile(file, source);
    await writeFile(join(dir, 'normalize-ir.ts'), normalizer);
    const { reduce, canonicalExpressions } = await import(
      pathToFileURL(file).href
    );
    const { GATEWAY_KEYS } = await import(
      pathToFileURL(join(dir, 'normalize-ir.ts')).href
    );
    return {
      reduce,
      canonicalExpressions,
      gatewayKeys(ir) {
        GATEWAY_KEYS.clear();
        reduce(ir);
        return new Map(GATEWAY_KEYS);
      },
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
