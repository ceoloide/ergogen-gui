import { readJson, writeJson } from '../../shared/storage/browserStorage';
import { SETTINGS_STORAGE_KEY } from '../../shared/storage/keys';
import { SETTINGS, type SettingKey, type Settings } from './settingsRegistry';

/** The settings object as it is stored, which can lack a setting. */
type StoredSettings = Record<string, unknown>;

const SETTING_KEYS = Object.keys(SETTINGS) as SettingKey[];

const valueOf = <K extends SettingKey>(
  key: K,
  stored: unknown
): Settings[K] => {
  const setting = SETTINGS[key];
  return 'read' in setting
    ? setting.read()
    : (setting.parse(stored) ?? setting.defaultValue);
};

/**
 * Drops a setting that is not valid, so that its default applies. Keeps each
 * member that it does not know, which a later release may have stored.
 */
const parseStoredSettings = (value: unknown): StoredSettings | undefined => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined;
  }
  const isInvalid = (name: string, member: unknown) =>
    SETTING_KEYS.some(
      (key) => key === name && SETTINGS[key].parse(member) === undefined
    );
  return Object.fromEntries(
    Object.entries(value).filter(([name, member]) => !isInvalid(name, member))
  );
};

/** What a release before the settings object stored, or the defaults. */
const readLegacySettings = (): StoredSettings =>
  Object.fromEntries(
    SETTING_KEYS.flatMap((key) => {
      const { legacyKey } = SETTINGS[key];
      if (!legacyKey) return [];
      const legacy = readJson(legacyKey);
      return [[key, valueOf(key, legacy.ok ? legacy.value : undefined)]];
    })
  );

/**
 * The stored settings, or the defaults. The first visit stores the defaults.
 * Corrupted text stays in storage until the user changes a setting.
 */
const loadStoredSettings = (): StoredSettings => {
  const stored = readJson(SETTINGS_STORAGE_KEY);
  const settings = stored.ok ? parseStoredSettings(stored.value) : undefined;
  if (settings) return settings;
  const defaults = readLegacySettings();
  if (stored.ok && stored.value === undefined) {
    writeJson(SETTINGS_STORAGE_KEY, defaults);
  }
  return defaults;
};

const load = () => {
  const stored = loadStoredSettings();
  const values = Object.fromEntries(
    SETTING_KEYS.map((key) => [key, valueOf(key, stored[key])])
  ) as Settings;
  return { stored, values };
};

let state: ReturnType<typeof load> | undefined;
const listeners = new Set<() => void>();

/** The value of a setting: the same object until the setting changes. */
export const getSetting = <K extends SettingKey>(key: K): Settings[K] => {
  state ??= load();
  return state.values[key];
};

/** Calls `listener` after each change until the returned function is called. */
export const subscribeToSettings = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/**
 * Changes a setting and stores it. A value that is not valid changes nothing.
 * Neither does one that the browser refuses to store, unless another module
 * keeps the setting, as with consent.
 */
export const setSetting = <K extends SettingKey>(
  key: K,
  newValue: Settings[K]
) => {
  const setting = SETTINGS[key];
  const value = setting.parse(newValue);
  if (value === undefined) return;

  state ??= load();
  const isKeptElsewhere = 'write' in setting;
  if (isKeptElsewhere) setting.write(value);
  const stored = { ...state.stored, [key]: value };
  const isStored = writeJson(SETTINGS_STORAGE_KEY, stored).ok;
  if (!isStored && !isKeptElsewhere) return;

  state = {
    stored: isStored ? stored : state.stored,
    values: { ...state.values, [key]: value },
  };
  for (const listener of listeners) listener();
};

/** Forgets the settings, so that the next read loads what is stored. */
export const resetSettings = () => {
  state = undefined;
};
