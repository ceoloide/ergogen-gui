import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
} from 'react';
import yaml from 'js-yaml';
import debounce from 'lodash.debounce';
import { createJscadWorker } from '../workers/workerFactory';
import { trackEvent, initAnalytics, trackError } from '../utils/analytics';
import { reportRejection } from '../utils/reportRejection';
import { diagnosticCatalog, type DiagnosticCode } from '../diagnostics/catalog';
import {
  analyzeConfiguration,
  KeyboardAnalyticsPayload,
} from '../utils/configAnalyzer';
import { useInjectionConflictResolution } from '../hooks/useInjectionConflictResolution';
import { useConfigLoader } from '../hooks/useConfigLoader';
import { messageOf } from '../notifications/notificationQueue';
import { dismiss, notify } from '../notifications/notificationStore';
import { useNotifications } from '../notifications/useNotifications';
import { usePanels } from '../panels/usePanels';
import { getSetting, setSetting } from '../settings/settingsStore';
import { useSetting } from '../settings/useSetting';
import type { ConfigsAction } from '../configs/configsReducer';
import {
  dispatchConfigs,
  getConfigs,
  pruneConfigBackups,
  upgradeStoredConfigs,
} from '../configs/configsStore';
import { useConfigs } from '../configs/useConfigs';
import {
  isConverting,
  isGenerating as isGeneratingIn,
} from '../generation/generationReducer';
import {
  clearGeneration,
  connectGeneration,
  failConverter,
  finishConversion,
  getErgogenClient,
  getGeneration,
  restartGenerationWorker,
  saveImageOf,
  setGenerating,
  setResultsVersion as changeResultsVersion,
  startConversion,
  startGeneration,
} from '../generation/generationStore';
import { useGeneration } from '../generation/useGeneration';
import {
  connectRouting,
  getRouting,
  loadStoredBoards,
  resetRouting,
  type AutorouterFactory,
} from '../routing/routingStore';
import { useRoutedResults } from '../routing/useRouting';
import { repositoryParameter } from '../utils/repositoryUrl';
import {
  isActiveJscadVersion,
  type ActiveGeneration,
} from '../utils/generationSession';
import type {
  JscadWorkerRequest,
  JscadWorkerResponse,
} from '../workers/jscad.worker.types';
import {
  createVersionedWorkerClient,
  WorkerRequestError,
} from '../workers/workerClient';
import { deleteConfigRoutedPcbs, saveRoutedPcbs } from '../utils/routedStorage';

import { ANALYTICS_DEBOUNCE_DELAY } from './constants';
import type { ConflictResolutionStrategy } from '../utils/injections';
import { valueOrThrow } from '../storage/browserStorage';
import {
  readStoredInjections,
  saveStoredInjections,
} from '../storage/injectionStorage';

import { Results } from '../types/results';

type GenerationEventName = 'generation_completed' | 'generation_failed';

type GenerationEventPayload = Record<
  string,
  string | number | boolean | undefined
>;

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
  // Each of these changes the configurations of src/configs, and then the
  // outputs, the routed boards and the analytics that belong to them.
  setConfigInput: (config: string) => void;
  selectConfig: (id: string | null) => void;
  createNewConfig: (content: string, name?: string) => void;
  duplicateConfig: (id: string) => void;
  deleteConfig: (id: string) => void;
  loadPreview: (config: string) => void;
  savePreviewConfig: () => void;
  injectionInput: string[][] | undefined;
  setInjectionInput: (injections: string[][]) => void;
  processInput: ReturnType<
    typeof debounce<
      (
        textInput: string | undefined,
        injectionInput: string[][] | undefined,
        options?: ProcessOptions
      ) => void
    >
  >;
  generateNow: (
    textInput: string | undefined,
    injectionInput: string[][] | undefined,
    options?: ProcessOptions
  ) => Promise<void>;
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
  setResultsVersion: Dispatch<SetStateAction<number>>;
  /** Changes the setting. Turning it off stops every job and hides the routed boards. */
  setAutorouting: (enabled: boolean) => void;
  /** Maps the name of each routed board to the name that `results` shows it under. */
  routedExposedNames: Record<string, string>;
  isGenerating: boolean;
  setIsGenerating: Dispatch<SetStateAction<boolean>>;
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
 * Options for the `processInput` function.
 */
type ProcessOptions = {
  pointsonly: boolean;
  isManual?: boolean;
  /** Skips the request if it repeats the one behind the current results. */
  skipIfCurrent?: boolean;
};

/**
 * The main React context for managing Ergogen configuration and results.
 */
const ConfigContext = createContext<ContextProps | null>(null);

type JscadClient = ReturnType<
  typeof createVersionedWorkerClient<JscadWorkerRequest, JscadWorkerResponse>
>;

/**
 * Handles a request that got no answer. A cancelled request changes nothing,
 * and the crash handler of the client reports a crash once for the worker.
 */
const ignoreUnanswered = (error: unknown) => {
  if (!(error instanceof WorkerRequestError)) throw error;
};

// The setters and clear functions of the context, which change the queue of
// src/notifications.
const setError = (message: string | null) => notify('error', message);
const clearError = () => dismiss('error');
const clearWarning = () => dismiss('deprecationWarning');
const clearSkippedWarning = () => dismiss('skippedWarning');
const setInfo = (message: string | null) => notify('info', message);
const clearInfo = () => dismiss('info');

// The setters of the context that change the store of src/generation.
const setIsGenerating: ContextProps['setIsGenerating'] = (update) =>
  setGenerating(
    typeof update === 'function'
      ? update(isGeneratingIn(getGeneration()))
      : update
  );
const setResultsVersion: ContextProps['setResultsVersion'] = (update) =>
  changeResultsVersion(
    typeof update === 'function'
      ? update(getGeneration().resultsVersion)
      : update
  );

/** Changes the setting, and shows or drops the routed boards. */
const setAutorouting = (enabled: boolean) => {
  setSetting('autorouting', enabled);
  if (enabled) loadStoredBoards();
  else resetRouting();
};

/**
 * Shows an error about a repository in the page address that the app cannot
 * load. A generation cannot fix the address, so the message stays on screen
 * until the user closes it.
 */
const showAddressError = (message: string) =>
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

  const lastTrackedConfigIdRef = useRef<string | undefined>(undefined);
  const pendingAnalyticsRef = useRef<{
    timeoutId: NodeJS.Timeout;
    payload: KeyboardAnalyticsPayload;
    configId: string;
  } | null>(null);

  /**
   * The latest generation outcome waiting out the debounce. A newer outcome
   * replaces it, so a transient syntax error is dropped once compilation
   * succeeds again. Keyboard lineage below uses its own, separate debounce.
   */
  const pendingGenerationEventRef = useRef<{
    name: GenerationEventName;
    payload: GenerationEventPayload;
    timeoutId: NodeJS.Timeout;
  } | null>(null);

  const cancelPendingGenerationEvent = useCallback(() => {
    if (pendingGenerationEventRef.current) {
      clearTimeout(pendingGenerationEventRef.current.timeoutId);
      pendingGenerationEventRef.current = null;
    }
  }, []);

  /**
   * Sends a pending generation outcome right away. A compilation that already
   * happened is always reported, even when the user moves on within the
   * debounce window.
   */
  const flushPendingGenerationEvent = useCallback(() => {
    const pendingGeneration = pendingGenerationEventRef.current;
    if (pendingGeneration) {
      cancelPendingGenerationEvent();
      trackEvent(pendingGeneration.name, pendingGeneration.payload);
    }
  }, [cancelPendingGenerationEvent]);

  const flushPendingAnalytics = useCallback(() => {
    flushPendingGenerationEvent();
    if (pendingAnalyticsRef.current) {
      const { timeoutId, payload, configId } = pendingAnalyticsRef.current;
      clearTimeout(timeoutId);
      trackEvent('keyboard_generated', payload);
      lastTrackedConfigIdRef.current = configId;
      pendingAnalyticsRef.current = null;
    }
  }, [flushPendingGenerationEvent]);

  /**
   * Starts a new lineage when the user switches, creates, duplicates or
   * deletes a config, or opens a preview. A pending keyboard_generated event
   * belongs to the old lineage and is dropped. A pending generation outcome
   * describes a compilation that already ran, so it is sent instead.
   */
  const resetLineage = useCallback(() => {
    lastTrackedConfigIdRef.current = undefined;
    flushPendingGenerationEvent();
    if (pendingAnalyticsRef.current) {
      clearTimeout(pendingAnalyticsRef.current.timeoutId);
      pendingAnalyticsRef.current = null;
    }
  }, [flushPendingGenerationEvent]);

  const [injectionInput, setInjectionInputState] = useState(() => {
    const stored = readStoredInjections();
    return (stored.ok && stored.value) || initialInjectionInput;
  });
  // Changes nothing when the browser refuses to store the injections.
  const setInjectionInput = useCallback((injections: string[][]) => {
    if (saveStoredInjections(injections).ok) setInjectionInputState(injections);
  }, []);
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
  const workerReady = useGeneration((state) => state.isWorkerReady);
  const processInputRef = useRef<{ cancel: () => void } | null>(null);

  const clearResults = useCallback(() => {
    processInputRef.current?.cancel();
    clearGeneration();
    resetRouting();
  }, []);

  const [debug] = useSetting('debug');
  const [autoGen] = useSetting('autoGen');
  const [autoGen3D] = useSetting('autoGen3D');
  const [kicanvasPreview] = useSetting('kicanvasPreview');
  const [stlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [sendUsageMetrics] = useSetting('sendUsageMetrics');

  // Routes with the client of the factory, and stops when the app unmounts.
  useEffect(() => connectRouting(autorouterFactory), [autorouterFactory]);

  /**
   * Reports a generation outcome. Explicit (manual) generations and runs with
   * auto-generate off are sent immediately. Auto-generation outcomes wait for
   * edits to settle, and each new outcome replaces the pending one.
   */
  const queueGenerationEvent = useCallback(
    (
      name: GenerationEventName,
      payload: GenerationEventPayload,
      immediate: boolean
    ) => {
      cancelPendingGenerationEvent();
      if (immediate || !getSetting('autoGen')) {
        trackEvent(name, payload);
        return;
      }
      const timeoutId = setTimeout(() => {
        pendingGenerationEventRef.current = null;
        trackEvent(name, payload);
      }, ANALYTICS_DEBOUNCE_DELAY);
      pendingGenerationEventRef.current = { name, payload, timeoutId };
    },
    [cancelPendingGenerationEvent]
  );

  // src/index.tsx starts analytics before React renders. This applies a change
  // of the consent.
  useEffect(() => {
    initAnalytics();
  }, [sendUsageMetrics]);

  const showSettings = usePanels((panels) => panels.showSettings);

  // The client of the STL worker that runs
  const jscadClientRef = useRef<JscadClient | null>(null);
  const jscadWorkerFailedRef = useRef<boolean>(false);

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
      setError(hashError);
    }
  }, [hashError]);

  /**
   * Handles the answer of the JSCAD worker for the outputs of a generation.
   */
  const handleJscadAnswer = useCallback(
    (configVersion: number, response: JscadWorkerResponse) => {
      if (!isActiveJscadVersion(getGeneration(), configVersion)) {
        return;
      }

      if (response.type === 'error') {
        trackError(
          response.error || 'Unknown worker error',
          false,
          'jscad_worker',
          'STL_CONVERSION_FAILED'
        );
        finishConversion(configVersion);
      } else if (response.results) {
        finishConversion(configVersion, response.results);
      }
    },
    []
  );

  const startJscadWorker = useCallback((): JscadClient | null => {
    const worker = createJscadWorker();
    if (!worker) {
      trackError(
        'The browser cannot start a worker',
        false,
        'jscad_worker',
        'STL_WORKER_FAILED'
      );
      return null;
    }
    const client: JscadClient = createVersionedWorkerClient(
      worker,
      (message) => {
        client.dispose();
        jscadClientRef.current = null;
        jscadWorkerFailedRef.current = true;
        failConverter();
        trackError(
          message || 'Worker crash',
          false,
          'jscad_worker',
          'STL_WORKER_FAILED'
        );
      }
    );
    jscadWorkerFailedRef.current = false;
    jscadClientRef.current = client;
    return client;
  }, []);

  /** Reports a generation that failed. */
  const handleFailed = useCallback(
    (generation: ActiveGeneration, code: DiagnosticCode) => {
      queueGenerationEvent(
        'generation_failed',
        {
          error_code: code,
          error_kind: diagnosticCatalog[code].kind,
          stored_configs_count: getConfigs().configs.length,
          trigger: generation.isManual ? 'manual' : 'auto',
        },
        generation.isManual
      );
    },
    [queueGenerationEvent]
  );

  /** Reports the outputs of a generation, and converts their cases to STL. */
  const handleCompleted = useCallback(
    (generation: ActiveGeneration, newResults: Results, duration: number) => {
      queueGenerationEvent(
        'generation_completed',
        {
          duration_ms: Math.round(duration),
          points_count: newResults.points
            ? Object.keys(newResults.points).length
            : 0,
          pcbs_count: newResults.pcbs ? Object.keys(newResults.pcbs).length : 0,
          cases_count: newResults.cases
            ? Object.keys(newResults.cases).length
            : 0,
          has_outlines: !!newResults.outlines,
          stored_configs_count: getConfigs().configs.length,
          trigger: generation.isManual ? 'manual' : 'auto',
        },
        generation.isManual
      );

      try {
        const canonicalText = yaml.dump(newResults.canonical || {});
        const pointsText = yaml.dump(newResults.points || {});
        const payload: KeyboardAnalyticsPayload = analyzeConfiguration(
          canonicalText,
          pointsText,
          Math.round(duration),
          lastTrackedConfigIdRef.current
        );

        if (payload.config_id !== lastTrackedConfigIdRef.current) {
          if (pendingAnalyticsRef.current) {
            clearTimeout(pendingAnalyticsRef.current.timeoutId);
          }

          const timeoutId = setTimeout(() => {
            trackEvent('keyboard_generated', payload);
            lastTrackedConfigIdRef.current = payload.config_id;
            pendingAnalyticsRef.current = null;
          }, ANALYTICS_DEBOUNCE_DELAY);

          pendingAnalyticsRef.current = {
            timeoutId,
            payload,
            configId: payload.config_id,
          };
        }
      } catch (err) {
        console.error(
          'Failed to generate keyboard configuration analytics:',
          err
        );
      }

      if (
        getSetting('stlPreview') &&
        newResults.cases &&
        Object.keys(newResults.cases).length > 0
      ) {
        for (const name of Object.keys(newResults.cases)) {
          const caseObj = newResults.cases[name];
          if (caseObj?.jscad) {
            caseObj.stl = undefined;
          }
        }

        const jscadClient =
          jscadClientRef.current ??
          (jscadWorkerFailedRef.current ? startJscadWorker() : null);
        if (jscadClient) {
          const { version } = generation;
          const conversion = jscadClient.request(
            { type: 'batch_jscad_to_stl', results: newResults },
            { configVersion: version }
          );
          startConversion(version, conversion.cancel);
          void conversion.response.then(
            (answer) => handleJscadAnswer(version, answer),
            ignoreUnanswered
          );
        }
      }
    },
    [queueGenerationEvent, startJscadWorker, handleJscadAnswer]
  );

  /**
   * Effect to initialize and terminate workers.
   */
  useEffect(() => {
    const disconnect = connectGeneration();

    if (!jscadClientRef.current) {
      startJscadWorker();
    }

    return () => {
      disconnect();
      jscadClientRef.current?.dispose();
      jscadClientRef.current = null;
    };
  }, [startJscadWorker]);

  // Flush pending analytics on unmount and visibility change to hidden
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushPendingAnalytics();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flushPendingAnalytics);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', flushPendingAnalytics);
      flushPendingAnalytics();
    };
  }, [flushPendingAnalytics]);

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

  /** Generates with the current settings, and reports the outcome. */
  const runGeneration = useCallback(
    async (
      textInput: string | undefined,
      injectionInput: string[][] | undefined,
      options: ProcessOptions = { pointsonly: true }
    ) =>
      startGeneration(
        textInput,
        injectionInput,
        { ...options, debug },
        { onCompleted: handleCompleted, onFailed: handleFailed }
      ),
    [debug, handleCompleted, handleFailed]
  );

  /**
   * A debounced version of runGeneration for auto-generation. It does not
   * repeat the request behind the current results. It does not replace a
   * worker that failed to load, so that error stays until Generate does.
   */
  const processInput = useMemo(
    () =>
      debounce(
        (
          textInput: string | undefined,
          injectionInput: string[][] | undefined,
          options: ProcessOptions = { pointsonly: true }
        ) => {
          if (!getGeneration().isWorkerReady) {
            return;
          }
          // Caught here, because a debounced call returns the promise of the
          // run before it.
          runGeneration(textInput, injectionInput, {
            ...options,
            skipIfCurrent: true,
          }).catch(reportRejection(setError, 'Failed to generate'));
        },
        300
      ),
    [runGeneration]
  );
  processInputRef.current = processInput;

  /**
   * An immediate version for the "Generate" button that cancels any pending auto-generations.
   */
  const generateNow = useCallback(
    async (
      textInput: string | undefined,
      injectionInput: string[][] | undefined,
      options: ProcessOptions = { pointsonly: true }
    ) => {
      processInput.cancel();
      await runGeneration(textInput, injectionInput, options);
    },
    [processInput, runGeneration]
  );

  /**
   * Applies an action to the configurations, and then what it changes outside
   * them: the outputs, the lineage of the analytics, and the routed boards.
   * Throws when the browser refuses to store the configurations.
   */
  const changeConfigs = useCallback(
    (action: ConfigsAction) => {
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
    },
    [resetLineage, clearResults]
  );

  const setConfigInput = useCallback(
    (config: string) => {
      changeConfigs({ type: 'setConfigInput', config });
    },
    [changeConfigs]
  );

  const selectConfig = useCallback(
    (id: string | null) => {
      const { rejection } = changeConfigs({ type: 'selectConfig', id });
      if (id !== null && !rejection) trackConfigEvent('config_selected');
    },
    [changeConfigs]
  );

  const createNewConfig = useCallback(
    (config: string, name?: string) => {
      changeConfigs({ type: 'createNewConfig', config, name });
      trackConfigEvent('config_created');
    },
    [changeConfigs]
  );

  const duplicateConfig = useCallback(
    (id: string) => {
      const { rejection } = changeConfigs({ type: 'duplicateConfig', id });
      if (!rejection) trackConfigEvent('config_duplicated');
    },
    [changeConfigs]
  );

  const deleteConfig = useCallback(
    (id: string) => {
      const { rejection } = changeConfigs({ type: 'deleteConfig', id });
      if (!rejection) trackConfigEvent('config_deleted');
    },
    [changeConfigs]
  );

  const loadPreview = useCallback(
    (config: string) => {
      changeConfigs({ type: 'loadPreview', config });
    },
    [changeConfigs]
  );

  const savePreviewConfig = useCallback(() => {
    changeConfigs({ type: 'savePreviewConfig' });
  }, [changeConfigs]);

  // Memoize callbacks for the conflict resolution hook to prevent unnecessary re-renders
  const conflictResolutionCallbacks = useMemo(
    () => ({
      setInjectionInput,
      setConfigInput,
      generateNow,
      getCurrentInjections: () => injectionInput || [],
      setError,
    }),
    [injectionInput, generateNow, setInjectionInput, setConfigInput]
  );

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
    setError,
    showAddressError,
  });

  // The configuration the load-time generation below is for. Its results set
  // that configuration's preview, so the background preview pass skips it.
  const loadGenerationConfigIdRef = useRef<string | null>(null);

  /**
   * Effect to process the input configuration on the initial load.
   */
  useEffect(() => {
    if (hashError) {
      return;
    }

    if (isConfigLoading) {
      return;
    }

    // With a repository in the address, the loaded config generates when it
    // arrives. A generation here would clear the error of a failed load.
    const queryParameters = new URLSearchParams(window.location.search);
    if (!repositoryParameter(queryParameters) && configInput) {
      loadGenerationConfigIdRef.current = getConfigs().activeConfigId;
      generateNow(configInput, injectionInput, {
        pointsonly: false,
      }).catch(reportRejection(setError, 'Failed to generate'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Runs when loading ends; an edit to the config must not run it again.
  }, [isConfigLoading]);

  // Track previous showSettings value
  const prevShowSettingsRef = useRef<boolean>(showSettings);

  /**
   * Effect to handle transition of showSettings from true to false (settings closed).
   */
  useEffect(() => {
    if (prevShowSettingsRef.current && !showSettings) {
      restartGenerationWorker();

      if (configInput) {
        generateNow(configInput, injectionInput, {
          pointsonly: !autoGen3D,
        }).catch(reportRejection(setError, 'Failed to generate'));
      }
    }
    prevShowSettingsRef.current = showSettings;
  }, [showSettings, configInput, injectionInput, autoGen3D, generateNow]);

  /**
   * Effect to process the input configuration whenever it or the auto-generation settings change.
   */
  useEffect(() => {
    if (injectionInput) valueOrThrow(saveStoredInjections(injectionInput));
    if (autoGen && !showSettings) {
      processInput(configInput, injectionInput, {
        pointsonly: !autoGen3D,
      });
    } else {
      processInput.cancel();
    }
    return () => {
      processInput.cancel();
    };
  }, [
    configInput,
    injectionInput,
    autoGen,
    autoGen3D,
    showSettings,
    processInput,
  ]);

  // Draws in the background the images that an older release did not draw. Each
  // belongs to its saved configuration, so it is kept also when a shared preview
  // or no configuration is open by then.
  useEffect(() => {
    if (!workerReady) return;

    for (const { id, name, config } of upgradeStoredConfigs()) {
      if (id === loadGenerationConfigIdRef.current) continue;
      console.log(`Triggering background preview generation for: ${name}`);
      const preview = getErgogenClient()?.request(
        { type: 'generate', inputConfig: config, options: { debug: true } },
        { requestIdPrefix: `background-preview-${id}-` }
      );
      void preview?.response.then((answer) => {
        if (answer.type === 'error') {
          console.warn(
            `Background generation failed for config ${id}:`,
            answer.error
          );
        } else if (answer.results) {
          saveImageOf(id, answer.results as Results);
        }
      }, ignoreUnanswered);
    }
  }, [workerReady]);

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
      setInjectionInput,
      processInput,
      generateNow,
      error,
      setError,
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
      setResultsVersion,
      setAutorouting,
      routedExposedNames,
      isGenerating,
      setIsGenerating,
      isJscadConverting,
      currentConflict,
      handleConflictResolution,
      handleConflictCancel,
    }),
    [
      setConfigInput,
      selectConfig,
      createNewConfig,
      duplicateConfig,
      deleteConfig,
      loadPreview,
      savePreviewConfig,
      injectionInput,
      setInjectionInput,
      processInput,
      generateNow,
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
