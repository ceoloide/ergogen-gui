/**
 * Returns `value`, or fails the test with the name of what is missing. Use it
 * for an index or a key that must exist, so that no assertion reads undefined.
 */
export const defined = <T>(value: T | undefined, name: string): T => {
  if (value === undefined) throw new Error(`Expected ${name}, got undefined`);
  return value;
};
