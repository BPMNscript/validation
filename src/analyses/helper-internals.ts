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
 * The helper and every sibling it imports through `./`, keyed by file name.
 * The copy lives outside the checkout, where no workspace package resolves, so
 * each `@bpmn-script/<name>` import points at that package's build in the
 * pinned checkout.
 */
async function helperSources(dir: string, entry: string) {
  const sources = new Map<string, string>();
  const pending = [entry];
  for (let name = pending.pop(); name !== undefined; name = pending.pop()) {
    if (sources.has(name)) continue;
    const source = (await readFile(join(dir, name), 'utf8')).replace(
      /(['"])@bpmn-script\/([\w-]+)\1/g,
      (_, quote: string, pkg: string) =>
        quote +
        pathToFileURL(join(TOOL_DIR, 'packages', pkg, 'out', 'index.js')).href +
        quote,
    );
    sources.set(name, source);
    for (const [, sibling] of source.matchAll(/from (?:'|")\.\/([^'"]+)/g))
      pending.push(sibling!);
  }
  return sources;
}

/**
 * The helper keeps `reduce` and `canonicalExpressions` private, and differences
 * are only readable on the reduced models. This loads the helper's own source
 * from a scratch copy with them exported, leaving the checkout untouched.
 */
export async function loadHelperInternals(): Promise<HelperInternals> {
  const sources = await helperSources(
    join(TOOL_DIR, 'tests', 'helpers'),
    'model-equivalence.ts',
  );
  const normalizer = (sources.get('normalize-ir.ts') ?? '')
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
  const source = sources
    .get('model-equivalence.ts')!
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
    sources.set('model-equivalence.ts', source);
    sources.set('normalize-ir.ts', normalizer);
    for (const [name, text] of sources) await writeFile(join(dir, name), text);
    const file = join(dir, 'model-equivalence.ts');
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
