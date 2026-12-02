import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { xmlToIr } from '../../.tool/bpmnscript/packages/transform/out/index.js';
import { classify } from '../classify.ts';
import type { CorpusRow } from '../corpus-report.ts';
import { deploy, type Engine } from '../engine.ts';
import { ensureFrame, isPlaceholder, readFrame, type Frame } from '../frame.ts';
import { roundTripRow } from '../roundtrip.ts';
import {
  screen,
  sizeBand,
  structuralKey,
  type ScreenReason,
} from '../screen.ts';

export { render } from '../corpus-report.ts';

export const needsEngine = true;

const ROOT = resolve(import.meta.dirname, '..', '..');
const BLOBS = join(ROOT, '.cache', 'corpus', 'blobs');
const ARTIFACT_STATUSES = [
  'intact',
  'changed',
  'missing',
  'unavailable',
  'placeholder',
];
const DECAY_STATUSES = ARTIFACT_STATUSES.filter((s) => s !== 'placeholder');
const REPO_STATUSES = ['resolved', 'branch-missing', 'unavailable'];

const sha1 = (data: Buffer): string =>
  createHash('sha1').update(data).digest('hex');

/** The acquisition record of a manifest; throws when the manifest is absent. */
function acquisition(manifest: string) {
  const file = join(manifest, 'acquisition.json');
  if (!existsSync(file))
    throw new Error(
      `no acquisition in ${manifest}; run npm run acquire -- --manifest ${manifest}`,
    );
  return JSON.parse(readFileSync(file, 'utf8')) as {
    frame: { source: { doi?: string; path?: string }; sha256: string };
    limit: number | null;
    started: string;
    finished: string;
  };
}

/**
 * Checks that frame, manifest and blob cache describe the same acquisition and
 * returns the blob path of every intact content. Anything that would shrink the
 * population without a trace stops the stage: a manifest of another frame, a
 * content of the frame (or of its first `limit`) without exactly one manifest
 * line, a repository the frame needs without exactly one line, and an intact
 * content whose blob is absent or does not hash to its name.
 */
export function verifyInputs(frame: Frame, manifest: string, blobs: string) {
  const record = acquisition(manifest);
  const rerun = `run npm run acquire -- --manifest ${manifest}`;
  if (record.frame.sha256 !== frame.sha256)
    throw new Error(
      `${manifest} was acquired from frame ${record.frame.sha256}, not ${frame.sha256}; acquire this frame into another manifest`,
    );
  const table = (file: string, statuses: string[]) => {
    const path = join(manifest, file);
    if (!existsSync(path))
      throw new Error(`${manifest} has no ${file}; ${rerun}`);
    const lines = new Map<string, string[]>();
    for (const line of readFileSync(path, 'utf8')
      .split('\n')
      .slice(1)
      .filter(Boolean)) {
      const cells = line.split('\t');
      const key = file === 'repos.tsv' ? `${cells[0]}\t${cells[1]}` : cells[0]!;
      const status = cells[file === 'repos.tsv' ? 3 : 1]!;
      if (lines.has(key) || !statuses.includes(status))
        throw new Error(`${file} line "${line}" is a duplicate or malformed`);
      lines.set(key, cells);
    }
    return lines;
  };
  const selected = [...frame.artifacts].slice(0, record.limit ?? Infinity);
  const artifacts = table('artifacts.tsv', ARTIFACT_STATUSES);
  const repos = table('repos.tsv', REPO_STATUSES);
  const needed = new Set(
    selected.flatMap(([sha, copies]) =>
      (isPlaceholder(sha, copies) ? [] : copies).map(
        (c) => `${c.user}/${c.repo}\t${c.branch}`,
      ),
    ),
  );
  const mismatch = (what: string, expected: Set<string>, got: Set<string>) => {
    const absent = [...expected].filter((k) => !got.has(k));
    const extra = [...got].filter((k) => !expected.has(k));
    if (absent.length + extra.length > 0)
      throw new Error(
        `${manifest} does not cover the frame's ${what}: ${absent.length} without a line (first ${absent[0] ?? '-'}), ${extra.length} not in the frame (first ${extra[0] ?? '-'}); ${rerun}`,
      );
  };
  mismatch(
    'contents',
    new Set(selected.map(([sha]) => sha)),
    new Set(artifacts.keys()),
  );
  mismatch('repositories', needed, new Set(repos.keys()));

  const intact = new Map<string, string>();
  for (const sha of [...artifacts.keys()].sort()) {
    if (artifacts.get(sha)![1] !== 'intact') continue;
    const file = join(blobs, sha.slice(0, 2), sha);
    if (!existsSync(file))
      throw new Error(`the intact blob ${sha} is missing; ${rerun}`);
    if (sha1(readFileSync(file)) !== sha)
      throw new Error(
        `the blob ${sha} does not hash to its name; ${rerun} to fetch it again`,
      );
    intact.set(sha, file);
  }
  const placeholders = selected.filter(([sha, copies]) =>
    isPlaceholder(sha, copies),
  );
  const count = (lines: Map<string, string[]>, at: number, s: string) =>
    [...lines.values()].filter((c) => c[at] === s).length;
  return {
    record,
    selected,
    intact,
    decay: {
      repositories: {
        total: repos.size,
        resolved: count(repos, 3, 'resolved'),
        branchMissing: count(repos, 3, 'branch-missing'),
        unavailable: count(repos, 3, 'unavailable'),
      },
      artifacts: {
        total: artifacts.size - placeholders.length,
        ...Object.fromEntries(
          DECAY_STATUSES.map((s) => [s, count(artifacts, 1, s)]),
        ),
      },
      placeholder: {
        contents: placeholders.length,
        rows: placeholders.reduce((n, [, copies]) => n + copies.length, 0),
      },
    },
  };
}

/**
 * The structural key, computed in-process only for a document the timed CLI
 * already imported; a refused or import-failing document has none and
 * deduplicates by SHA-1 alone.
 */
async function structure(
  xml: string,
  row: { construct?: string; step?: string; category: string },
): Promise<string | null> {
  if (row.construct !== undefined || row.category === 'ALWAYS_FAILS')
    return null;
  if (row.category === 'TOOL_ERROR' && row.step === 'import') return null;
  return structuralKey((await xmlToIr(xml)).processes);
}

export async function run(ctx: { engine?: Engine; args: string[] }) {
  const engine = ctx.engine!;
  const at = ctx.args.indexOf('--manifest');
  if (at >= 0 && ctx.args[at + 1] === undefined)
    throw new Error('--manifest needs a directory');
  const manifest = resolve(
    at >= 0 ? ctx.args[at + 1]! : join(ROOT, 'corpus', 'tuerker'),
  );
  const { source } = acquisition(manifest).frame;
  const frame = await readFrame(
    source.doi ? await ensureFrame() : resolve(ROOT, source.path!),
  );
  const { record, selected, intact, decay } = verifyInputs(
    frame,
    manifest,
    BLOBS,
  );
  const copiesOf = new Map(selected);

  const screening: Record<ScreenReason, number> = {
    empty: 0,
    'no-candidate': 0,
    unparseable: 0,
    'no-executable-process': 0,
    'no-extension-usage': 0,
    prefiltered: 0,
  };
  const prefiltered: { sha: string; xml: string; size: number }[] = [];
  for (const [sha, file] of intact) {
    const xml = readFileSync(file, 'utf8');
    const { reason, size } = await screen(xml);
    screening[reason]++;
    if (reason === 'prefiltered') prefiltered.push({ sha, xml, size: size! });
  }

  const rows: CorpusRow[] = [];
  for (const [i, { sha, xml, size }] of prefiltered.entries()) {
    const key = `corpus/${sha}`;
    process.stderr.write(`[${i + 1}/${prefiltered.length}] ${key}\n`);
    const copies = copiesOf.get(sha)!;
    const base = {
      key,
      copies: copies.length,
      repos: new Set(copies.map((c) => `${c.user}/${c.repo}`)).size,
      size,
      band: sizeBand(size),
    };
    const written = await deploy(engine, xml, key);
    if (!written.deployed) {
      const message = written.error ?? '';
      rows.push({
        ...base,
        ...classify({ kind: 'invalid-input', reason: message }),
        deploysAsWritten: false,
        message,
        structure: null,
      });
      continue;
    }
    const r = await roundTripRow(engine, xml, `${key} rebuilt`, written);
    rows.push({
      ...base,
      deploysAsWritten: true,
      ...r,
      structure: await structure(xml, r),
    });
  }

  return {
    inputs: {
      frame: {
        source,
        sha256: frame.sha256,
        rows: selected.reduce((n, [, copies]) => n + copies.length, 0),
        artifacts: selected.length,
        repositories: new Set(
          selected.flatMap(([, cs]) => cs.map((c) => `${c.user}/${c.repo}`)),
        ).size,
      },
      acquisition: {
        started: record.started,
        finished: record.finished,
        limit: record.limit,
      },
      decay,
      screening,
    },
    rows,
  };
}
