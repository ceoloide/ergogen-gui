import {
  LEGACY_CONSENT_STORAGE_KEY,
  LEGACY_SETTING_KEY_PREFIX,
} from '../../shared/storage/keys';
import {
  getSendUsageMetricsEnabled,
  setSendUsageMetricsEnabled,
} from '../../shared/analytics/analytics';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  sanitizeAutoroutingSettings,
} from '../../shared/lib/jlcpcbRules';

/** How the app checks and keeps one setting. */
type Setting<T> = {
  /** The setting from any value, or undefined when the value is not valid. */
  parse: (value: unknown) => T | undefined;
  /**
   * The key of its own that an older release kept the setting under. Only a
   * setting that has one is stored on the first visit.
   */
  legacyKey?: string;
} & (
  | { defaultValue: T }
  // Another module keeps the setting, and the stored settings hold a copy.
  | { read: () => T; write: (value: T) => void }
);

const parseBoolean = (value: unknown) =>
  typeof value === 'boolean' ? value : undefined;

/** A switch that a release before the settings object kept under its own key. */
const legacySwitch = (name: string, defaultValue: boolean) => ({
  defaultValue,
  parse: parseBoolean,
  legacyKey: `${LEGACY_SETTING_KEY_PREFIX}${name}`,
});

/**
 * Every setting. To add one, add its line here, such as
 * `showGrid: { defaultValue: false, parse: parseBoolean }`. The settings are
 * stored under these names, so renaming one loses the choice of the user.
 */
const registry = {
  debug: legacySwitch('debug', false),
  autoGen: legacySwitch('autoGen', true),
  autoGen3D: legacySwitch('autoGen3D', true),
  kicanvasPreview: legacySwitch('kicanvasPreview', true),
  stlPreview: legacySwitch('stlPreview', true),
  /** Change it with `setAutorouting` of src/app, which also stops the router. */
  autorouting: legacySwitch('autorouting', false),
  /** Consent, whose stored places and default src/shared/analytics resolves. */
  sendUsageMetrics: {
    read: () => getSendUsageMetricsEnabled(),
    write: (enabled: boolean) => setSendUsageMetricsEnabled(enabled),
    parse: parseBoolean,
    legacyKey: LEGACY_CONSENT_STORAGE_KEY,
  },
  autoroutingSettings: {
    defaultValue: DEFAULT_AUTOROUTING_SETTINGS,
    parse: sanitizeAutoroutingSettings,
  },
};

export type SettingKey = keyof typeof registry;

/** The value of each setting. */
export type Settings = {
  [K in SettingKey]: NonNullable<ReturnType<(typeof registry)[K]['parse']>>;
};

export const SETTINGS: { [K in SettingKey]: Setting<Settings[K]> } = registry;
