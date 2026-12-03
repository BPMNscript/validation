import { execFile, spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { register } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const PINNED_DIR = join(ROOT, '.tool', 'bpmnscript');
const CLI = join('packages', 'cli', 'bin', 'cli.js');

/**
 * Absolute path of the BPMNscript checkout every stage reads: the pinned one
 * (gitignored), or the local one after `selectTool`. Live bindings: read them
 * at use, not at module load.
 */
export let TOOL_DIR = PINNED_DIR;

/** Absolute path of the built command line interface inside the checkout. */
export let cliPath = join(PINNED_DIR, CLI);

/** `local` and `dirty` are set only for a checkout given with `--tool`. */
export type ToolProvenance = {
  sha: string;
  tag: string | null;
  local?: string;
  dirty?: boolean;
};

type Pin = { repo: string; sha: string; tag: string | null };

const BUILD_MARKER_PATH = join('packages', 'transform', 'out', 'index.js');
const BUILD_MARKER = join(PINNED_DIR, BUILD_MARKER_PATH);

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

async function exactTag(cwd = TOOL_DIR): Promise<string | null> {
  try {
    return await git(['describe', '--exact-match', '--tags', 'HEAD'], cwd);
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

/** The header wording for a tool: the pinned commit, or a local checkout with its state. */
export function describeTool(tool: ToolProvenance): string {
  if (tool.local === undefined) return `${tool.tag ?? 'untagged'} ${tool.sha}`;
  const state = [
    ...(tool.tag === null ? [] : [`tag ${tool.tag}`]),
    ...(tool.dirty ? ['dirty'] : []),
  ].join(', ');
  return `local checkout ${tool.local} at ${tool.sha}${state === '' ? '' : ` (${state})`}`;
}

/** Reads what a built local checkout is at; refuses one that is not built. */
export async function inspectLocalTool(path: string): Promise<ToolProvenance> {
  const dir = resolve(path);
  if (!existsSync(join(dir, BUILD_MARKER_PATH))) {
    throw new Error(
      `${dir} is not built (${BUILD_MARKER_PATH} is missing); run npm ci and npm run build there`,
    );
  }
  return {
    sha: await git(['rev-parse', 'HEAD'], dir),
    tag: await exactTag(dir),
    local: dir,
    dirty: (await git(['status', '--porcelain'], dir)) !== '',
  };
}

/**
 * Splits the `--out` and `--tool` flags off a stage or analysis command line.
 * A local checkout must write outside the committed `results/`, which hold the
 * pinned measurement, so it needs an explicit `--out`.
 */
export function parseRunArgs(
  rest: string[],
  defaultOut: string,
): { out: string; args: string[]; toolPath: string | undefined } {
  const take = (flag: string, args: string[]) => {
    const at = args.indexOf(flag);
    if (at < 0) return { value: undefined, args };
    if (args[at + 1] === undefined) throw new Error(`${flag} needs a value`);
    return { value: resolve(args[at + 1]!), args: args.toSpliced(at, 2) };
  };
  const outFlag = take('--out', rest);
  const toolFlag = take('--tool', outFlag.args);
  if (toolFlag.value !== undefined) {
    if (outFlag.value === undefined)
      throw new Error('--tool needs --out, outside the committed results');
    if (!relative(join(ROOT, 'results'), outFlag.value).startsWith('..'))
      throw new Error(
        `--tool must not write into the committed results: ${outFlag.value}`,
      );
  }
  return {
    out: outFlag.value ?? defaultOut,
    args: toolFlag.args,
    toolPath: toolFlag.value,
  };
}

/**
 * The tool every stage reads: the pinned build, or the local checkout at
 * `toolPath`, with no clone, build or pin check. Imports of the pinned path
 * are redirected to the local checkout (see `tool-hooks.ts`).
 */
export async function selectTool(
  toolPath: string | undefined,
): Promise<ToolProvenance> {
  if (toolPath === undefined) return ensureTool();
  const tool = await inspectLocalTool(toolPath);
  TOOL_DIR = resolve(toolPath);
  cliPath = join(TOOL_DIR, CLI);
  register('./tool-hooks.ts', import.meta.url, {
    data: TOOL_DIR,
  });
  return tool;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await ensureTool()));
}
