import {
  attempt,
  readJson,
  writeJson,
  type StorageResult,
} from '../../shared/storage/browserStorage';
import type { SavedConfig } from './configStorage';
import { DELETED_CONFIGS_STORAGE_KEY } from '../../shared/storage/keys';

interface DeletedConfig extends SavedConfig {
  deletedAt: string;
}

/** What `ergogen:deleted-config` holds. Only `configs` being an array is checked. */
interface DeletedConfigs {
  version?: number;
  configs: DeletedConfig[];
}

const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
const MAX_CONFIGS = 100;

const isDeletedConfigs = (value: unknown): value is DeletedConfigs =>
  typeof value === 'object' &&
  value !== null &&
  'configs' in value &&
  Array.isArray(value.configs);

/** Keeps a copy of a deleted configuration. Changes nothing when it fails. */
export const saveDeletedConfig = (
  config: SavedConfig,
  now: Date
): StorageResult<void> => {
  const stored = readJson(DELETED_CONFIGS_STORAGE_KEY);
  if (!stored.ok) return stored;
  const { version = 1, configs } = isDeletedConfigs(stored.value)
    ? stored.value
    : { configs: [] };
  return writeJson(DELETED_CONFIGS_STORAGE_KEY, {
    version,
    configs: [...configs, { ...config, deletedAt: now.toISOString() }],
  });
};

/**
 * Drops the copies that were deleted more than 90 days ago. If more than 100
 * remain, keeps the 100 with the latest `updatedAt`.
 */
const pruneConfigs = (configs: DeletedConfig[], now: Date): DeletedConfig[] => {
  const recent = configs.filter(
    ({ deletedAt }) =>
      now.getTime() - new Date(deletedAt).getTime() <= MAX_AGE_MS
  );
  if (recent.length <= MAX_CONFIGS) return recent;
  return recent
    .sort(
      (a, b) =>
        new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
    )
    .slice(-MAX_CONFIGS);
};

/** Prunes the stored copies. Changes nothing when it fails. */
export const pruneDeletedConfigs = (now: Date): StorageResult<void> => {
  const stored = readJson(DELETED_CONFIGS_STORAGE_KEY);
  if (!stored.ok) return stored;
  const deleted = stored.value;
  if (!isDeletedConfigs(deleted)) return { ok: true, value: undefined };
  const configs = attempt('shape', DELETED_CONFIGS_STORAGE_KEY, () =>
    pruneConfigs(deleted.configs, now)
  );
  if (!configs.ok) return configs;
  return writeJson(DELETED_CONFIGS_STORAGE_KEY, {
    version: deleted.version || 1,
    configs: configs.value,
  });
};
