/** Why the app could not use the value of a storage key. */
export interface StorageError {
  /**
   * `read`, `write`, and `remove` name the call that the browser refused.
   * `parse` means stored text that is not JSON, and `shape` means JSON that
   * does not have the expected structure.
   */
  kind: 'read' | 'write' | 'remove' | 'parse' | 'shape';
  key: string;
  /** What was thrown. It can repeat stored text, so never send it to analytics. */
  cause: unknown;
}

/**
 * Nothing in this folder reports an error. The caller decides whether to
 * report, ignore, or throw it.
 */
export type StorageResult<T> =
  { ok: true; value: T } | { ok: false; error: StorageError };

/** Runs `action` and turns what it throws into a StorageError. */
export const attempt = <T>(
  kind: StorageError['kind'],
  key: string,
  action: () => T
): StorageResult<T> => {
  try {
    return { ok: true, value: action() };
  } catch (cause) {
    return { ok: false, error: { kind, key, cause } };
  }
};

/** The value, or throws what the browser threw. */
export const valueOrThrow = <T>(result: StorageResult<T>): T => {
  if (!result.ok) throw result.error.cause;
  return result.value;
};

/** The text under `key`, or null when the key is missing. */
export const readText = (key: string): StorageResult<string | null> =>
  attempt('read', key, () => localStorage.getItem(key));

export const writeText = (key: string, text: string): StorageResult<void> =>
  attempt('write', key, () => localStorage.setItem(key, text));

export const removeKey = (key: string): StorageResult<void> =>
  attempt('remove', key, () => localStorage.removeItem(key));

/** Parses text that was read from `key`. */
export const parseJson = (key: string, text: string): StorageResult<unknown> =>
  attempt('parse', key, () => JSON.parse(text));

/**
 * The JSON value under `key`, whose shape the caller must check, or undefined
 * when the key is missing or empty.
 */
export const readJson = (key: string): StorageResult<unknown> => {
  const text = readText(key);
  if (!text.ok) return text;
  return text.value
    ? parseJson(key, text.value)
    : { ok: true, value: undefined };
};

export const writeJson = (key: string, value: unknown): StorageResult<void> =>
  attempt('write', key, () => localStorage.setItem(key, JSON.stringify(value)));
