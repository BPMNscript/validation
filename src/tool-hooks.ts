import { pathToFileURL } from 'node:url';

let localDir: string;

export function initialize(dir: string): void {
  localDir = dir;
}

const PINNED_IMPORT = /^(?:\.\.\/)+\.tool\/bpmnscript\/(.*)$/;

/**
 * Sources import the pinned checkout by a relative path. This sends those
 * imports to the local checkout, which resolves its own dependencies from there.
 */
export function resolve(
  specifier: string,
  context: unknown,
  next: (specifier: string, context: unknown) => unknown,
): unknown {
  const rest = PINNED_IMPORT.exec(specifier)?.[1];
  return next(
    rest === undefined ? specifier : pathToFileURL(`${localDir}/${rest}`).href,
    context,
  );
}
