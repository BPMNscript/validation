import { createHash } from 'node:crypto';
import type { BpmnDocument } from '../.tool/bpmnscript/packages/transform/out/index.js';
import {
  normalizeIr,
  stable,
} from '../.tool/bpmnscript/tests/helpers/model-equivalence.ts';
// @ts-expect-error bpmn-moddle ships no declarations resolvable from this package
import { BpmnModdle } from '../.tool/bpmnscript/node_modules/bpmn-moddle/dist/index.js';

/**
 * The namespaces Operaton 2.1.0 reads: its own and the Camunda alias. Activiti
 * and other vendor namespaces are outside the corpus by design.
 */
export const NAMESPACES = [
  'http://camunda.org/schema/1.0/bpmn',
  'http://operaton.org/schema/1.0/bpmn',
] as const;

/** Each document gets the first reason that applies, in this order. */
export type ScreenReason =
  | 'empty'
  | 'no-candidate'
  | 'unparseable'
  | 'no-executable-process'
  | 'no-extension-usage'
  | 'prefiltered';

/** Size bands in flow nodes, fixed before any data is seen. */
export const BANDS = ['1-10', '11-25', '26-50', '51+'] as const;

export function sizeBand(size: number): string {
  if (size <= 10) return BANDS[0];
  if (size <= 25) return BANDS[1];
  if (size <= 50) return BANDS[2];
  return BANDS[3];
}

type Node = { $type?: string; $attrs?: Record<string, string> } & Record<
  string,
  unknown
>;

const isNode = (v: unknown): v is Node => typeof v === 'object' && v !== null;

/**
 * Whether any attribute or element in the tree belongs to one of
 * {@link NAMESPACES}. A namespace declaration alone does not count. Moddle
 * keeps unknown attributes as `prefix:local` keys and unknown elements as
 * `$type: 'prefix:local'` with the declaring `xmlns:prefix` on the element or an
 * ancestor, so prefixes are resolved through the scope of declarations.
 */
function usesExtension(node: Node, scope: Record<string, string>): boolean {
  const declared = { ...scope };
  const own = Object.entries({ ...node.$attrs, ...node });
  for (const [k, v] of own) {
    if (k.startsWith('xmlns:') && typeof v === 'string')
      declared[k.slice(6)] = v;
  }
  const inNamespace = (qname: string): boolean => {
    const i = qname.indexOf(':');
    const uri = i > 0 ? declared[qname.slice(0, i)] : undefined;
    return NAMESPACES.some((ns) => ns === uri);
  };
  if (node.$type !== undefined && inNamespace(node.$type)) return true;
  for (const [k, v] of own) {
    if (k.startsWith('xmlns:') || k.startsWith('$')) continue;
    if (inNamespace(k)) return true;
    for (const child of Array.isArray(v) ? v : [v]) {
      if (isNode(child) && usesExtension(child, declared)) return true;
    }
  }
  return false;
}

/** Flow nodes of every process, recursing into sub-processes. */
function flowNodes(elements: Node[] | undefined): number {
  let n = 0;
  for (const el of elements ?? []) {
    const type = el.$type ?? '';
    // Sequence flows and data objects are flow elements but not flow nodes.
    if (
      /(SequenceFlow|DataObject|DataObjectReference|DataStoreReference)$/.test(
        type,
      )
    )
      continue;
    n += 1 + flowNodes(el.flowElements as Node[] | undefined);
  }
  return n;
}

/**
 * The prefilter: a process with `isExecutable="true"` and an attribute or
 * element of the Camunda or Operaton namespace. A cheap text check skips
 * parsing for documents that cannot qualify. `size` is the flow-node count of
 * the original XML over all processes and is set only for `prefiltered`.
 */
export async function screen(
  xml: string,
): Promise<{ reason: ScreenReason; size?: number }> {
  if (xml.trim() === '') return { reason: 'empty' };
  if (
    !xml.includes('isExecutable') ||
    !NAMESPACES.some((ns) => xml.includes(ns))
  )
    return { reason: 'no-candidate' };
  let definitions: Node;
  try {
    definitions = (await new BpmnModdle().fromXML(xml)).rootElement;
  } catch {
    return { reason: 'unparseable' };
  }
  const processes = (
    (definitions.rootElements as Node[] | undefined) ?? []
  ).filter((r) => r.$type === 'bpmn:Process');
  if (!processes.some((p) => p.isExecutable === true))
    return { reason: 'no-executable-process' };
  if (!usesExtension(definitions, {})) return { reason: 'no-extension-usage' };
  const size = processes.reduce(
    (sum, p) => sum + flowNodes(p.flowElements as Node[] | undefined),
    0,
  );
  return { reason: 'prefiltered', size };
}

/**
 * Two documents are structural duplicates exactly when the equivalence helper
 * calls their imported models `same`: layout, formatting, prefixes and element
 * order collapse; ids, names and every imported attribute still count. The
 * normalization is the helper's, not re-implemented here. Processes are
 * sorted by id because the helper pairs them by id, so their order in the
 * file does not count either.
 */
export function structuralKey(document: BpmnDocument): string {
  const processes = [...document].sort((x, y) => (x.id < y.id ? -1 : 1));
  return createHash('sha1')
    .update(stable(processes.map((p) => normalizeIr(p))))
    .digest('hex');
}
