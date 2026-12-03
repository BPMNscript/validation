import assert from 'node:assert/strict';
import { test } from 'node:test';
import { scan } from './printed-source.ts';

const MARKER = '// unstructured region: hand-repair required';

test('each goto is placed by its innermost context and each marker by its kind', () => {
  const source = [
    'process p {',
    '  start S',
    '  goto A',
    '  if (x) {',
    '    goto B',
    '  }',
    `  ${MARKER} (split 'G' printed as jumps, was parallel)`,
    '  if (true) {',
    '    goto A',
    '  } else {',
    '    goto B',
    '  }',
    '  script A ```groovy',
    'if (x) { goto Z }',
    '```',
    '  if (```groovy',
    'x == 1```) {',
    '    goto B',
    '  }',
    `  ${MARKER} (route into 'Q' left out)`,
    '  subprocess Sub {',
    '    goto A',
    '  }',
    '  user B',
    '  on B: timer("PT1H") {',
    '    goto A',
    '  }',
    '  on B: message("m") {',
    '    on take ```groovy',
    'x```',
    '  } {',
    '    goto A',
    '  }',
    '}',
  ].join('\n');
  assert.deepEqual(scan(source), {
    gotos: [
      'top',
      'block',
      'degraded',
      'degraded',
      'block',
      'top',
      'handler',
      'handler',
    ],
    markers: [{ kind: 'degraded', was: 'parallel' }, { kind: 'dropped' }],
  });
});

test('a source with unbalanced blocks or an unknown marker is refused', () => {
  assert.throws(() => scan('process p {\n  goto A\n'), /unbalanced/);
  assert.throws(() => scan('}\n'), /unbalanced close/);
  assert.throws(
    () => scan(`process p {\n  ${MARKER} (other)\n}`),
    /unknown marker/,
  );
});

test('a degraded marker applies to the next block only, not to a goto after it', () => {
  const source = [
    'process p {',
    `  ${MARKER} (split 'G' printed as jumps, was inclusive)`,
    '  subprocess X {',
    '    goto A',
    '  }',
    '  goto B',
    '}',
  ].join('\n');
  assert.deepEqual(scan(source).gotos, ['degraded', 'top']);
});
