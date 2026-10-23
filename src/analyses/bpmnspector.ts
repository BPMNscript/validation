import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { fetchPinned, MIWG } from '../fetch.ts';
import { TOOL_DIR } from '../tool.ts';
import { ROOT } from './inputs.ts';
import { mdTable } from './table.ts';

const exec = promisify(execFile);

const DIR = join(ROOT, '.cache', 'bpmnspector-1.1.0');

const DOWNLOADS = [
  {
    file: 'BPMNspector-fat-1.1.0.jar',
    url: 'https://github.com/uniba-dsg/BPMNspector/releases/download/v1.1.0/BPMNspector-fat-1.1.0.jar',
    algorithm: 'sha256',
    digest: '2bf1b40aabe376327ed641a5494deba602a8715d097d7cffab77d8b69b60a506',
  },
  {
    file: 'jaxb-api-2.3.1.jar',
    url: 'https://repo1.maven.org/maven2/javax/xml/bind/jaxb-api/2.3.1/jaxb-api-2.3.1.jar',
    algorithm: 'sha1',
    digest: '8531ad5ac454cc2deb9d4d32c40c4d7451939b5d',
  },
] as const;

/**
 * BPMNspector 1.1.0 targets Java 8. On a current JDK, `--add-opens` lets its
 * Schematron library reach Xerces, jaxb-api replaces the JAXB API removed in
 * Java 11, and the `jdk.xml` limits (0 is unlimited) lift an XPath operator
 * cap some of its rules exceed.
 */
const JVM_FLAGS = [
  '-Djdk.xml.xpathExprOpLimit=0',
  '-Djdk.xml.xpathExprGrpLimit=0',
  '-Djdk.xml.xpathTotalOpLimit=0',
  '--add-opens=java.xml/com.sun.org.apache.xerces.internal.parsers=ALL-UNNAMED',
  '--add-opens=java.xml/com.sun.org.apache.xerces.internal.jaxp=ALL-UNNAMED',
];

const sum = (algorithm: string, data: Buffer) =>
  createHash(algorithm).update(data).digest('hex');

// A download is verified before it gets its final name, so a partial one is never reused.
async function ensureDownloads(): Promise<void> {
  mkdirSync(DIR, { recursive: true });
  for (const d of DOWNLOADS) {
    const file = join(DIR, d.file);
    if (!existsSync(file)) {
      const res = await fetch(d.url);
      if (!res.ok) throw new Error(`${d.url}: ${res.status}`);
      const part = `${file}.part`;
      writeFileSync(part, Buffer.from(await res.arrayBuffer()));
      const got = sum(d.algorithm, readFileSync(part));
      if (got !== d.digest) {
        rmSync(part);
        throw new Error(
          `${d.url} has ${d.algorithm} ${got}, expected ${d.digest}`,
        );
      }
      renameSync(part, file);
    }
    const actual = sum(d.algorithm, readFileSync(file));
    if (actual !== d.digest)
      throw new Error(
        `${file} has ${d.algorithm} ${actual}, expected ${d.digest}`,
      );
  }
}

export function executableFlags(xml: string): string[] {
  return [...xml.matchAll(/<(?:[\w.-]+:)?process\b[^>]*>/g)].map(
    (m) =>
      /\bisExecutable\s*=\s*["'](true|false)["']/.exec(m[0])?.[1] ?? 'unset',
  );
}

export type Verdict = { valid: boolean; violations: Record<string, number> };

export function parseReport(xml: string): Verdict {
  const valid = /<valid>(true|false)<\/valid>/.exec(xml)?.[1];
  if (valid === undefined) throw new Error('report has no <valid> element');
  const violations: Record<string, number> = {};
  for (const m of xml.matchAll(/<violation\s[^>]*?constraint="([^"]+)"/g))
    violations[m[1]!] = (violations[m[1]!] ?? 0) + 1;
  return { valid: valid === 'true', violations };
}

async function check(dir: string): Promise<Map<string, Verdict>> {
  const scratch = await mkdtemp(join(tmpdir(), 'bpmnspector-'));
  try {
    await exec(
      'java',
      [
        ...JVM_FLAGS,
        '-cp',
        DOWNLOADS.map((d) => join(DIR, d.file)).join(':'),
        'de.uniba.dsg.bpmnspector.BPMNspectorMain',
        dir,
        '-r',
        'ALL',
      ],
      { cwd: scratch, maxBuffer: 256 * 1024 * 1024 },
    );
    const verdicts = new Map<string, Verdict>();
    for (const f of readdirSync(dir)
      .filter((f) => f.endsWith('.bpmn'))
      .sort()) {
      const report = join(scratch, 'reports', `${f}_validation_result.xml`);
      if (!existsSync(report)) throw new Error(`no report for ${f}`);
      verdicts.set(
        f.replace(/\.bpmn$/, ''),
        parseReport(readFileSync(report, 'utf8')),
      );
    }
    return verdicts;
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

const CALLED_ELEMENT = ['REF_EXISTENCE', 'REF_TYPE'];

export function singledOut(verdicts: Map<string, Verdict>) {
  const failing = [...verdicts].filter(([, v]) => !v.valid);
  const has = (v: Verdict, ids: string[]) => ids.some((i) => i in v.violations);
  const named = (pred: (v: Verdict) => boolean) =>
    failing.filter(([, v]) => pred(v)).map(([f]) => f);
  return {
    operationRef: named((v) => has(v, ['EXT.128'])),
    calledElement: named((v) => has(v, CALLED_ELEMENT)),
    union: named((v) => has(v, ['EXT.128', ...CALLED_ELEMENT])),
    remaining: named((v) => !has(v, ['EXT.128', ...CALLED_ELEMENT])),
  };
}

export async function run() {
  await ensureDownloads();
  const java = (await exec('java', ['-version'])).stderr.split('\n')[0]!.trim();
  const sets = [
    ['golden', join(TOOL_DIR, 'tests', 'golden')],
    ['miwg', join(await fetchPinned(MIWG), 'Reference')],
  ] as const;

  const rows: {
    key: string;
    valid: boolean;
    violations: Record<string, number>;
    executable: string[];
  }[] = [];
  const parts = [
    `Tool: BPMNspector 1.1.0 (release jar, sha256 ${DOWNLOADS[0].digest}), with jaxb-api 2.3.1 (sha1 ${DOWNLOADS[1].digest}).`,
    `Java: ${java}.`,
    'Checks: all three rule groups (XSD, references, extensions).',
    'Inputs: the golden files of the pinned BPMNscript checkout and the MIWG reference models.',
    '',
  ];
  for (const [set, dir] of sets) {
    const verdicts = await check(dir);
    const valid = [...verdicts.values()].filter((v) => v.valid).length;
    parts.push(`## ${set}`, '', `Valid: ${valid} of ${verdicts.size}.`, '');
    const byRule = new Map<string, { files: number; violations: number }>();
    for (const [file, v] of verdicts) {
      rows.push({
        key: `${set}/${file}`,
        valid: v.valid,
        violations: v.violations,
        executable: executableFlags(
          readFileSync(join(dir, `${file}.bpmn`), 'utf8'),
        ),
      });
      for (const [rule, n] of Object.entries(v.violations)) {
        const e = byRule.get(rule) ?? { files: 0, violations: 0 };
        byRule.set(rule, { files: e.files + 1, violations: e.violations + n });
      }
    }
    parts.push(
      mdTable(
        ['Rule', 'Files', 'Violations'],
        [...byRule]
          .sort(([a], [b]) => (a < b ? -1 : 1))
          .map(([rule, e]) => [rule, e.files, e.violations]),
        [1, 2],
      ),
    );
    if (set === 'miwg') {
      const validExecutable = rows
        .filter((r) => r.key.startsWith('miwg/') && r.valid)
        .filter((r) => r.executable.includes('true'));
      parts.push(
        `Valid files with an executable process: ${validExecutable.length} of ${valid} (${validExecutable.map((r) => r.key.slice(5)).join(', ')}).`,
        '',
      );
    }
    if (set === 'golden') {
      const s = singledOut(verdicts);
      parts.push(
        mdTable(
          ['Failing files with', 'Files'],
          [
            [
              'EXT.128 (operationRef of a message event definition)',
              s.operationRef.length,
            ],
            [
              'REF_EXISTENCE or REF_TYPE (calledElement)',
              s.calledElement.length,
            ],
            ['either of the two', s.union.length],
            [`neither (${s.remaining.join(', ')})`, s.remaining.length],
          ],
          [1],
        ),
      );
    }
    parts.push(
      mdTable(
        ['File', 'Valid', 'isExecutable', 'Violations'],
        [...verdicts].map(([f, v]) => [
          f,
          v.valid ? 'yes' : 'no',
          [
            ...new Set(
              rows.filter((r) => r.key === `${set}/${f}`)[0]!.executable,
            ),
          ].join(', ') || '-',
          Object.entries(v.violations)
            .sort(([a], [b]) => (a < b ? -1 : 1))
            .map(([k, n]) => `${k} x${n}`)
            .join(', ') || '-',
        ]),
      ),
    );
  }
  return { rows, report: parts.join('\n') };
}
