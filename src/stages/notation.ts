import { mkdtemp, rm } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { StageRow } from '../stage.ts';
import { TOOL_DIR } from '../tool.ts';
import { compile, local } from './purposive.ts';

export const needsEngine = false;

export type NotationRow = StageRow & { source: number; xml: number };

const nonWhitespace = (s: string): number => s.replace(/\s/g, '').length;

/**
 * Non-whitespace characters of a program, comments included, and of its
 * compiled XML without the diagram and the collaboration that frames its
 * pools, which the program has no counterpart for.
 */
export function measure(
  source: string,
  xml: string,
): { source: number; xml: number } {
  return {
    source: nonWhitespace(source),
    xml: nonWhitespace(
      xml
        .replace(
          /<([\w.-]+:)?BPMNDiagram[\s>][\s\S]*?<\/([\w.-]+:)?BPMNDiagram>/g,
          '',
        )
        .replace(
          /<([\w.-]+:)?collaboration[\s>][\s\S]*?<\/([\w.-]+:)?collaboration>/g,
          '',
        ),
    ),
  };
}

const ratio = (r: NotationRow): number => r.xml / r.source;

/** Ratios are XML over source; the median of an even count is the mean of the middle two. */
export function summary(rows: readonly NotationRow[]) {
  const sorted = [...rows].sort((a, b) => ratio(a) - ratio(b));
  const mid = sorted.length >> 1;
  const median =
    sorted.length % 2 === 1
      ? ratio(sorted[mid]!)
      : (ratio(sorted[mid - 1]!) + ratio(sorted[mid]!)) / 2;
  return {
    programs: rows.length,
    concise: rows.filter((r) => r.source < r.xml).length,
    median,
    min: sorted[0]!,
    max: sorted.at(-1)!,
    source: rows.reduce((n, r) => n + r.source, 0),
    xml: rows.reduce((n, r) => n + r.xml, 0),
  };
}

export async function run() {
  const sources = await local(
    'example',
    join(TOOL_DIR, 'examples', 'spring-boot', 'processes'),
    '.bpmnscript',
  );
  const rows: NotationRow[] = [];
  for (const { key, file } of sources) {
    const workDir = await mkdtemp(join(tmpdir(), 'notation-'));
    try {
      const compiled = await compile(file, workDir);
      if ('error' in compiled)
        throw new Error(`${key} does not compile: ${compiled.error}`);
      rows.push({
        key,
        ...measure(readFileSync(file, 'utf8'), compiled.xml),
      });
    } finally {
      await rm(workDir, { recursive: true, force: true });
    }
  }
  return { inputs: {}, rows };
}

const fixed = (n: number) => n.toFixed(2);

export function render(all: StageRow[]): string {
  const rows = all as NotationRow[];
  const s = summary(rows);
  return [
    'Non-whitespace characters of each example program, comments included, and of its compiled XML without the `BPMNDiagram` and `collaboration` elements.',
    '',
    '| Measure | Value |',
    '| --- | ---: |',
    `| Programs | ${s.programs} |`,
    `| Shorter than their XML | ${s.concise} |`,
    `| Median ratio XML / source | ${fixed(s.median)} |`,
    `| Smallest ratio | ${fixed(ratio(s.min))} (${s.min.key}) |`,
    `| Largest ratio | ${fixed(ratio(s.max))} (${s.max.key}) |`,
    `| Source characters, all programs | ${s.source} |`,
    `| XML characters, all programs | ${s.xml} |`,
    '',
    '| Program | Source | XML | Ratio |',
    '| --- | ---: | ---: | ---: |',
    ...[...rows]
      .sort((a, b) => ratio(a) - ratio(b))
      .map((r) => `| ${r.key} | ${r.source} | ${r.xml} | ${fixed(ratio(r))} |`),
    '',
  ].join('\n');
}
