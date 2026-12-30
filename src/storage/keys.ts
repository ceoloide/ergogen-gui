/**
 * The localStorage keys of the app. Browsers of existing users hold data under
 * these names, so renaming one loses that data.
 */

/** Editor text of releases from October 2025 to July 2026. */
export const CONFIG_LOCAL_STORAGE_KEY = 'ergogen:config';
/** The container of the saved configurations. */
export const MULTI_CONFIG_STORAGE_KEY = 'ergogen:multi-config';
/** Editor text of releases from 2022 to October 2025. */
export const LEGACY_STORAGE_CONFIG_KEY = 'LOCAL_STORAGE_CONFIG';
/** Copies of deleted configurations. */
export const DELETED_CONFIGS_STORAGE_KEY = 'ergogen:deleted-config';
export const SETTINGS_STORAGE_KEY = 'ergogen:settings';
/** Before the settings object, each setting had a key of its own: this and its name. */
export const LEGACY_SETTING_KEY_PREFIX = 'ergogen:config:';
/** Written only when the user explicitly toggles "Send Usage Metrics". */
export const CONSENT_STORAGE_KEY = 'ergogen:consent:sendUsageMetrics';
export const LEGACY_CONSENT_STORAGE_KEY = 'ergogen:config:sendUsageMetrics';
export const INJECTIONS_STORAGE_KEY = 'ergogen:injection';
