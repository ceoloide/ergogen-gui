import { useSyncExternalStore } from 'react';
import type { ConfigsState } from './configsReducer';
import { getConfigs, subscribeToConfigs } from './configsStore';

/**
 * A part of the configurations, as in `useConfigs(({ configs }) => configs)`.
 * The component renders again only when the selected value changes, so select a
 * member, not a new object.
 */
export const useConfigs = <T>(selector: (state: ConfigsState) => T): T =>
  useSyncExternalStore(subscribeToConfigs, () => selector(getConfigs()));

/**
 * The text in the editor. The component renders again when the editor saves the
 * text, not on each key.
 */
export const useLatestConfigInput = () => {
  useConfigs(({ configInput }) => configInput);
  return getConfigs().realtimeConfigInput;
};
