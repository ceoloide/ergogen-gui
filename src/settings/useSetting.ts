import { useCallback, useSyncExternalStore } from 'react';
import type { SettingKey, Settings } from './settingsRegistry';
import { getSetting, setSetting, subscribeToSettings } from './settingsStore';

/**
 * A setting and the function that changes it, as in
 * `const [debug, setDebug] = useSetting('debug')`. The component renders again
 * only when this setting changes.
 */
export const useSetting = <K extends SettingKey>(key: K) => {
  const value = useSyncExternalStore(subscribeToSettings, () =>
    getSetting(key)
  );
  const setValue = useCallback(
    (newValue: Settings[K]) => setSetting(key, newValue),
    [key]
  );
  return [value, setValue] as const;
};
