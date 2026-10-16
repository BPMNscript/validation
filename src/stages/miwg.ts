import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import type { Category } from '../classify.ts';
import { deploy, type Engine } from '../engine.ts';
import { fetchPinned, MIWG } from '../fetch.ts';
import {
  refusalTable,
  sharedTables,
  tolerance,
  yesNo,
  type Row,
} from '../report.ts';
import { roundTripRow } from '../roundtrip.ts';

export const needsEngine = true;

/**
 * Conformance, fixed before any counted run: the model was imported without
 * refusal, the verdict is EQUIVALENT or EQUIVALENT_BY_EXCEPTION, and the
 * rebuild deploys. The original is not a gate, since most reference models
 * deploy no definition as published. Some mark their process executable and
 * some carry no flag; the importer reads a single non-executable process with
 * a warning, and refuses several processes none of which is executable.
 */
export function conformant(category: Category, rebuildDeploys?: boolean) {
  return (
    (category === 'EQUIVALENT' || category === 'EQUIVALENT_BY_EXCEPTION') &&
    rebuildDeploys === true
  );
}

export async function run(ctx: { engine?: Engine; args: string[] }) {
  const engine = ctx.engine!;
  const dir = join(await fetchPinned(MIWG), 'Reference');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.bpmn')).sort();
  if (files.length === 0) throw new Error(`no .bpmn files in ${dir}`);

  const rows: Row[] = [];
  for (const file of files) {
    const name = basename(file, '.bpmn');
    const xml = await readFile(join(dir, file), 'utf8');
    const original = await deploy(engine, xml, `miwg-${name}`);
    const r = await roundTripRow(engine, xml, `miwg-rebuilt-${name}`);
    rows.push({
      key: `miwg/${name}`,
      ...r,
      conformant: conformant(r.category, r.rebuildDeploys),
      originalDefinitions: original.definitions,
    });
  }
  return {
    inputs: {
      repo: MIWG.repo,
      commit: MIWG.commit,
      files: files.length,
    },
    rows,
  };
}

export function render(rows: Row[]): string {
  const sorted = [...rows].sort((a, b) => (a.key < b.key ? -1 : 1));
  const detail = (r: Row) =>
    String(r.construct ?? (r.step ? `step ${r.step}` : '-'));
  const lines = [
    sharedTables(rows),
    `Models: ${rows.length}`,
    `Conformant: ${rows.filter((r) => r.conformant).length}`,
    '',
    '| Model | Category | Exceptions | Conformant | Refused construct or failing step | Rebuild deploys |',
    '| --- | --- | --- | --- | --- | --- |',
    ...sorted.map(
      (r) =>
        `| ${r.key.replace(/^miwg\//, '')} | ${r.category} | ${r.exceptions.map(tolerance).join(', ') || '-'} | ${yesNo(r.conformant)} | ${detail(r)} | ${yesNo(r.rebuildDeploys)} |`,
    ),
    '',
  ];
  const refusals = refusalTable(sorted, (r) => r.key.replace(/^miwg\//, ''));
  if (refusals) lines.push(refusals);
  return lines.join('\n');
}
