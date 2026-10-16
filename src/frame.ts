import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';

const FRAME_FILE = join(
  resolve(import.meta.dirname, '..', '.cache', 'frame'),
  'bpmn-artifacts.jsonl',
);

/**
 * The sampling frame: the BPMN link list of Türker et al. (Zenodo, CC-BY-4.0). The DOI names this
 * version only. `md5` is the checksum Zenodo publishes; `sha256` is what is verified before use.
 */
export const FRAME = {
  doi: '10.5281/zenodo.5903352',
  version: '2.0.0',
  url: 'https://zenodo.org/records/5903352/files/bpmn-artifacts.jsonl?download=1',
  bytes: 67028507,
  md5: '2c242a51069991c0b456e9d61f6c87d1',
  sha256: 'b784daf986b3885b03c47ba9c0445da8ce090ff3d221ad79f8e901b1691cf5cb',
} as const;

/** SHA-1 of empty content, which the frame gives to rows that name no file. */
const EMPTY_SHA1 = 'da39a3ee5e6b4b0d3255bfef95601890afd80709';

/** Whether a distinct content is the frame's placeholder: the empty content, only ever at path `-`. */
export const isPlaceholder = (sha1: string, copies: readonly FrameRow[]) =>
  sha1 === EMPTY_SHA1 && copies.every((c) => c.path === '-');

/** One link of the frame. `index` is the 0-based line number. The sha1 hashes the file content, not the git blob. */
export interface FrameRow {
  index: number;
  user: string;
  repo: string;
  branch: string;
  path: string;
  sha1: string;
}

export interface Frame {
  sha256: string;
  rows: FrameRow[];
  /** Distinct SHA-1 -> its copies in frame order, keyed in order of first appearance. */
  artifacts: Map<string, FrameRow[]>;
}

const sha256 = (data: Buffer): string =>
  createHash('sha256').update(data).digest('hex');

function check(data: Buffer, where: string): void {
  const digest = sha256(data);
  if (data.length !== FRAME.bytes || digest !== FRAME.sha256)
    throw new Error(
      `${where} does not match the pinned frame: expected ${FRAME.bytes} bytes and sha256 ${FRAME.sha256}, got ${data.length} bytes and ${digest}`,
    );
}

/**
 * Returns the path of the verified frame in `.cache/frame/`, downloading it on first use. A cached
 * file is re-verified and never replaced; a mismatch throws and deletes nothing.
 */
export async function ensureFrame(): Promise<string> {
  if (existsSync(FRAME_FILE)) {
    check(readFileSync(FRAME_FILE), FRAME_FILE);
    return FRAME_FILE;
  }
  // Zenodo answers 403 to Node's default `node` user agent.
  const res = await fetch(FRAME.url, {
    headers: { 'user-agent': 'bpmnscript-validation' },
  });
  if (!res.ok) throw new Error(`${FRAME.url}: HTTP ${res.status}`);
  const data = Buffer.from(await res.arrayBuffer());
  check(data, FRAME.url);
  mkdirSync(join(FRAME_FILE, '..'), { recursive: true });
  // A temp file and rename keep an interrupted write from looking like a cached frame.
  const tmp = `${FRAME_FILE}.${process.pid}.tmp`;
  writeFileSync(tmp, data);
  renameSync(tmp, FRAME_FILE);
  return FRAME_FILE;
}

/** Reads a frame in the pinned row format; any line that is not `[id, user, repo, branch, path, sha1]` stops the read. */
export async function readFrame(path: string): Promise<Frame> {
  const data = readFileSync(path);
  const lines = data.toString('utf8').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const rows: FrameRow[] = [];
  const artifacts = new Map<string, FrameRow[]>();
  lines.forEach((line, index) => {
    let v: unknown;
    try {
      v = JSON.parse(line);
    } catch {
      v = undefined;
    }
    if (
      !Array.isArray(v) ||
      v.length !== 6 ||
      !v.every((x) => typeof x === 'string') ||
      !/^[0-9a-f]{40}$/.test(v[5])
    )
      throw new Error(
        `${path}: line ${index + 1} is not [id, user, repo, branch, path, sha1] with a 40-hex sha1`,
      );
    const row: FrameRow = {
      index,
      user: v[1],
      repo: v[2],
      branch: v[3],
      path: v[4],
      sha1: v[5],
    };
    rows.push(row);
    const copies = artifacts.get(row.sha1);
    if (copies) copies.push(row);
    else artifacts.set(row.sha1, [row]);
  });
  return { sha256: sha256(data), rows, artifacts };
}
