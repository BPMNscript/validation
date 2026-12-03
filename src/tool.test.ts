import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { describeTool, inspectLocalTool, parseRunArgs } from './tool.ts';

const temps: string[] = [];
after(() => temps.forEach((d) => rmSync(d, { recursive: true, force: true })));

function checkout(opts: { built: boolean; marker?: string }): {
  dir: string;
  sha: string;
} {
  const dir = mkdtempSync(join(tmpdir(), 'local-tool-'));
  temps.push(dir);
  const git = (...args: string[]) =>
    execFileSync(
      'git',
      ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args],
      { cwd: dir, encoding: 'utf8' },
    ).trim();
  git('init', '--quiet');
  if (opts.built) {
    mkdirSync(join(dir, 'packages', 'transform', 'out'), { recursive: true });
    writeFileSync(
      join(dir, 'packages', 'transform', 'out', 'index.js'),
      `export const marker = '${opts.marker ?? ''}';\n`,
    );
  }
  writeFileSync(join(dir, 'a.txt'), 'a');
  git('add', '-A');
  git('commit', '--quiet', '-m', 'init');
  return { dir, sha: git('rev-parse', 'HEAD') };
}

test('a local checkout is described by its path, head commit, exact tag and uncommitted changes', async () => {
  const { dir, sha } = checkout({ built: true });
  const clean = await inspectLocalTool(dir);
  assert.deepEqual(clean, { sha, tag: null, local: dir, dirty: false });
  assert.equal(describeTool(clean), `local checkout ${dir} at ${sha}`);

  execFileSync('git', ['tag', 'v9'], { cwd: dir });
  writeFileSync(join(dir, 'a.txt'), 'changed');
  const dirty = await inspectLocalTool(dir);
  assert.deepEqual(dirty, { sha, tag: 'v9', local: dir, dirty: true });
  assert.equal(
    describeTool(dirty),
    `local checkout ${dir} at ${sha} (tag v9, dirty)`,
  );
  assert.equal(
    describeTool({ sha, tag: null }),
    `untagged ${sha}`,
    'the pinned header keeps its wording',
  );
});

test('a checkout that is not built is refused', async () => {
  const { dir } = checkout({ built: false });
  await assert.rejects(
    inspectLocalTool(dir),
    new RegExp(`${dir} is not built.*packages/transform/out/index\\.js`),
  );
});

test('--tool needs an output directory outside the committed results', () => {
  const results = resolve(import.meta.dirname, '..', 'results');
  const scratch = join(tmpdir(), 'scratch-out');
  assert.throws(
    () => parseRunArgs(['--tool', '/x'], join(results, 'miwg')),
    /--tool needs --out/,
  );
  assert.throws(
    () => parseRunArgs(['--tool', '/x', '--out', join(results, 'miwg')], '/d'),
    /committed results/,
  );
  assert.deepEqual(
    parseRunArgs(['--seeds', '1-5', '--tool', '/x', '--out', scratch], '/d'),
    { out: scratch, args: ['--seeds', '1-5'], toolPath: resolve('/x') },
  );
  assert.deepEqual(parseRunArgs(['--seeds', '1-5'], '/d'), {
    out: '/d',
    args: ['--seeds', '1-5'],
    toolPath: undefined,
  });
});

test('--tool sends imports of the pinned path, TOOL_DIR and cliPath to the local checkout', () => {
  const { dir } = checkout({ built: true, marker: 'fixture' });
  const work = mkdtempSync(join(tmpdir(), 'probe-'));
  temps.push(work);
  writeFileSync(
    join(work, 'probe.mjs'),
    "export * from '../.tool/bpmnscript/packages/transform/out/index.js';\n",
  );
  writeFileSync(
    join(work, 'main.mjs'),
    `import { selectTool, TOOL_DIR, cliPath } from ${JSON.stringify(pathToFileURL(join(import.meta.dirname, 'tool.ts')).href)};
await selectTool(${JSON.stringify(dir)});
const { marker } = await import('./probe.mjs');
console.log(JSON.stringify({ marker, TOOL_DIR, cliPath }));
`,
  );
  const out = execFileSync('node', [join(work, 'main.mjs')], {
    encoding: 'utf8',
  });
  assert.deepEqual(JSON.parse(out), {
    marker: 'fixture',
    TOOL_DIR: dir,
    cliPath: join(dir, 'packages', 'cli', 'bin', 'cli.js'),
  });
});
