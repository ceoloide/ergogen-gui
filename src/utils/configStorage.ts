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
  /** `ergogen:multi-config`: the container, storage version 1 or 2. */
  multiConfig: string | null;
  /** `LOCAL_STORAGE_CONFIG`: editor text of releases from 2022 to October 2025. */
  legacyConfig: string | null;
  /** `ergogen:config`: editor text of releases from October 2025 to July 2026. */
  singleConfig: string | null;
}

interface ConfigStorageMigration {
  /** The container that the app loads. */
  container: MultiConfigContainer;
  /** The text of each key after the migration. Write back each one that changed. */
  stored: StoredConfigs;
  /** Why the stored container could not be read, when it could not. */
  readError?: unknown;
}

const LEGACY_CONFIG_NAME = 'Legacy Config';
const OLDER_LEGACY_CONFIG_NAME = 'Legacy Config (older)';

const emptyContainer = (): MultiConfigContainer => ({
  version: 2,
  activeConfigId: null,
  configs: [],
});

/** Storage version 1 kept no timestamps, so a missing one becomes `now`. */
const readContainer = (
  multiConfig: string | null,
  now: string
): Pick<ConfigStorageMigration, 'container' | 'readError'> => {
  if (!multiConfig) return { container: emptyContainer() };
  try {
    const parsed = JSON.parse(multiConfig);
    if (parsed && typeof parsed.version === 'number') {
      const configs = (parsed.configs || []).map(
        (cfg: Partial<SavedConfig>) => ({
          ...cfg,
          createdAt: cfg.createdAt || now,
          updatedAt: cfg.updatedAt || now,
        })
      );
      return { container: { ...parsed, configs } };
    }
  } catch (error) {
    return { container: emptyContainer(), readError: error };
  }
  return { container: emptyContainer() };
};

/** Releases before the container stored the editor text as a JSON string. */
const readLegacyText = (value: string | null): string => {
  if (value === null) return '';
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    return value;
  }
  return typeof parsed === 'string' ? parsed : value;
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
  const legacyText = readLegacyText(stored.legacyConfig);
  const singleText = readLegacyText(stored.singleConfig);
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
  if (added.length === 0) {
    return { container, stored: withoutLegacyKeys, readError };
  }

  const migrated: MultiConfigContainer = {
    version: 2,
    activeConfigId: copiedBefore
      ? container.activeConfigId
      : added[added.length - 1].id,
    configs: [...container.configs, ...added],
  };
  return {
    container: migrated,
    stored: { ...withoutLegacyKeys, multiConfig: JSON.stringify(migrated) },
    readError,
  };
};
