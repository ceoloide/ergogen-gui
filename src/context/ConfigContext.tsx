import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
} from 'react';
import { trackEvent, initAnalytics } from '../utils/analytics';
import {
  getInjections,
  loadInjections,
  setInjections,
} from '../hooks/injectionStore';
import { useInjectionConflictResolution } from '../hooks/useInjectionConflictResolution';
import { useConfigLoader } from '../hooks/useConfigLoader';
import { useInjections } from '../hooks/useInjections';
import {
  createNewConfig,
  deleteConfig,
  duplicateConfig,
  loadPreview,
  savePreviewConfig,
  selectConfig,
  setAutorouting,
  setConfigInput,
  showAddressError,
} from '../hooks/workspaceActions';
import { messageOf } from '../notifications/notificationQueue';
import { dismiss, notify, showError } from '../notifications/notificationStore';
import { useNotifications } from '../notifications/useNotifications';
import { usePanels } from '../panels/usePanels';
import { useSetting } from '../settings/useSetting';
import { pruneConfigBackups } from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import {
  isConverting,
  isGenerating as isGeneratingIn,
} from '../generation/generationReducer';
import {
  connectGeneration,
  generateNow,
  setGenerating,
  updateGenerationInputs,
} from '../generation/generationStore';
import { useGeneration } from '../generation/useGeneration';
import {
  connectRouting,
  type AutorouterFactory,
} from '../routing/routingStore';
import { useRoutedResults } from '../routing/useRouting';
import { repositoryParameter } from '../utils/repositoryUrl';

import type { ConflictResolutionStrategy } from '../utils/injections';

import { Results } from '../types/results';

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

declare global {
  interface Window {
    ergogen: {
      process: (
        config: unknown,
        debug: boolean,
        logger: (m: string) => void
      ) => unknown;
      inject: (type: string, name: string, value: unknown) => void;
    };
  }
}

/**
 * Props for the ConfigContextProvider component.
 */
type Props = {
  initialInjectionInput?: string[][];
  hashError?: string | null;
  /** Creates the client that routes boards. Tests pass a fake. */
  autorouterFactory?: AutorouterFactory;
  children: React.ReactNode[] | React.ReactNode;
};

/**
 * Defines the shape of the data and functions provided by the ConfigContext.
 */
type ContextProps = {
  setConfigInput: (config: string) => void;
  selectConfig: (id: string | null) => void;
  createNewConfig: (content: string, name?: string) => void;
  duplicateConfig: (id: string) => void;
  deleteConfig: (id: string) => void;
  loadPreview: (config: string) => void;
  savePreviewConfig: () => void;
  injectionInput: string[][] | undefined;
  setInjectionInput: (injections: string[][]) => void;
  generateNow: typeof generateNow;
  error: string | null;
  setError: (message: string | null) => void;
  clearError: () => void;
  deprecationWarning: string | null;
  clearWarning: () => void;
  skippedWarning: string | null;
  clearSkippedWarning: () => void;
  info: string | null;
  setInfo: (message: string | null) => void;
  clearInfo: () => void;
  /** The generated results, with the routed boards among the PCBs. */
  results: Results | null;
  hasRawResults: boolean;
  resultsVersion: number;
  /** Changes the setting. Turning it off stops every job and hides the routed boards. */
  setAutorouting: (enabled: boolean) => void;
  /** Maps the name of each routed board to the name that `results` shows it under. */
  routedExposedNames: Record<string, string>;
  isGenerating: boolean;
  setIsGenerating: typeof setGenerating;
  isJscadConverting: boolean;
  /** An injection from a repository named in the URL that has the name of a saved one. */
  currentConflict: { name: string; type: string } | null;
  handleConflictResolution: (
    action: ConflictResolutionStrategy,
    applyToAllConflicts: boolean
  ) => Promise<void>;
  handleConflictCancel: () => void;
};

/**
 * The main React context for managing Ergogen configuration and results.
 */
const ConfigContext = createContext<ContextProps | null>(null);

// The setters and clear functions of the context, which change the queue of
// src/notifications.
const clearError = () => dismiss('error');
const clearWarning = () => dismiss('deprecationWarning');
const clearSkippedWarning = () => dismiss('skippedWarning');
const setInfo = (message: string | null) => notify('info', message);
const clearInfo = () => dismiss('info');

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
 * The provider component for the ConfigContext.
 * It manages all state related to configuration, injections, settings, and results.
 * It also handles fetching initial config from URL parameters and persisting settings to local storage.
 *
 * @param {Props} props - The props for the component.
 * @returns {JSX.Element} The context provider wrapping the children.
 */
const ConfigContextProvider = ({
  initialInjectionInput,
  hashError,
  autorouterFactory,
  children,
}: Props) => {
  const configInput = useConfigs((state) => state.configInput);

  // Before the first read, and so before the first render of the children.
  useState(() => loadInjections(initialInjectionInput));
  const injectionInput = useInjections();
  const notifications = useNotifications();
  const error = messageOf(notifications, 'error');
  const deprecationWarning = messageOf(notifications, 'deprecationWarning');
  const skippedWarning = messageOf(notifications, 'skippedWarning');
  const info = messageOf(notifications, 'info');
  // The results of the last generation, without routed boards.
  const rawResults = useGeneration((state) => state.results);
  const { results, routedExposedNames } = useRoutedResults(rawResults);
  const resultsVersion = useGeneration((state) => state.resultsVersion);
  const isGenerating = useGeneration(isGeneratingIn);
  const isJscadConverting = useGeneration(isConverting);
  const isWorkerReady = useGeneration((state) => state.isWorkerReady);

  const [debug] = useSetting('debug');
  const [autoGen] = useSetting('autoGen');
  const [autoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [sendUsageMetrics] = useSetting('sendUsageMetrics');

  // Routes with the client of the factory, and stops when the app unmounts.
  useEffect(() => connectRouting(autorouterFactory), [autorouterFactory]);

  // src/index.tsx starts analytics before React renders. This applies a change
  // of the consent.
  useEffect(() => {
    initAnalytics();
  }, [sendUsageMetrics]);

  const showSettings = usePanels((panels) => panels.showSettings);

  const isInitialMountRef = useRef<boolean>(true);

  // Effect to prune deleted configs on load
  useEffect(() => {
    pruneConfigBackups();
  }, []);

  /**
   * Effect to set error from hash fragment decoding if present.
   * This handles errors from initial page load with invalid shared configurations.
   */
  useEffect(() => {
    if (hashError) {
      showError(hashError);
    }
  }, [hashError]);

  // Runs the workers until the app unmounts.
  useEffect(connectGeneration, []);

  const prevSettingsRef = useRef<AppSettings>({
    debug,
    autoGen,
    autoGen3D,
    kicanvasPreview,
    stlPreview,
    autorouting,
    sendUsageMetrics,
  });

  /**
   * Effect to track settings loaded and changes.
   */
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

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevSettingsRef.current = currentSettings;
      trackEvent('settings_loaded', { ...reportedSettings });
    } else {
      const prev = prevSettingsRef.current;
      const changedEntry = (
        Object.keys(currentSettings) as Array<keyof AppSettings>
      ).find((key) => currentSettings[key] !== prev[key]);
      prevSettingsRef.current = currentSettings;

      trackEvent('setting_changed', {
        ...(changedEntry
          ? {
              setting_name: changedEntry,
              setting_value: currentSettings[changedEntry],
            }
          : {}),
        ...reportedSettings,
      });
    }
  }, [
    debug,
    autoGen,
    autoGen3D,
    kicanvasPreview,
    stlPreview,
    autorouting,
    sendUsageMetrics,
  ]);

  // Use the injection conflict resolution hook
  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution,
    handleConflictCancel,
  } = useInjectionConflictResolution(conflictResolutionCallbacks);

  // Use the config loader hook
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
      generatesOnLoad: !hashError && !repositoryParameter(queryParameters),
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
    hashError,
    isWorkerReady,
  ]);

  const contextValue = useMemo(
    () => ({
      setConfigInput,
      selectConfig,
      createNewConfig,
      duplicateConfig,
      deleteConfig,
      loadPreview,
      savePreviewConfig,
      injectionInput,
      setInjectionInput: setInjections,
      generateNow,
      error,
      setError: showError,
      clearError,
      deprecationWarning,
      clearWarning,
      skippedWarning,
      clearSkippedWarning,
      info,
      setInfo,
      clearInfo,
      results,
      hasRawResults: rawResults !== null,
      resultsVersion,
      setAutorouting,
      routedExposedNames,
      isGenerating,
      setIsGenerating: setGenerating,
      isJscadConverting,
      currentConflict,
      handleConflictResolution,
      handleConflictCancel,
    }),
    [
      injectionInput,
      error,
      deprecationWarning,
      skippedWarning,
      info,
      results,
      rawResults,
      resultsVersion,
      routedExposedNames,
      isGenerating,
      isJscadConverting,
      currentConflict,
      handleConflictResolution,
      handleConflictCancel,
    ]
  );

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  );
};

export { ConfigContextProvider };

/**
 * A custom hook to easily consume the ConfigContext.
 * @returns {ContextProps | null} The context value, or null if used outside a provider.
 */
export const useConfigContext = () => useContext(ConfigContext);
