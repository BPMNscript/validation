import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { measure } from './notation.ts';
import { compile } from './purposive.ts';

const billing =
  'process billing {\n  start Requested\n  user Charge\n  end Paid\n}\n';
const orders =
  'process orders {\n  start Placed\n  call Bill(process: "billing", binding: deployment)\n  end Shipped\n}\n';

test('a program is measured against its compiled XML without the diagram and the collaboration that frames its pools', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'notation-'));
  try {
    const rows: [string, string, { source: number; xml: number }][] = [
      ['one process', billing, { source: 47, xml: 1059 }],
      ['two processes', `${orders}\n${billing}`, { source: 129, xml: 1718 }],
    ];
    const seen = [];
    for (const [title, source] of rows) {
      const file = join(dir, `${seen.length}.bpmnscript`);
      await writeFile(file, source);
      const compiled = await compile(file, await mkdtemp(join(dir, 'w-')));
      if ('error' in compiled) assert.fail(`${title}: ${compiled.error}`);
      seen.push([title, measure(source, compiled.xml)]);
    }
    assert.deepEqual(
      seen,
      rows.map(([title, , expected]) => [title, expected]),
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
