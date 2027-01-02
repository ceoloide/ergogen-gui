import { notify } from '../../shared/notifications/notificationStore';
import {
  valueOrThrow,
  type StorageError,
  type StorageResult,
} from '../../shared/storage/browserStorage';
import {
  migrateConfigStorage,
  readStoredConfigs,
  readStoredVersion,
  saveStoredConfigs,
  writeMigratedConfigs,
  type SavedConfig,
} from './configStorage';
import { pruneDeletedConfigs, saveDeletedConfig } from './deletedConfigs';
import { trackError, trackEvent } from '../../shared/analytics/analytics';
import {
  configsReducer,
  hydrateConfigs,
  type ConfigsAction,
  type ConfigsState,
  type ConfigsTransition,
} from './configsReducer';

/** What an action did, and what the caller must do in other slices. */
interface ConfigsChange extends ConfigsTransition {
  /**
   * Whether the browser stored the change, or `ok` when it had nothing to
   * store. The app shows a change that the browser refused to store, except a
   * deletion, which then changes nothing.
   */
  stored: StorageResult<void>;
}

const OK: StorageResult<void> = { ok: true, value: undefined };

const reportStorageError = ({ cause }: StorageError) =>
  trackError(
    cause instanceof Error ? cause : String(cause),
    false,
    'config_storage',
    'CONFIG_STORAGE_FAILED'
  );

const reportStorageFailure = (result: StorageResult<unknown>) => {
  if (!result.ok) reportStorageError(result.error);
};

/** `randomUUID` exists only on a page from a secure origin. */
const newId = () =>
  globalThis.crypto?.randomUUID?.() ??
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });

/**
 * Loads the stored configurations, and copies the text of releases that kept
 * one configuration. Throws when the browser refuses, because the app must not
 * go on as if the user had no configurations.
 */
const load = () => {
  const before = valueOrThrow(readStoredConfigs());
  const version = readStoredVersion();
  const { container, stored, readError } = migrateConfigStorage(
    before,
    new Date().toISOString(),
    newId
  );
  if (readError) reportStorageError(readError);
  valueOrThrow(writeMigratedConfigs(before, stored));
  return {
    state: hydrateConfigs(container),
    isFromOlderRelease:
      !version.ok ||
      version.value === 1 ||
      Boolean(before.legacyConfig || before.singleConfig),
  };
};

let loaded: ReturnType<typeof load> | undefined;
const listeners = new Set<() => void>();

const getLoaded = () => (loaded ??= load());

/** The configurations and the document in the editor, as they are now. */
export const getConfigs = (): ConfigsState => getLoaded().state;

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToConfigs = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Stores the configurations in the format of this release. */
const store = ({ configs, activeConfigId }: ConfigsState) =>
  saveStoredConfigs({ version: 2, activeConfigId, configs });

/**
 * Applies an action, stores the result, and keeps a copy of a deleted
 * configuration. The caller must do the rest of the returned change. A component
 * calls the functions of src/app/workspaceActions.ts instead, which do that.
 */
export const dispatchConfigs = (action: ConfigsAction): ConfigsChange => {
  const current = getLoaded();
  const now = new Date();
  const transition = configsReducer(current.state, action, {
    now: now.toISOString(),
    newId,
  });
  const { state, shouldPersist, deletedConfig } = transition;
  if (state === current.state) return { ...transition, stored: OK };

  const stored = shouldPersist ? store(state) : OK;
  if (deletedConfig && !stored.ok) {
    // Keep the configuration, or a later write would store its deletion without
    // a backup and leave its routed boards behind.
    return {
      state: current.state,
      shouldPersist: false,
      shouldResetLineage: false,
      shouldClearResults: false,
      stored,
    };
  }

  loaded = { ...current, state };
  if (deletedConfig) {
    reportStorageFailure(saveDeletedConfig(deletedConfig, now));
  }
  for (const listener of listeners) listener();
  return { ...transition, stored };
};

/** Keeps the text in the editor, which ConfigEditor saves a moment later. */
export const updateRealtimeConfigInput = (config: string) => {
  dispatchConfigs({ type: 'updateRealtimeConfigInput', config });
};

/**
 * Renames a configuration, or shows why it cannot. Returns whether the
 * configuration has the name now.
 */
export const renameConfig = (id: string, name: string): boolean => {
  const { state, shouldPersist, rejection, stored } = dispatchConfigs({
    type: 'renameConfig',
    id,
    name,
  });
  if (rejection === 'emptyName') {
    notify('error', 'Configuration name cannot be empty');
  } else if (rejection === 'duplicateName') {
    notify('error', `A configuration named "${name.trim()}" already exists.`);
  }
  valueOrThrow(stored);
  if (shouldPersist) {
    trackEvent('config_renamed', {
      stored_configs_count: state.configs.length,
    });
  }
  return !rejection;
};

/**
 * Keeps the image of a saved configuration, also while another document is
 * open. The app can draw it again, so a failure to store it is only reported.
 */
export const savePreviewSvg = (id: string, previewSvg: string) =>
  reportStorageFailure(
    dispatchConfigs({ type: 'updatePreviewSvg', id, previewSvg }).stored
  );

/**
 * Stores the configurations of an older release in the format of this one, and
 * returns those without an image, because that release drew none. Does nothing
 * when storage already had this format.
 */
export const upgradeStoredConfigs = (): SavedConfig[] => {
  const { state, isFromOlderRelease } = getLoaded();
  if (!isFromOlderRelease) return [];
  valueOrThrow(store(state));
  loaded = { state, isFromOlderRelease: false };
  return state.configs.filter(({ previewSvg }) => !previewSvg);
};

/** Drops the copies of configurations that the user deleted long ago. */
export const pruneConfigBackups = () =>
  reportStorageFailure(pruneDeletedConfigs(new Date()));

/** Forgets the configurations, so that the next read loads what is stored. */
export const resetConfigs = () => {
  loaded = undefined;
};
