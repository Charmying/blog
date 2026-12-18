const METADATA_REGEX = /export const metadata = ({[\s\S]*?});/;

/** Reads the object exported as `metadata` at the top of an MDX file. Returns an empty object if there is none. */
export function readMetadata(content: string): Record<string, unknown> {
  const match = content.match(METADATA_REGEX);

  if (!match) return {};

  try {
    return new Function(`'use strict'; return ${match[1]}`)() as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function stripMetadata(content: string): string {
  return content.replace(/^\uFEFF/, "").replace(METADATA_REGEX, "");
}
