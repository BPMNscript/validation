import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import {
  FRAME,
  ensureFrame,
  readFrame,
  type Frame,
  isPlaceholder,
  type FrameRow,
} from './frame.ts';

const ROOT = resolve(import.meta.dirname, '..');
const CONCURRENCY = 8;
const ATTEMPTS = 5;
const TIMEOUT_MS = 60_000;
const USER_AGENT = 'bpmnscript-validation';
/** Bumped whenever a journal line would mean something else; a journal of another format is refused. */
const JOURNAL_FORMAT = 3;

/** `resolved`: the branch exists and its head commit is recorded. */
type RepoStatus = 'resolved' | 'unavailable' | 'branch-missing';
type RepoOutcome = { commit: string | null; status: RepoStatus };

/**
 * One status per distinct content, independent of the order its copies are tried in:
 * `intact` (a copy hashes to the frame's SHA-1) > `changed` (a copy is reachable, none hashes
 * right) > `missing` (every reachable repository answers 404 or 410 for the path) >
 * `unavailable` (no copy's repository and branch resolve). `placeholder` is the frame's stand-in for
 * a row that names no file; it is never fetched and its repositories are not resolved.
 */
type ArtifactStatus =
  'intact' | 'changed' | 'missing' | 'unavailable' | 'placeholder';
type ArtifactOutcome = { status: ArtifactStatus; index: number | null };

export interface AcquireOptions {
  frame: string;
  manifest: string;
  limit?: number;
  gitBase?: string;
  rawBase?: string;
  /** Serves the repository and commit pages that confirm a gone-verdict; defaults to `https://github.com`. */
  webBase?: string;
  /** Base of the exponential retry backoff and the minimum spacing of page requests; defaults to 1000. */
  delayMs?: number;
  /** Holds the journals and the blobs; defaults to `.cache/corpus`. */
  cache?: string;
}

const sha1 = (data: Buffer): string =>
  createHash('sha1').update(data).digest('hex');
const repoKey = (r: { user: string; repo: string; branch: string }) =>
  `${r.user}/${r.repo}\t${r.branch}`;
const byCodeUnit = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Runs `fn` over `items` with bounded concurrency; on the first failure no new item starts, and it is rethrown once all running ones have settled. */
async function pool<T>(
  items: readonly T[],
  fn: (item: T) => Promise<void>,
): Promise<void> {
  let next = 0;
  let failure: { error: unknown } | undefined;
  const worker = async () => {
    while (!failure && next < items.length) {
      const item = items[next++]!;
      try {
        await fn(item);
      } catch (error) {
        failure ??= { error };
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  if (failure) throw failure.error;
}

class Counter {
  git = 0;
  raw = 0;
  web = 0;
  /** Gone-verdicts of git or raw that a page confirmed, and those it refuted. */
  confirmed = 0;
  refuted = 0;
  readonly start = Date.now();
  rate(): string {
    const minutes = (Date.now() - this.start) / 60_000;
    return `${Math.round((this.git + this.raw + this.web) / minutes)} requests/min`;
  }
  summary(): string {
    return `${this.git} ls-remote, ${this.raw} raw and ${this.web} page requests, ${this.confirmed} gone-verdicts confirmed and ${this.refuted} refuted, ${this.rate()}`;
  }
}

interface Context {
  gitBase: string;
  rawBase: string;
  webBase: string;
  delayMs: number;
  count: Counter;
  /** Earliest time the next page request may start; page requests are spaced by `delayMs`. */
  nextPage: number;
}

/** The wait a 429 or 403 asks for in `Retry-After`, else `fallback`. */
function retryAfter(res: Response, fallback: number): number {
  const after = res.headers.get('retry-after');
  return after !== null && Number.isFinite(Number(after))
    ? Number(after) * 1000
    : fallback;
}

/** Page answers that say the repository or commit is not served: absent, deleted, private or blocked. */
const PAGE_GONE = new Set([404, 410, 451]);

/** Whether the page at `url` is GitHub's notice that the repository was disabled. */
async function disabledNotice(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': USER_AGENT },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return /Access to this repository has been disabled/i.test(
      await res.text(),
    );
  } catch {
    return false;
  }
}

/**
 * Whether an unauthenticated request for a github.com page succeeds (`true`) or answers 404, 410,
 * 451, or GitHub's disabled-repository notice (`false`), which comes with a 403 or a 200. The web front end is throttled independently of git and raw, so it is a second
 * signal for their gone-verdicts. Requests are spaced, a 429 or 403 holds back every later one for
 * its `Retry-After`, and anything that is neither answer aborts the run past the retry budget.
 */
async function pageExists(url: string, ctx: Context): Promise<boolean> {
  let last = '';
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const at = Math.max(Date.now(), ctx.nextPage);
    ctx.nextPage = at + ctx.delayMs;
    await pause(at - Date.now());
    ctx.count.web++;
    let res: Response | undefined;
    try {
      // HEAD answers with the page's status without rendering half a megabyte of HTML.
      res = await fetch(url, {
        method: 'HEAD',
        headers: { 'user-agent': USER_AGENT },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (e) {
      last = String(e);
    }
    if (res?.ok) return !(await disabledNotice(url));
    if (res && PAGE_GONE.has(res.status)) return false;
    // A 403 is also how GitHub throttles, so only the disabled-repository notice makes it a verdict.
    if (res?.status === 403 && (await disabledNotice(url))) return false;
    if (res) {
      last = `HTTP ${res.status}`;
      if (res.status < 500 && res.status !== 403 && res.status !== 429)
        throw new Error(`${url}: ${last}`);
    }
    const wait = ctx.delayMs * 2 ** attempt;
    ctx.nextPage = Math.max(
      ctx.nextPage,
      Date.now() + (res ? retryAfter(res, wait) : wait),
    );
  }
  throw new Error(`${url}: ${last} after ${ATTEMPTS} attempts`);
}

// GitHub answers a deleted, private and blocked repository alike, so all of them are unavailable.
// It also answers 401 when it throttles git, which git reports like a missing repository, so a
// refusal counts only once the repository's page confirms it. A repository disabled by GitHub is
// refused with 403.
const GONE =
  /could not read Username|Repository not found|unavailable for legal reasons|returned error: 403|has been disabled/i;

async function lsRemote(r: FrameRow, ctx: Context): Promise<RepoOutcome> {
  const url = `${ctx.gitBase}/${r.user}/${r.repo}`;
  const ref = `refs/heads/${r.branch}`;
  let last = '';
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    if (attempt > 0) await pause(ctx.delayMs * 2 ** attempt);
    ctx.count.git++;
    let refused: string;
    try {
      // An empty credential helper keeps a configured one from authenticating the request.
      // Protocol 0 reads the refs from the GET advertisement alone. Protocol 2 sends a POST, which
      // GitHub throttles after a few thousand requests by answering 401, the answer it also gives
      // for a deleted repository, so a throttled repository would be recorded as unavailable.
      const { stdout } = await promisify(execFile)(
        'git',
        [
          '-c',
          'credential.helper=',
          '-c',
          'protocol.version=0',
          'ls-remote',
          url,
          ref,
        ],
        {
          env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_ASKPASS: '' },
          timeout: TIMEOUT_MS,
        },
      );
      // ls-remote matches patterns by path tail, so keep only the exact ref. A successful listing
      // without it is the repository's own answer that the branch is gone.
      const line = stdout.split('\n').find((l) => l.endsWith(`\t${ref}`));
      return line
        ? { commit: line.split('\t')[0]!, status: 'resolved' }
        : { commit: null, status: 'branch-missing' };
    } catch (e) {
      refused = String((e as { stderr?: unknown }).stderr ?? e).trim();
    }
    last = refused;
    if (!GONE.test(refused)) continue;
    const page = `${ctx.webBase}/${r.user}/${r.repo}`;
    if (!(await pageExists(page, ctx))) {
      ctx.count.confirmed++;
      return { commit: null, status: 'unavailable' };
    }
    ctx.count.refuted++;
    last = `${refused}; but ${page} answers 200, so GitHub is likely throttling git; resume later`;
  }
  throw new Error(`git ls-remote ${url} ${ref} failed: ${last}`);
}

/** Raw URL of `path` at `commit`, every path segment encoded. */
const rawUrl = (rawBase: string, r: FrameRow, commit: string) =>
  `${rawBase}/${r.user}/${r.repo}/${commit}/${r.path.split('/').map(encodeURIComponent).join('/')}`;

/**
 * Fetches `url`; `null` only for 404 or 410. Rate limits (429, 403) and server or network errors
 * are retried, honouring `Retry-After`, and abort the run past the retry budget, so a failed
 * request never becomes a decay number.
 */
async function fetchRaw(url: string, ctx: Context): Promise<Buffer | null> {
  const headers: Record<string, string> = { 'user-agent': USER_AGENT };
  if (process.env.GITHUB_TOKEN)
    headers.authorization = `token ${process.env.GITHUB_TOKEN}`;
  let last = '';
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    ctx.count.raw++;
    let wait = ctx.delayMs * 2 ** attempt;
    let res: Response | undefined;
    try {
      res = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      await res.body?.cancel();
    } catch (e) {
      last = String(e);
      res = undefined;
    }
    if (res) {
      if (res.status === 404 || res.status === 410) return null;
      last = `HTTP ${res.status}`;
      if (res.status < 500 && res.status !== 403 && res.status !== 429)
        throw new Error(`${url}: ${last}`);
      wait = retryAfter(res, wait);
    }
    if (attempt < ATTEMPTS - 1) await pause(wait);
  }
  throw new Error(`${url}: ${last} after ${ATTEMPTS} attempts`);
}

function writeBlob(blobs: string, sha: string, data: Buffer): void {
  const dir = join(blobs, sha.slice(0, 2));
  mkdirSync(dir, { recursive: true });
  const tmp = join(dir, `${sha}.${process.pid}.tmp`);
  writeFileSync(tmp, data);
  renameSync(tmp, join(dir, sha));
}

/** `limit` takes the first distinct contents in order of first appearance. */
function selection(frame: Frame, limit?: number) {
  return [...frame.artifacts].slice(0, limit ?? Infinity);
}

const MANIFEST_FILES = ['acquisition.json', 'repos.tsv', 'artifacts.tsv'];

/**
 * Acquires the frame's contents: resolves every (repository, branch) to its head commit with
 * `git ls-remote`, fetches each distinct content from the raw URL at that commit, verifies its
 * SHA-1, and writes the manifest once every repository and content has one outcome. Definitive
 * outcomes go to a journal so an interrupted run resumes. With a complete manifest for the same
 * frame present, it restores the intact blobs instead and changes no manifest file.
 */
export async function acquire(opts: AcquireOptions): Promise<void> {
  const ctx: Context = {
    gitBase: opts.gitBase ?? 'https://github.com',
    rawBase: opts.rawBase ?? 'https://raw.githubusercontent.com',
    webBase: opts.webBase ?? 'https://github.com',
    delayMs: opts.delayMs ?? 1000,
    count: new Counter(),
    nextPage: 0,
  };
  const cache = opts.cache ?? join(ROOT, '.cache', 'corpus');
  const blobs = join(cache, 'blobs');
  const frame = await readFrame(opts.frame);

  if (MANIFEST_FILES.every((f) => existsSync(join(opts.manifest, f))))
    return restore(opts.manifest, frame, blobs, ctx);

  const artifacts = selection(frame, opts.limit);
  const repoRows = new Map<string, FrameRow>();
  for (const [sha, copies] of artifacts)
    for (const c of isPlaceholder(sha, copies) ? [] : copies)
      if (!repoRows.has(repoKey(c))) repoRows.set(repoKey(c), c);

  const journalDir = join(cache, basename(opts.manifest));
  const journal = join(journalDir, 'journal.jsonl');
  mkdirSync(journalDir, { recursive: true });
  const repos = new Map<string, RepoOutcome>();
  const done = new Map<string, ArtifactOutcome>();
  let started = new Date().toISOString();
  if (existsSync(journal)) {
    const lines = readFileSync(journal, 'utf8').split('\n').filter(Boolean);
    const head = JSON.parse(lines[0]!);
    if (head.format !== JOURNAL_FORMAT)
      throw new Error(
        `${journal} has format ${head.format}, not ${JOURNAL_FORMAT}; remove it to start over`,
      );
    if (head.frame !== frame.sha256 || head.limit !== (opts.limit ?? null))
      throw new Error(
        `${journal} belongs to another acquisition (frame ${head.frame}, limit ${head.limit}); remove it to start over`,
      );
    started = head.started;
    for (const line of lines.slice(1)) {
      let e;
      try {
        e = JSON.parse(line);
      } catch {
        continue; // a line cut off by an interruption
      }
      if (e.sha1) done.set(e.sha1, { status: e.status, index: e.index });
      else
        repos.set(`${e.repo}\t${e.branch}`, {
          commit: e.commit,
          status: e.status,
        });
    }
  } else {
    appendFileSync(
      journal,
      `${JSON.stringify({ format: JOURNAL_FORMAT, frame: frame.sha256, limit: opts.limit ?? null, started })}\n`,
    );
  }
  const record = (entry: object) =>
    appendFileSync(journal, `${JSON.stringify(entry)}\n`);

  // Raw also answers 404 for a commit it does not serve, so a 404 counts as a missing file only
  // once the web serves the commit; checked once per repository.
  const served = new Map<string, Promise<void>>();
  const commitServed = (c: FrameRow, commit: string, url: string) => {
    let check = served.get(repoKey(c));
    if (!check) {
      const page = `${ctx.webBase}/${c.user}/${c.repo}/tree/${commit}`;
      check = pageExists(page, ctx).then((exists) => {
        if (!exists)
          throw new Error(
            `${url} answers 404 but ${page} does not serve the commit either; the branch may have been rewritten since it was resolved`,
          );
        ctx.count.confirmed++;
      });
      served.set(repoKey(c), check);
    }
    return check;
  };

  const progress = setInterval(
    () =>
      process.stderr.write(
        `repositories ${repos.size}/${repoRows.size}, artifacts ${done.size}/${artifacts.length}, ${ctx.count.summary()}\n`,
      ),
    10_000,
  );
  progress.unref();
  try {
    await pool(
      [...repoRows].filter(([k]) => !repos.has(k)),
      async ([k, r]) => {
        const outcome = await lsRemote(r, ctx);
        repos.set(k, outcome);
        record({ repo: `${r.user}/${r.repo}`, branch: r.branch, ...outcome });
      },
    );
    await pool(
      artifacts.filter(([sha]) => !done.has(sha)),
      async ([sha, copies]) => {
        if (isPlaceholder(sha, copies)) {
          const outcome: ArtifactOutcome = {
            status: 'placeholder',
            index: null,
          };
          done.set(sha, outcome);
          record({ sha1: sha, ...outcome });
          return;
        }
        let outcome: ArtifactOutcome = { status: 'unavailable', index: null };
        // The frame repeats some rows verbatim; an identical copy gets the same answer.
        const tried = new Set<string>();
        for (const c of copies) {
          const commit = repos.get(repoKey(c))!.commit;
          if (!commit) continue;
          const url = rawUrl(ctx.rawBase, c, commit);
          if (tried.has(url)) continue;
          tried.add(url);
          const data = await fetchRaw(url, ctx);
          if (!data) await commitServed(c, commit, url);
          if (data && sha1(data) === sha) {
            writeBlob(blobs, sha, data);
            outcome = { status: 'intact', index: c.index };
            break;
          }
          if (data) outcome.status = 'changed';
          else if (outcome.status === 'unavailable') outcome.status = 'missing';
        }
        done.set(sha, outcome);
        record({ sha1: sha, ...outcome });
      },
    );
  } finally {
    clearInterval(progress);
  }
  process.stderr.write(
    `done: ${repos.size} repositories, ${done.size} artifacts, ${ctx.count.summary()}\n`,
  );

  const tsv = (header: string, lines: string[]) =>
    [header, ...lines.sort(byCodeUnit)].map((l) => `${l}\n`).join('');
  mkdirSync(opts.manifest, { recursive: true });
  writeFileSync(
    join(opts.manifest, 'repos.tsv'),
    tsv(
      'repo\tbranch\tcommit\tstatus',
      [...repos].map(([k, o]) => `${k}\t${o.commit ?? '-'}\t${o.status}`),
    ),
  );
  writeFileSync(
    join(opts.manifest, 'artifacts.tsv'),
    tsv(
      'sha1\tstatus\tframe_row',
      [...done].map(([sha, o]) => `${sha}\t${o.status}\t${o.index ?? '-'}`),
    ),
  );
  const source =
    frame.sha256 === FRAME.sha256
      ? { doi: FRAME.doi, version: FRAME.version }
      : { path: relative(ROOT, resolve(opts.frame)) };
  writeFileSync(
    join(opts.manifest, 'acquisition.json'),
    `${JSON.stringify(
      {
        frame: { source, sha256: frame.sha256 },
        limit: opts.limit ?? null,
        started,
        finished: new Date().toISOString(),
      },
      null,
      2,
    )}\n`,
  );
}

/** Re-fetches the intact blobs missing from the cache from their recorded repository, commit and path. */
async function restore(
  manifest: string,
  frame: Frame,
  blobs: string,
  ctx: Context,
): Promise<void> {
  const recorded = JSON.parse(
    readFileSync(join(manifest, 'acquisition.json'), 'utf8'),
  );
  if (recorded.frame.sha256 !== frame.sha256)
    throw new Error(
      `${manifest} was acquired from frame ${recorded.frame.sha256}, not ${frame.sha256}`,
    );
  const table = (file: string) =>
    readFileSync(join(manifest, file), 'utf8')
      .split('\n')
      .slice(1)
      .filter(Boolean)
      .map((l) => l.split('\t'));
  const commits = new Map(
    table('repos.tsv').map(([repo, branch, commit]) => [
      `${repo}\t${branch}`,
      commit!,
    ]),
  );
  const todo = table('artifacts.tsv')
    .filter(([, status]) => status === 'intact')
    .map(([sha, , index]) => ({ sha: sha!, row: frame.rows[Number(index)]! }))
    .filter(({ sha }) => {
      const file = join(blobs, sha.slice(0, 2), sha);
      return !existsSync(file) || sha1(readFileSync(file)) !== sha;
    });
  await pool(todo, async ({ sha, row }) => {
    const url = rawUrl(ctx.rawBase, row, commits.get(repoKey(row))!);
    const data = await fetchRaw(url, ctx);
    if (!data || sha1(data) !== sha)
      throw new Error(
        `${sha} is recorded intact but ${url} ${data ? 'no longer hashes to it' : 'is gone'}`,
      );
    writeBlob(blobs, sha, data);
  });
  process.stderr.write(
    `restored ${todo.length} blobs, ${ctx.count.summary()}\n`,
  );
}

function flag(argv: string[], name: string): string | undefined {
  const at = argv.indexOf(name);
  if (at < 0) return undefined;
  const value = argv[at + 1];
  if (!value) throw new Error(`${name} needs a value`);
  return value;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const frameArg = flag(argv, '--frame');
  const limit = flag(argv, '--limit');
  if (limit !== undefined && !/^[1-9]\d*$/.test(limit))
    throw new Error('--limit needs a positive integer');
  await acquire({
    frame: frameArg ? resolve(frameArg) : await ensureFrame(),
    manifest: resolve(flag(argv, '--manifest') ?? join(ROOT, 'corpus/tuerker')),
    limit: limit === undefined ? undefined : Number(limit),
  });
}
