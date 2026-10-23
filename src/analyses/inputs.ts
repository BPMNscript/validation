import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const ROOT = resolve(import.meta.dirname, '..', '..');

export const corpusBlob = (sha: string): string =>
  join(ROOT, '.cache', 'corpus', 'blobs', sha.slice(0, 2), sha);

export const readResults = (stage: string): Record<string, any>[] =>
  readFileSync(join(ROOT, 'results', stage, 'results.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l));
