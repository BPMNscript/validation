export function mdTable(
  head: string[],
  rows: (string | number)[][],
  right: number[] = [],
): string {
  return [
    `| ${head.join(' | ')} |`,
    `| ${head.map((_, i) => (right.includes(i) ? '---:' : '---')).join(' | ')} |`,
    ...rows.map((r) => `| ${r.join(' | ')} |`),
    '',
  ].join('\n');
}

export const share = (k: number, n: number): string =>
  `${k} (${n === 0 ? '0.0' : ((100 * k) / n).toFixed(1)} %)`;
