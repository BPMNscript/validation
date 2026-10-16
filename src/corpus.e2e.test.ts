import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { after, before, test } from 'node:test';
import { ensureFrame, readFrame } from './frame.ts';
import { screen } from './screen.ts';

const ROOT = join(import.meta.dirname, '..');
const CACHE = join(ROOT, '.cache', 'corpus');
const BLOBS = join(CACHE, 'blobs');
const LIMIT = 400;
const dir = mkdtempSync(join(tmpdir(), 'corpus-e2e-'));
const manifest = join(dir, 'manifest');
const blob = (sha: string) => join(BLOBS, sha.slice(0, 2), sha);

const acquire = () =>
  execFileSync(
    'node',
    [
      join(ROOT, 'src', 'acquire.ts'),
      '--limit',
      String(LIMIT),
      '--manifest',
      manifest,
    ],
    { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] },
  );

/** Runs `node src/stage.ts corpus` as the real entry point into a fresh directory. */
function stage() {
  const out = mkdtempSync(join(dir, 'out-'));
  const r = spawnSync(
    'node',
    [
      join(ROOT, 'src', 'stage.ts'),
      'corpus',
      '--manifest',
      manifest,
      '--out',
      out,
    ],
    { cwd: ROOT, encoding: 'utf8' },
  );
  const results = join(out, 'results.jsonl');
  return {
    status: r.status,
    stderr: r.stderr,
    bytes: existsSync(results) ? readFileSync(results, 'utf8') : undefined,
    run: existsSync(join(out, 'run.json'))
      ? JSON.parse(readFileSync(join(out, 'run.json'), 'utf8'))
      : undefined,
  };
}

let intact: string[] = [];

before(() => {
  acquire();
  intact = readFileSync(join(manifest, 'artifacts.tsv'), 'utf8')
    .split('\n')
    .slice(1)
    .filter((l) => l.split('\t')[1] === 'intact')
    .map((l) => l.split('\t')[0]!);
  assert.notEqual(intact.length, 0, 'the acquisition found no intact content');
});

after(() => {
  rmSync(dir, { recursive: true, force: true });
  rmSync(join(CACHE, basename(manifest)), { recursive: true, force: true });
});

test('a small acquisition yields one row per prefiltered content with its frame copies, decay and funnel that add up, and a byte-identical re-run', async () => {
  const first = stage();
  assert.equal(first.status, 0, first.stderr);
  const rows = first
    .bytes!.trimEnd()
    .split('\n')
    .map((l) => JSON.parse(l));

  const frame = await readFrame(await ensureFrame());
  const expected: Record<string, number> = {};
  for (const sha of intact) {
    const { reason } = await screen(readFileSync(blob(sha), 'utf8'));
    if (reason === 'prefiltered')
      expected[`corpus/${sha}`] = frame.artifacts.get(sha)!.length;
  }
  assert.deepEqual(
    Object.fromEntries(rows.map((r) => [r.key, r.copies])),
    Object.fromEntries(Object.entries(expected).sort()),
  );
  assert.deepEqual(
    rows.filter((r) => r.category === 'OUT_OF_SCOPE' && !r.construct),
    [],
  );

  const { inputs } = first.run;
  const { total, ...statuses } = inputs.decay.artifacts;
  const placeholders = inputs.decay.placeholder.contents;
  assert.equal(total + placeholders, LIMIT);
  assert.equal(
    Object.values(statuses as Record<string, number>).reduce((a, b) => a + b),
    total,
  );
  assert.equal(statuses.intact, intact.length);
  assert.equal(
    Object.values(inputs.screening as Record<string, number>).reduce(
      (a, b) => a + b,
    ),
    intact.length,
  );

  assert.equal(stage().bytes, first.bytes);
});
