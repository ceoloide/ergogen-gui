import {
  readJson,
  writeJson,
  type StorageResult,
} from '../../shared/storage/browserStorage';
import { INJECTIONS_STORAGE_KEY } from '../../shared/storage/keys';

/**
 * The stored custom footprints and templates, each as `[type, name, content]`,
 * or undefined when none were stored. Only the list being an array is checked,
 * so the caller must check each entry.
 */
export const readStoredInjections = (): StorageResult<
  string[][] | undefined
> => {
  const stored = readJson(INJECTIONS_STORAGE_KEY);
  if (!stored.ok) return stored;
  const { value } = stored;
  if (value === undefined || Array.isArray(value)) return { ok: true, value };
  return {
    ok: false,
    error: {
      kind: 'shape',
      key: INJECTIONS_STORAGE_KEY,
      cause: new TypeError('The stored injections are not an array.'),
    },
  };
};

export const saveStoredInjections = (
  injections: string[][]
): StorageResult<void> => writeJson(INJECTIONS_STORAGE_KEY, injections);
