import {
  attempt,
  parseJson,
  readJson,
  readText,
  removeKey,
  writeJson,
  writeText,
  type StorageError,
  type StorageResult,
} from '../../shared/storage/browserStorage';
import {
  CONFIG_LOCAL_STORAGE_KEY,
  LEGACY_STORAGE_CONFIG_KEY,
  MULTI_CONFIG_STORAGE_KEY,
} from '../../shared/storage/keys';

/** A configuration that the app keeps in storage. */
export interface SavedConfig {
  id: string;
  name: string;
  config: string;
  createdAt: string;
  updatedAt: string;
  previewSvg?: string;
}

/** The stored configurations and the id of the active one. */
export interface MultiConfigContainer {
  version: number;
  activeConfigId: string | null;
  configs: SavedConfig[];
}

/**
 * The text of each storage key that holds configurations, or null when the
 * key is missing.
 */
export interface StoredConfigs {
  /** The text of MULTI_CONFIG_STORAGE_KEY: the container, storage version 1 or 2. */
  multiConfig: string | null;
  /** The text of LEGACY_STORAGE_CONFIG_KEY. */
  legacyConfig: string | null;
  /** The text of CONFIG_LOCAL_STORAGE_KEY. */
  singleConfig: string | null;
}

interface ConfigStorageMigration {
  /** The container that the app loads. */
  container: MultiConfigContainer;
  /** The text of each key after the migration. Write back each one that changed. */
  stored: StoredConfigs;
  /** Why the stored container could not be read, when it could not. */
  readError?: StorageError | undefined;
}

const LEGACY_CONFIG_NAME = 'Legacy Config';
const OLDER_LEGACY_CONFIG_NAME = 'Legacy Config (older)';

const emptyContainer = (): MultiConfigContainer => ({
  version: 2,
  activeConfigId: null,
  configs: [],
});

/** A stored container. Only `version` is checked. */
interface StoredContainer {
  version: number;
  activeConfigId: string | null;
  configs?: (Omit<SavedConfig, 'createdAt' | 'updatedAt'> &
    Partial<Pick<SavedConfig, 'createdAt' | 'updatedAt'>>)[];
}

const isStoredContainer = (value: unknown): value is StoredContainer =>
  typeof value === 'object' &&
  value !== null &&
  'version' in value &&
  typeof value.version === 'number';

/** Storage version 1 kept no timestamps, so a missing one becomes `now`. */
const readContainer = (
  multiConfig: string | null,
  now: string
): Pick<ConfigStorageMigration, 'container' | 'readError'> => {
  if (!multiConfig) return { container: emptyContainer() };
  const parsed = parseJson(MULTI_CONFIG_STORAGE_KEY, multiConfig);
  if (!parsed.ok) {
    return { container: emptyContainer(), readError: parsed.error };
  }
  const stored = parsed.value;
  if (!isStoredContainer(stored)) return { container: emptyContainer() };
  const configs = attempt('shape', MULTI_CONFIG_STORAGE_KEY, () =>
    (stored.configs || []).map((cfg) => ({
      ...cfg,
      createdAt: cfg.createdAt || now,
      updatedAt: cfg.updatedAt || now,
    }))
  );
  if (!configs.ok) {
    return { container: emptyContainer(), readError: configs.error };
  }
  return { container: { ...stored, configs: configs.value } };
};

/** Releases before the container stored the editor text as a JSON string. */
const readLegacyText = (key: string, value: string | null): string => {
  if (value === null) return '';
  const parsed = parseJson(key, value);
  return parsed.ok && typeof parsed.value === 'string' ? parsed.value : value;
};

const isBlank = (text: string) => text.trim() === '';

/**
 * Turns the stored text of the configuration keys into the container that the
 * app loads. The editor text of `singleConfig` is newer, so it becomes the
 * active configuration "Legacy Config" when it is not blank. Otherwise the text
 * of `legacyConfig` does. A `legacyConfig` text that is not blank and differs
 * from the active one becomes "Legacy Config (older)". Each added configuration
 * gets a name that no other configuration has, such as "Legacy Config 2".
 *
 * A stored "Legacy Config" means that an earlier load copied the keys. Then the
 * active configuration stays, and a text that a stored configuration holds is
 * not copied again. Both keys are cleared once each text that is not blank is
 * in a configuration. `newId` gives the id of each added configuration. Applied
 * to its own `stored` result, it returns the same result.
 */
export const migrateConfigStorage = (
  stored: StoredConfigs,
  now: string,
  newId: () => string
): ConfigStorageMigration => {
  const { container, readError } = readContainer(stored.multiConfig, now);
  const legacyText = readLegacyText(
    LEGACY_STORAGE_CONFIG_KEY,
    stored.legacyConfig
  );
  const singleText = readLegacyText(
    CONFIG_LOCAL_STORAGE_KEY,
    stored.singleConfig
  );
  const activeText = isBlank(singleText) ? legacyText : singleText;
  if (isBlank(activeText)) {
    return { container, stored, readError };
  }

  const copiedBefore = container.configs.some(
    (c) => c.name === LEGACY_CONFIG_NAME
  );
  const isSaved = (text: string) =>
    copiedBefore && container.configs.some((c) => c.config === text);
  const names = new Set(container.configs.map((c) => c.name));
  const newConfig = (baseName: string, config: string): SavedConfig => {
    let name = baseName;
    for (let count = 2; names.has(name); count++) {
      name = `${baseName} ${count}`;
    }
    names.add(name);
    return { id: newId(), name, config, createdAt: now, updatedAt: now };
  };
  const added = [
    {
      name: OLDER_LEGACY_CONFIG_NAME,
      text: legacyText === activeText ? '' : legacyText,
    },
    { name: LEGACY_CONFIG_NAME, text: activeText },
  ]
    .filter(({ text }) => !isBlank(text) && !isSaved(text))
    .map(({ name, text }) => newConfig(name, text));

  const withoutLegacyKeys = {
    ...stored,
    legacyConfig: null,
    singleConfig: null,
  };
  const lastAdded = added.at(-1);
  if (!lastAdded) {
    return { container, stored: withoutLegacyKeys, readError };
  }

  const migrated: MultiConfigContainer = {
    version: 2,
    activeConfigId: copiedBefore ? container.activeConfigId : lastAdded.id,
    configs: [...container.configs, ...added],
  };
  return {
    container: migrated,
    stored: { ...withoutLegacyKeys, multiConfig: JSON.stringify(migrated) },
    readError,
  };
};

/** The text of each configuration key. */
export const readStoredConfigs = (): StorageResult<StoredConfigs> => {
  const multiConfig = readText(MULTI_CONFIG_STORAGE_KEY);
  if (!multiConfig.ok) return multiConfig;
  const legacyConfig = readText(LEGACY_STORAGE_CONFIG_KEY);
  if (!legacyConfig.ok) return legacyConfig;
  const singleConfig = readText(CONFIG_LOCAL_STORAGE_KEY);
  if (!singleConfig.ok) return singleConfig;
  return {
    ok: true,
    value: {
      multiConfig: multiConfig.value,
      legacyConfig: legacyConfig.value,
      singleConfig: singleConfig.value,
    },
  };
};

/**
 * Writes back each text that a migration changed. It writes the container
 * first and stops at the first failure, so a legacy key is removed only after
 * its text is stored in the container.
 */
export const writeMigratedConfigs = (
  before: StoredConfigs,
  after: StoredConfigs
): StorageResult<void> => {
  const keys = [
    [MULTI_CONFIG_STORAGE_KEY, 'multiConfig'],
    [LEGACY_STORAGE_CONFIG_KEY, 'legacyConfig'],
    [CONFIG_LOCAL_STORAGE_KEY, 'singleConfig'],
  ] as const;
  for (const [key, field] of keys) {
    const text = after[field];
    if (text === before[field]) continue;
    const written = text === null ? removeKey(key) : writeText(key, text);
    if (!written.ok) return written;
  }
  return { ok: true, value: undefined };
};

/** The version of the stored container, or 1 when there is no container. */
export const readStoredVersion = (): StorageResult<number> => {
  const stored = readJson(MULTI_CONFIG_STORAGE_KEY);
  if (!stored.ok) return stored;
  return {
    ok: true,
    value: isStoredContainer(stored.value) ? stored.value.version : 1,
  };
};

export const saveStoredConfigs = ({
  version,
  activeConfigId,
  configs,
}: MultiConfigContainer): StorageResult<void> =>
  writeJson(MULTI_CONFIG_STORAGE_KEY, { version, activeConfigId, configs });
