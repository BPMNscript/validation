import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import test from 'node:test';
import { CATEGORIES } from './classify.ts';
import { ENGINE_IMAGE } from './engine.ts';
import { MIWG, fetchPinned } from './fetch.ts';

const ROOT = join(import.meta.dirname, '..');
const pinned = JSON.parse(readFileSync(join(ROOT, 'tool.json'), 'utf8'));
const [, DIGEST] = ENGINE_IMAGE.split('@');

type Result = {
  rows: Record<string, any>[];
  bytes: string;
  run: Record<string, any>;
};

/** Runs `node src/stage.ts <stage>` as the real entry point into a fresh directory. */
function stage(name: string, ...flags: string[]): Result {
  const out = mkdtempSync(join(tmpdir(), `stage-${name}-`));
  try {
    execFileSync(
      'node',
      [join(ROOT, 'src', 'stage.ts'), name, '--out', out, ...flags],
      { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] },
    );
    const bytes = readFileSync(join(out, 'results.jsonl'), 'utf8');
    const rows = bytes
      .trimEnd()
      .split('\n')
      .map((l) => JSON.parse(l));
    // Every row of every stage is in exactly one of the six categories.
    assert.deepEqual(
      rows.filter(
        (r) => !(CATEGORIES as readonly string[]).includes(r.category),
      ),
      [],
    );
    return {
      bytes,
      rows,
      run: JSON.parse(readFileSync(join(out, 'run.json'), 'utf8')),
    };
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}

const stems = (dir: string, ext: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith(ext))
    .map((f) => basename(f, ext))
    .sort();

const keys = (r: Result) => r.rows.map((row) => row.key).sort();

test('the MIWG stage writes one row per reference model of the pinned commit, each in one category, and a second run reproduces the results byte for byte', async () => {
  const dir = join(await fetchPinned(MIWG), 'Reference');
  const first = stage('miwg');

  assert.deepEqual(
    keys(first),
    stems(dir, '.bpmn').map((n) => `miwg/${n}`),
  );
  assert.deepEqual(
    first.rows.filter((r) => r.category === 'OUT_OF_SCOPE' && !r.construct),
    [],
  );
  assert.equal(first.run.stage, 'miwg');
  assert.deepEqual(first.run.tool, { sha: pinned.sha, tag: pinned.tag });
  assert.equal(first.run.engine.version, '2.1.0');
  assert.equal(first.run.engine.digest, DIGEST);
  assert.equal(first.run.inputs.commit, MIWG.commit);
  assert.equal(first.run.inputs.files, first.rows.length);
  assert.equal(
    first.run.evaluation.commit,
    execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim(),
  );

  assert.equal(stage('miwg').bytes, first.bytes);
});

test('the generated stage over a small seed range classifies every valid seed in all three orderings and reproduces its results', () => {
  const first = stage('generated', '--seeds', '1-20');
  const expected = ['document', 'reverse', 'shuffled'].flatMap((o) =>
    Array.from(
      { length: 20 },
      (_, i) => `${o}/${String(i + 1).padStart(5, '0')}`,
    ),
  );

  assert.deepEqual(keys(first), expected.sort());
  assert.deepEqual(
    // A seed the generator produced and the pipeline ran is never invalid input.
    first.rows.filter((r) => r.category === 'INVALID_INPUT' && 'cls' in r),
    [],
  );
  assert.equal(stage('generated', '--seeds', '1-20').bytes, first.bytes);
});
