import { renameSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { evaluationCommit, writeResults, type StageRow } from './stage.ts';
import { ensureTool } from './tool.ts';

export type Analysis = {
  run(): Promise<{ rows: StageRow[]; report: string }>;
};

const ROOT = resolve(import.meta.dirname, '..');

export const ANALYSES = ['bpmnspector', 'conditions', 'printed-source'];

async function main(argv: string[]): Promise<void> {
  const [name, ...rest] = argv;
  if (name === undefined || !ANALYSES.includes(name)) {
    console.error(
      `usage: npm run analysis -- <analysis> [--out <dir>]\nanalyses: ${ANALYSES.join(', ')}`,
    );
    process.exitCode = 2;
    return;
  }
  const outAt = rest.indexOf('--out');
  if (outAt >= 0 && rest[outAt + 1] === undefined)
    throw new Error('--out needs a directory');
  const out =
    outAt >= 0
      ? resolve(rest[outAt + 1]!)
      : join(ROOT, 'results', 'analyses', name);

  const evaluation = evaluationCommit();
  const tool = await ensureTool();
  const analysis: Analysis = await import(
    pathToFileURL(join(ROOT, 'src', 'analyses', `${name}.ts`)).href
  );
  const { rows, report } = await analysis.run();
  writeResults(out, rows);
  renameSync(join(out, 'results.jsonl'), join(out, 'rows.jsonl'));
  writeFileSync(
    join(out, 'report.md'),
    [
      `# Analysis ${name}`,
      '',
      `- Run: ${new Date().toISOString()}`,
      `- BPMNscript: ${tool.tag ?? 'untagged'} ${tool.sha}`,
      `- Evaluation repository: ${evaluation.commit}${evaluation.dirty ? ' (dirty)' : ''}`,
      '',
      report,
    ].join('\n'),
  );
  console.log(`${rows.length} rows written to ${out}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main(process.argv.slice(2));
}
