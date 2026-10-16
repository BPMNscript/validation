import { execFile, spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Absolute path of the pinned BPMNscript checkout (gitignored). */
export const TOOL_DIR = join(ROOT, '.tool', 'bpmnscript');

/** Absolute path of the built command line interface inside the checkout. */
export const cliPath = join(TOOL_DIR, 'packages', 'cli', 'bin', 'cli.js');

export type ToolProvenance = { sha: string; tag: string | null };

type Pin = { repo: string; sha: string; tag: string | null };

const BUILD_MARKER = join(TOOL_DIR, 'packages', 'transform', 'out', 'index.js');

/**
 * The commit the checkout was last built at, kept outside its tracked tree. It
 * is removed before a build and written after one succeeds, so an interrupted
 * or failed build is redone on the next run.
 */
export const BUILD_STAMP = join(ROOT, '.tool', 'built-sha');

async function git(args: string[], cwd = TOOL_DIR): Promise<string> {
  const { stdout } = await run('git', args, { cwd });
  return stdout.trim();
}

/** Runs a command with inherited stdio so a failing build is visible. */
function runVisible(cmd: string, args: string[]): Promise<void> {
  return new Promise((ok, fail) => {
    const child = spawn(cmd, args, { cwd: TOOL_DIR, stdio: 'inherit' });
    child.on('error', fail);
    child.on('exit', (code) =>
      code === 0
        ? ok()
        : fail(new Error(`${cmd} ${args.join(' ')} exited with ${code}`)),
    );
  });
}

/**
 * Clone source: `BPMNSCRIPT_REPO`, else the sibling `../bpmnscript` checkout of the main
 * evaluation working tree when it holds the pinned commit, else the pinned `repo`.
 * The common git dir leads to the main working tree even from a linked worktree.
 */
async function cloneSource(pin: Pin): Promise<string> {
  if (process.env.BPMNSCRIPT_REPO) return process.env.BPMNSCRIPT_REPO;
  try {
    const common = (
      await run(
        'git',
        ['rev-parse', '--path-format=absolute', '--git-common-dir'],
        { cwd: ROOT },
      )
    ).stdout.trim();
    const sibling = resolve(common, '..', '..', 'bpmnscript');
    if (existsSync(sibling)) {
      await git(['cat-file', '-e', `${pin.sha}^{commit}`], sibling);
      return sibling;
    }
  } catch {
    // No sibling checkout, or it lacks the pinned commit.
  }
  return pin.repo;
}

async function exactTag(): Promise<string | null> {
  try {
    return await git(['describe', '--exact-match', '--tags', 'HEAD']);
  } catch {
    return null;
  }
}

/**
 * Makes `.tool/bpmnscript` a built checkout of the commit pinned in
 * `tool.json` and returns what it is. Quiet when already current.
 * See `cloneSource` for the clone source.
 */
export async function ensureTool(): Promise<ToolProvenance> {
  const pin: Pin = JSON.parse(readFileSync(join(ROOT, 'tool.json'), 'utf8'));
  let changed = false;

  if (!existsSync(join(TOOL_DIR, '.git'))) {
    await run('git', ['clone', '--quiet', await cloneSource(pin), TOOL_DIR]);
    changed = true;
  }

  if ((await git(['status', '--porcelain'])) !== '') {
    throw new Error(
      `${TOOL_DIR} has local modifications; remove it and run again`,
    );
  }

  if ((await git(['rev-parse', 'HEAD'])) !== pin.sha) {
    try {
      await git(['cat-file', '-e', `${pin.sha}^{commit}`]);
    } catch {
      await git(['fetch', '--quiet', 'origin', pin.sha]);
    }
    await git(['checkout', '--quiet', '--detach', pin.sha]);
    changed = true;
  }

  if (pin.tag !== null) {
    const tagRef = `refs/tags/${pin.tag}`;
    let tagged: string;
    try {
      // Fetching the pinned sha brings no tags, so a re-pinned tag may be missing.
      await git(['cat-file', '-e', tagRef]).catch(() =>
        git(['fetch', '--quiet', 'origin', `${tagRef}:${tagRef}`]),
      );
      tagged = await git(['rev-parse', `${tagRef}^{commit}`]);
    } catch {
      throw new Error(`tool.json tag ${pin.tag} not found in the checkout`);
    }
    if (tagged !== pin.sha) {
      throw new Error(
        `tool.json tag ${pin.tag} resolves to ${tagged}, not the pinned ${pin.sha}`,
      );
    }
  }

  const built = existsSync(BUILD_STAMP)
    ? readFileSync(BUILD_STAMP, 'utf8').trim()
    : undefined;
  if (
    changed ||
    built !== pin.sha ||
    !existsSync(BUILD_MARKER) ||
    !existsSync(cliPath)
  ) {
    rmSync(BUILD_STAMP, { force: true });
    await runVisible('npm', ['ci']);
    await runVisible('npm', ['run', 'build']);
    writeFileSync(BUILD_STAMP, `${pin.sha}\n`);
  }

  return { sha: pin.sha, tag: await exactTag() };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await ensureTool()));
}
