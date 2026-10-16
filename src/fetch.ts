import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const CACHE = resolve(import.meta.dirname, '..', '.cache');

export interface Pin {
  repo: string;
  commit: string;
  /** Non-cone sparse-checkout patterns: only matching files are fetched and checked out. */
  sparse: string[];
}

/** File names the engine deploys as BPMN. */
export const BPMN_FILE = /\.(bpmn|bpmn20\.xml)$/;
const BPMN_PATTERNS = ['*.bpmn', '*.bpmn20.xml'];

/** MIWG reference models (22 `Reference/*.bpmn` at this commit). */
export const MIWG: Pin = {
  repo: 'https://github.com/bpmn-miwg/bpmn-miwg-test-suite.git',
  commit: '386baa55bf9a200f13ce26bef18557eceb19031f',
  sparse: ['/Reference/'],
};

/** Operaton v2.1.0, every BPMN file in the repository (2502 at this commit). */
export const OPERATON: Pin = {
  repo: 'https://github.com/operaton/operaton.git',
  commit: '412a246e3c5d8e1ce7408b255658d2e0b05c79c3',
  sparse: BPMN_PATTERNS,
};

/** camunda-bpm-examples, Apache-2.0, every BPMN file in the repository (54 at this commit). */
export const CAMUNDA_EXAMPLES: Pin = {
  repo: 'https://github.com/camunda/camunda-bpm-examples.git',
  commit: '6c7f4c4adb4beb9a2f5d4c5e49fc1ddfc6dab3fc',
  sparse: BPMN_PATTERNS,
};

const git = (cwd: string, ...args: string[]): string =>
  execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
    // The full tree listing of a large repository exceeds the 1 MiB default.
    maxBuffer: 256 * 1024 * 1024,
  }).trim();

/**
 * Ensures a partial, sparse clone of `pin.repo` at `pin.commit` under `.cache/` with only
 * the files matching `pin.sparse` checked out, and returns its absolute path. A clean clone
 * at the commit is reused, its sparse patterns widened or narrowed to `pin.sparse` when
 * they differ; a clone at another commit or with local changes is refused.
 */
export async function fetchPinned(pin: Pin): Promise<string> {
  const { repo, commit, sparse } = pin;
  const root = join(CACHE, `${basename(repo, '.git')}-${commit.slice(0, 7)}`);
  if (existsSync(join(root, '.git'))) {
    const head = git(root, 'rev-parse', 'HEAD');
    if (head !== commit)
      throw new Error(`${root} is at ${head}, expected ${commit}`);
    if (git(root, 'status', '--porcelain') !== '')
      throw new Error(
        `${root} has local modifications; remove it and run again`,
      );
    if (git(root, 'sparse-checkout', 'list') !== sparse.join('\n'))
      git(root, 'sparse-checkout', 'set', '--no-cone', ...sparse);
  } else {
    // Remove a leftover of an interrupted run, which has no usable checkout.
    rmSync(root, { recursive: true, force: true });
    mkdirSync(root, { recursive: true });
    try {
      git(root, 'init', '--quiet');
      git(root, 'remote', 'add', 'origin', repo);
      git(root, 'sparse-checkout', 'set', '--no-cone', ...sparse);
      git(
        root,
        'fetch',
        '--quiet',
        '--depth=1',
        '--filter=blob:none',
        'origin',
        commit,
      );
      git(root, 'checkout', '--quiet', '--detach', 'FETCH_HEAD');
    } catch (e) {
      rmSync(root, { recursive: true, force: true });
      throw e;
    }
  }
  return root;
}

/** Paths, relative to the clone and sorted, of the files in its commit's tree that match `name`. */
export function pinnedFiles(root: string, name: RegExp): string[] {
  return git(root, 'ls-tree', '-r', '--name-only', '-z', 'HEAD')
    .split('\0')
    .filter((p) => name.test(p))
    .sort();
}
