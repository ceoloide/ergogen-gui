import { useEffect, useRef } from 'react';
import { pruneConfigBackups } from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import {
  connectGeneration,
  generateNow,
  updateGenerationInputs,
} from '../generation/generationStore';
import { useGeneration } from '../generation/useGeneration';
import { showError } from '../notifications/notificationStore';
import { usePanels } from '../panels/usePanels';
import { connectRouting } from '../routing/routingStore';
import { useSetting } from '../settings/useSetting';
import { initAnalytics, trackEvent } from '../utils/analytics';
import { repositoryParameter } from '../utils/repositoryUrl';
import { getInjections, setInjections } from './injectionStore';
import { useConfigLoader } from './useConfigLoader';
import { useInjectionConflictResolution } from './useInjectionConflictResolution';
import { useInjections } from './useInjections';
import { setConfigInput, showAddressError } from './workspaceActions';

/** The settings that analytics reports, never the user's own values. */
interface AppSettings {
  debug: boolean;
  autoGen: boolean;
  autoGen3D: boolean;
  kicanvasPreview: boolean;
  stlPreview: boolean;
  autorouting: boolean;
  sendUsageMetrics: boolean;
}

/** Applies a change of the consent, and reports the settings and each change. */
const useSettingsAnalytics = () => {
  const [debug] = useSetting('debug');
  const [autoGen] = useSetting('autoGen');
  const [autoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [sendUsageMetrics] = useSetting('sendUsageMetrics');
  const reportedRef = useRef<AppSettings | null>(null);

  // src/index.tsx starts analytics before React renders. This applies a change
  // of the consent.
  useEffect(() => {
    initAnalytics();
  }, [sendUsageMetrics]);

  useEffect(() => {
    const currentSettings: AppSettings = {
      debug,
      autoGen,
      autoGen3D,
      kicanvasPreview,
      stlPreview,
      autorouting,
      sendUsageMetrics,
    };
    // sendUsageMetrics is always true on any event that reaches GA, so it
    // is not sent as a parameter (setting_name still records the toggle).
    const { sendUsageMetrics: _alwaysTrue, ...reportedSettings } =
      currentSettings;
    const previous = reportedRef.current;
    reportedRef.current = currentSettings;

    if (!previous) {
      trackEvent('settings_loaded', { ...reportedSettings });
      return;
    }
    const changedEntry = (
      Object.keys(currentSettings) as Array<keyof AppSettings>
    ).find((key) => currentSettings[key] !== previous[key]);
    trackEvent('setting_changed', {
      ...(changedEntry
        ? {
            setting_name: changedEntry,
            setting_value: currentSettings[changedEntry],
          }
        : {}),
      ...reportedSettings,
    });
  }, [
    debug,
    autoGen,
    autoGen3D,
    kicanvasPreview,
    stlPreview,
    autorouting,
    sendUsageMetrics,
  ]);
};

// The same functions for as long as the app runs, because the hooks that get
// them depend on their identity.
const conflictResolutionCallbacks = {
  setInjectionInput: setInjections,
  setConfigInput,
  generateNow,
  getCurrentInjections: () => getInjections() ?? [],
  setError: showError,
};

/**
 * Runs what lives as long as the app: the workers, the autorouter, the
 * generations that start on their own, the settings analytics, and the load of
 * a repository in the page address. Returns the conflict of an injection of
 * that repository with a saved one, and what resolves it.
 *
 * The component that calls it renders again on each change of the
 * configuration, so it must not contain the page.
 *
 * @param shareLinkError - Why the share link in the page address did not load.
 */
export const useAppLifecycle = (shareLinkError: string | null) => {
  const configInput = useConfigs((state) => state.configInput);
  const injectionInput = useInjections();
  const isWorkerReady = useGeneration((state) => state.isWorkerReady);
  const showSettings = usePanels((panels) => panels.showSettings);
  const [debug] = useSetting('debug');
  const [autoGen] = useSetting('autoGen');
  const [autoGen3D] = useSetting('autoGen3D');

  useEffect(() => connectRouting(), []);

  useEffect(() => {
    pruneConfigBackups();
  }, []);

  useEffect(() => {
    if (shareLinkError) showError(shareLinkError);
  }, [shareLinkError]);

  useEffect(connectGeneration, []);

  useSettingsAnalytics();

  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution,
    handleConflictCancel,
  } = useInjectionConflictResolution(conflictResolutionCallbacks);

  const { isLoading: isConfigLoading } = useConfigLoader({
    processInjectionsWithConflictResolution,
    setError: showError,
    showAddressError,
  });

  // Lets src/generation store the injections, and decide what to generate.
  useEffect(() => {
    const queryParameters = new URLSearchParams(window.location.search);
    updateGenerationInputs({
      configInput,
      injectionInput,
      autoGen,
      autoGen3D,
      debug,
      showSettings,
      isConfigLoading,
      // A generation would clear the error of a repository that failed to load.
      generatesOnLoad: !shareLinkError && !repositoryParameter(queryParameters),
      isWorkerReady,
    });
  }, [
    configInput,
    injectionInput,
    autoGen,
    autoGen3D,
    debug,
    showSettings,
    isConfigLoading,
    shareLinkError,
    isWorkerReady,
  ]);

  return { currentConflict, handleConflictResolution, handleConflictCancel };
};
