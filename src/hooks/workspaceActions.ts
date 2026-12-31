import type { ConfigsAction } from '../configs/configsReducer';
import { dispatchConfigs, getConfigs } from '../configs/configsStore';
import { resetLineage } from '../generation/generationAnalytics';
import { clearGeneration } from '../generation/generationStore';
import { notify } from '../notifications/notificationStore';
import {
  getRouting,
  loadStoredBoards,
  resetRouting,
} from '../routing/routingStore';
import { setSetting } from '../settings/settingsStore';
import { valueOrThrow } from '../storage/browserStorage';
import { trackEvent } from '../utils/analytics';
import { deleteConfigRoutedPcbs, saveRoutedPcbs } from '../utils/routedStorage';

// Each of these changes one slice, and then the others that depend on it.

/** Drops the outputs of the last document, and its routed boards. */
const clearResults = () => {
  clearGeneration();
  resetRouting();
};

/** Changes the setting, and shows or drops the routed boards. */
export const setAutorouting = (enabled: boolean) => {
  setSetting('autorouting', enabled);
  if (enabled) loadStoredBoards();
  else resetRouting();
};

/**
 * Shows an error about a repository in the page address that the app cannot
 * load. A generation cannot fix the address, so the message stays on screen
 * until the user closes it.
 */
export const showAddressError = (message: string) =>
  notify('error', message, { sticky: true });

/** Reports a change of the list of configurations, with their new count. */
const trackConfigEvent = (
  name:
    | 'config_selected'
    | 'config_created'
    | 'config_duplicated'
    | 'config_deleted'
) => trackEvent(name, { stored_configs_count: getConfigs().configs.length });

/**
 * Applies an action to the configurations, and then what it changes outside
 * them: the outputs, the lineage of the analytics, and the routed boards.
 * Throws when the browser refuses to store the configurations.
 */
const changeConfigs = (action: ConfigsAction) => {
  const change = dispatchConfigs(action);
  if (change.shouldResetLineage) resetLineage();
  if (change.shouldClearResults) clearResults();
  valueOrThrow(change.stored);

  const { createdId, isSavedPreview, deletedConfig } = change;
  const { routedPcbs } = getRouting();
  if (createdId && isSavedPreview && Object.keys(routedPcbs).length) {
    void saveRoutedPcbs(createdId, routedPcbs);
  }
  if (deletedConfig) void deleteConfigRoutedPcbs(deletedConfig.id);
  return change;
};

export const setConfigInput = (config: string) => {
  changeConfigs({ type: 'setConfigInput', config });
};

/** Opens a saved configuration, or an empty editor with `null`. */
export const selectConfig = (id: string | null) => {
  const { rejection } = changeConfigs({ type: 'selectConfig', id });
  if (id !== null && !rejection) trackConfigEvent('config_selected');
};

export const createNewConfig = (config: string, name?: string) => {
  changeConfigs({ type: 'createNewConfig', config, name });
  trackConfigEvent('config_created');
};

export const duplicateConfig = (id: string) => {
  const { rejection } = changeConfigs({ type: 'duplicateConfig', id });
  if (!rejection) trackConfigEvent('config_duplicated');
};

export const deleteConfig = (id: string) => {
  const { rejection } = changeConfigs({ type: 'deleteConfig', id });
  if (!rejection) trackConfigEvent('config_deleted');
};

/** Opens a shared configuration, which the app does not save yet. */
export const loadPreview = (config: string) => {
  changeConfigs({ type: 'loadPreview', config });
};

export const savePreviewConfig = () => {
  changeConfigs({ type: 'savePreviewConfig' });
};
