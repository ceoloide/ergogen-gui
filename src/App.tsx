import { useEffect, useState, useRef, useCallback } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';

import Ergogen from './Ergogen';
import Welcome from './pages/Welcome';
import Header from './organisms/Header';
import LoadingBar from './atoms/LoadingBar';
import Banners from './organisms/Banners';
import SideNavigation from './molecules/SideNavigation';
import {
  ConfigContextProvider,
  useConfigContext,
} from './context/ConfigContext';
import { getConfigs } from './configs/configsStore';
import { useConfigs } from './configs/useConfigs';
import { isGenerating } from './generation/generationReducer';
import { generateNow } from './generation/generationStore';
import { useGeneration } from './generation/useGeneration';
import { getInjections, setInjections } from './hooks/injectionStore';
import { useInjections } from './hooks/useInjections';
import { loadPreview } from './hooks/workspaceActions';
import { showError } from './notifications/notificationStore';
import { useRouting } from './routing/useRouting';
import { setPanels } from './panels/panelStore';
import { usePanels } from './panels/usePanels';
import { useSetting } from './settings/useSetting';
import { getConfigFromHash, type ShareableConfig } from './utils/share';
import ConflictResolutionDialog from './molecules/ConflictResolutionDialog';
import { useInjectionConflictResolution } from './hooks/useInjectionConflictResolution';
import BulkDownloadDialog from './molecules/BulkDownloadDialog';
import { trackError, trackEvent } from './utils/analytics';
import { reportRejection } from './utils/reportRejection';
import { saveStoredInjections } from './storage/injectionStorage';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import { installedEngineVersion } from './utils/engineRequirements';
import { GUI_VERSION } from './utils/guiVersion';
import {
  parseVersion,
  compareVersions,
  getSemverFromErgogenVersion,
  isCustomErgogenVersion,
  getFullErgogenVersion,
  getErgogenVersionInfo,
} from './utils/version';
import ShareVersionCompatibilityDialog, {
  VersionCompatibilityReport,
} from './molecules/ShareVersionCompatibilityDialog';

// Module-level variable to persist hash result across React StrictMode remounts
// React StrictMode in dev mode intentionally remounts components, which resets refs
let cachedHashResult: ReturnType<typeof getConfigFromHash> | null = null;
let hashHasBeenRead = false;

const reportShareLinkError = (message: string) =>
  trackError(message, false, 'share_link', 'SHARE_LINK_INVALID');

const App = () => {
  // Synchronously get the initial value to avoid race conditions on first render.

  // Store hash result in a module-level variable so it persists across StrictMode remounts
  // React StrictMode causes components to unmount/remount, which resets refs
  if (!hashHasBeenRead) {
    // Only read hash once, ever (persists across StrictMode remounts)
    cachedHashResult = getConfigFromHash();
    hashHasBeenRead = true;
    if (cachedHashResult && !cachedHashResult.success) {
      reportShareLinkError(cachedHashResult.message);
    }
  }
  const hashResult = cachedHashResult;

  const initialInjectionInput: string[][] = [];
  let hashError: string | null = null;
  const initialSharedConfig = hashResult?.success ? hashResult.config : null;

  // ConfigContextProvider starts the Ergogen worker in its mount effect, and
  // React runs the effects of a child before those of its parent. This effect
  // hands the shared config to AppContent after the worker has started, so
  // that AppContent can generate it.
  const [pendingSharedConfig, setPendingSharedConfig] =
    useState<ShareableConfig | null>(null);
  useEffect(() => {
    setPendingSharedConfig(initialSharedConfig);
  }, [initialSharedConfig]);

  if (hashResult) {
    if (hashResult.success) {
      // Clear the hash fragment after reading it
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    } else {
      // Store error message to display after ConfigContext is available
      hashError = hashResult.message;
      // Clear the hash fragment to prevent retrying on navigation
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }

  return (
    <ConfigContextProvider
      initialInjectionInput={initialInjectionInput}
      hashError={hashError}
    >
      <AppContent
        hasInitialSharedConfig={initialSharedConfig !== null}
        pendingSharedConfig={pendingSharedConfig}
      />
    </ConfigContextProvider>
  );
};

/**
 * Top-level service worker registration. Placed here so it runs once when the
 * App component first mounts. The `onUpdate` callback stores a reference to
 * the waiting registration so the Header chip can trigger activation.
 *
 * **Dev testing**: add `?force_update` to the URL to immediately show the
 * update chip without needing a deployed SW update (e.g. `/?force_update`).
 * Clicking the chip will simply reload the page.
 */
export function useServiceWorkerUpdate(): (() => void) | undefined {
  const [waitingRegistration, setWaitingRegistration] =
    useState<ServiceWorkerRegistration | null>(null);
  const isUpdatingRef = useRef(false);

  // Development helper: ?force_update in the URL immediately shows the chip.
  const isForceUpdate = new URLSearchParams(window.location.search).has(
    'force_update'
  );

  useEffect(() => {
    serviceWorkerRegistration.register({
      onUpdate: (registration) => {
        setWaitingRegistration(registration);
      },
    });
  }, []);

  if (isForceUpdate) {
    return () => {
      console.log(
        '[SW] Force-update triggered via ?force_update URL parameter.'
      );
      window.location.reload();
    };
  }

  if (!waitingRegistration) return undefined;

  return () => {
    if (isUpdatingRef.current) return;
    isUpdatingRef.current = true;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if ('serviceWorker' in navigator) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          window.location.reload();
        }
      });
    }

    // Signal the waiting service worker to skip the waiting phase and activate.
    const worker = waitingRegistration.waiting;
    if (worker) {
      worker.postMessage({ type: 'SKIP_WAITING' });
      // Safety fallback: if controllerchange doesn't trigger a reload within 1 second, reload anyway.
      timeoutId = setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      // Fallback: reload immediately if there is no waiting worker
      window.location.reload();
    }
  };
}

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

/**
 * Custom hook to manage the PWA installation event.
 * Captures the 'beforeinstallprompt' event and exposes an install trigger.
 * Gated behind the `?force_install` URL query parameter.
 */
export interface PwaState {
  onInstall: () => void;
  isAvailable: boolean;
  isInstalled: boolean;
  isInstalling: boolean;
}

function usePwaInstallPrompt(): PwaState {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalling, setIsInstalling] = useState(false);
  const isInstallingRef = useRef(false);
  const [isInstalled, setIsInstalled] = useState(false);

  // Check if ?force_install is present in the URL query string
  const isForceInstall = new URLSearchParams(window.location.search).has(
    'force_install'
  );

  useEffect(() => {
    const checkIsInstalled = () => {
      const isStandalone =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(display-mode: standalone)').matches;
      const isIOSStandalone =
        (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
      setIsInstalled(isStandalone || isIOSStandalone);
    };

    checkIsInstalled();

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      console.log('[PWA] beforeinstallprompt event fired and captured.');
    };

    const handleAppInstalled = () => {
      console.log('[PWA] appinstalled event fired.');
      setIsInstalled(true);
      isInstallingRef.current = false;
      setIsInstalling(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const isAvailable = !!deferredPrompt || isForceInstall;

  const onInstall = () => {
    if (isInstallingRef.current) return;
    trackEvent('pwa_install_click');
    isInstallingRef.current = true;
    setIsInstalling(true);
    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      void Promise.resolve()
        .then(() => promptEvent.prompt())
        .then(() => promptEvent.userChoice)
        .then((choiceResult: { outcome: string }) => {
          if (choiceResult.outcome === 'accepted') {
            console.log('[PWA] User accepted the install prompt');
            trackEvent('pwa_install_accepted');
            setIsInstalled(true);
          } else {
            console.log('[PWA] User dismissed the install prompt');
            trackEvent('pwa_install_dismissed');
          }
        })
        .catch(() => {
          // Recover cleanly if prompt() or userChoice rejects.
        })
        .finally(() => {
          isInstallingRef.current = false;
          setIsInstalling(false);
          setDeferredPrompt(null);
        });
    } else {
      console.log(
        '[PWA] Install prompt triggered (deferredPrompt is not available on this device/browser)'
      );
      alert(
        'PWA installation is not supported by this browser or is restricted on this device. If you are on iOS/iPadOS, please open this site in Safari and select "Add to Home Screen" from the Share menu.'
      );
      isInstallingRef.current = false;
      setIsInstalling(false);
    }
  };

  return {
    onInstall,
    isAvailable,
    isInstalled,
    isInstalling,
  };
}

/**
 * The page, inside the provider that runs the workers and loads a repository.
 */
const AppContent = ({
  hasInitialSharedConfig,
  pendingSharedConfig,
}: {
  hasInitialSharedConfig: boolean;
  pendingSharedConfig: ShareableConfig | null;
}) => {
  const hasConfigInput = useConfigs((state) => state.configInput !== '');
  const location = useLocation();
  const onUpdate = useServiceWorkerUpdate();
  const pwaState = usePwaInstallPrompt();

  useEffect(() => {
    // trackEvent() attaches the current page_location with the query string
    // and hash removed, so shared payloads and repository URLs never leak.
    trackEvent('page_view', {
      page_path: location.pathname,
      stored_configs_count: getConfigs().configs.length,
    });
  }, [location.pathname]);

  // Track if we've already processed the initial pending shared config
  const hasProcessedInitialSharedConfig = useRef(false);
  // The ref stops the second effect run of StrictMode. The state holds the
  // route / from the first render until the effect below has processed the
  // shared config, which App passes only after its first commit.
  const [initialSharedConfigPending, setInitialSharedConfigPending] = useState(
    hasInitialSharedConfig
  );

  // Use the injection conflict resolution hook
  const {
    currentConflict,
    processInjectionsWithConflictResolution,
    handleConflictResolution,
    handleConflictCancel,
  } = useInjectionConflictResolution({
    setInjectionInput: setInjections,
    setConfigInput: loadPreview,
    generateNow,
    getCurrentInjections: () => getInjections() ?? [],
    onComplete: async (_config, injections) => {
      // Store merged result in browser storage to persist.
      // Do not call loadPreview() again here: setConfigInput already loaded
      // the preview before generateNow(), and calling it again would call
      // clearResults() and invalidate the in-flight generation session.
      const saved = saveStoredInjections(injections);
      if (!saved.ok) throw saved.error.cause;
    },
    setError: showError,
  });

  const [sharedConfigToConfirm, setSharedConfigToConfirm] = useState<{
    config: string;
    injections?: string[][] | undefined;
    report: VersionCompatibilityReport;
  } | null>(null);

  const checkVersionCompatibility = (
    sharedGui?: string,
    sharedErgogen?: string
  ): VersionCompatibilityReport => {
    const currentGui = GUI_VERSION;
    const currentErgogen = getFullErgogenVersion(
      import.meta.env.VITE_ERGOGEN_VERSION
    );

    let isCompatible = true;
    let guiWarning: VersionCompatibilityReport['guiWarning'];
    let ergogenWarning: VersionCompatibilityReport['ergogenWarning'];
    let customErgogenWarning: VersionCompatibilityReport['customErgogenWarning'];

    // 1. Check GUI version
    if (sharedGui) {
      const parsedCurrent = parseVersion(currentGui);
      const parsedShared = parseVersion(sharedGui);
      if (
        parsedCurrent &&
        parsedShared &&
        !compareVersions(parsedCurrent, parsedShared)
      ) {
        isCompatible = false;
        guiWarning = { current: currentGui, shared: sharedGui };
      }
    }

    // 2. Check Ergogen version
    if (sharedErgogen) {
      // Check if it's custom
      if (
        isCustomErgogenVersion(sharedErgogen) &&
        sharedErgogen !== currentErgogen
      ) {
        isCompatible = false;
        const versionInfo = getErgogenVersionInfo(sharedErgogen);
        customErgogenWarning = {
          shared: sharedErgogen,
          url: versionInfo.url,
          label: versionInfo.label,
        };
      }

      // Check if current is older
      const currentSemver =
        getSemverFromErgogenVersion(currentErgogen) || installedEngineVersion();
      const sharedSemver = getSemverFromErgogenVersion(sharedErgogen);
      if (currentSemver && sharedSemver) {
        const parsedCurrent = parseVersion(currentSemver);
        const parsedShared = parseVersion(sharedSemver);
        if (
          parsedCurrent &&
          parsedShared &&
          !compareVersions(parsedCurrent, parsedShared)
        ) {
          isCompatible = false;
          ergogenWarning = { current: currentSemver, shared: sharedSemver };
        }
      }
    }

    return {
      isCompatible,
      guiWarning,
      ergogenWarning,
      customErgogenWarning,
    };
  };

  const loadSharedConfig = useCallback(
    (config: string, injections?: string[][]) => {
      if (injections !== undefined && injections.length > 0) {
        processInjectionsWithConflictResolution(injections, config).catch(
          (error) => {
            trackError(
              error instanceof Error ? error : String(error),
              false,
              'share_link'
            );
            showError(
              `Failed to process injections: ${error instanceof Error ? error.message : 'Unknown error'}`
            );
          }
        );
      } else {
        loadPreview(config);
        generateNow(config, getInjections(), { pointsonly: false }).catch(
          reportRejection(showError, 'Failed to generate')
        );
      }
    },
    [processInjectionsWithConflictResolution]
  );

  const handleAcceptShare = () => {
    if (sharedConfigToConfirm) {
      trackEvent('shared_config_accepted', {
        has_injections: Boolean(
          sharedConfigToConfirm.injections &&
          sharedConfigToConfirm.injections.length > 0
        ),
        injections_count: sharedConfigToConfirm.injections?.length || 0,
      });
      loadSharedConfig(
        sharedConfigToConfirm.config,
        sharedConfigToConfirm.injections
      );
      setSharedConfigToConfirm(null);
    }
  };

  const handleCancelShare = () => {
    if (sharedConfigToConfirm) {
      trackEvent('shared_config_declined', {
        has_injections: Boolean(
          sharedConfigToConfirm.injections &&
          sharedConfigToConfirm.injections.length > 0
        ),
        injections_count: sharedConfigToConfirm.injections?.length || 0,
      });
    }
    setSharedConfigToConfirm(null);
  };

  /**
   * Effect to process pending shared config from initial hash fragment load.
   * This processes the config with conflict resolution after React has rendered.
   */
  useEffect(() => {
    // Use the prop directly - it will be set by the parent App component's useEffect
    if (!pendingSharedConfig) {
      return;
    }

    if (hasProcessedInitialSharedConfig.current) {
      return;
    }

    // Mark as processed to prevent re-processing on re-renders
    hasProcessedInitialSharedConfig.current = true;
    setInitialSharedConfigPending(false);

    // Perform version check!
    const report = checkVersionCompatibility(
      pendingSharedConfig.guiVersion,
      pendingSharedConfig.ergogenVersion
    );

    if (!report.isCompatible) {
      setSharedConfigToConfirm({
        config: pendingSharedConfig.config,
        injections: pendingSharedConfig.injections,
        report,
      });
    } else {
      loadSharedConfig(
        pendingSharedConfig.config,
        pendingSharedConfig.injections
      );
    }
  }, [pendingSharedConfig, loadSharedConfig]);

  /**
   * Effect to handle hash fragment changes when navigating to shared configurations.
   * This allows loading shared configs even when already on the Ergogen page.
   * Note: Initial hash loading is now deferred to the effect above for conflict resolution.
   */
  useEffect(() => {
    const handleHashChange = () => {
      const hashResult = getConfigFromHash();
      if (!hashResult) {
        return;
      }

      if (hashResult.success) {
        const sharedConfig = hashResult.config;

        // Perform version check!
        const report = checkVersionCompatibility(
          sharedConfig.guiVersion,
          sharedConfig.ergogenVersion
        );

        if (!report.isCompatible) {
          setSharedConfigToConfirm({
            config: sharedConfig.config,
            injections: sharedConfig.injections,
            report,
          });
        } else {
          loadSharedConfig(sharedConfig.config, sharedConfig.injections);
        }

        // Clear the hash fragment after loading
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      } else {
        // Show error message
        reportShareLinkError(hashResult.message);
        showError(hashResult.message);
        // Clear the hash fragment to prevent retrying
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }
    };

    // Listen for hash changes (e.g., when user navigates to a shared URL)
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [loadSharedConfig]);

  const sharedConfigUndecided =
    initialSharedConfigPending ||
    sharedConfigToConfirm !== null ||
    currentConflict !== null;

  return (
    <>
      {sharedConfigToConfirm && (
        <ShareVersionCompatibilityDialog
          report={sharedConfigToConfirm.report}
          onAccept={handleAcceptShare}
          onCancel={handleCancelShare}
          data-testid="share-compatibility-dialog"
        />
      )}
      {currentConflict && (
        <ConflictResolutionDialog
          injectionName={currentConflict.name}
          injectionType={currentConflict.type}
          onResolve={(action, applyToAll) => {
            handleConflictResolution(action, applyToAll).catch(
              reportConflictFailure
            );
          }}
          onCancel={handleConflictCancel}
          data-testid="conflict-dialog"
        />
      )}
      <BulkDownloadPanel />
      <Header onUpdate={onUpdate} />
      <LoadingBar
        visible={useGeneration(isGenerating)}
        data-testid="loading-bar"
      />
      <Banners />
      <SideNavigationPanel />
      <PageWrapper>
        <Routes>
          <Route
            path="/"
            // Until a share link has loaded or the user has answered its
            // dialog, the route waits instead of sending the user to /new.
            element={
              hasConfigInput ? (
                <Ergogen pwaState={pwaState} />
              ) : sharedConfigUndecided ? null : (
                // Keep the query so /new can still load ?github= and similar.
                <Navigate
                  to={{ pathname: '/new', search: location.search }}
                  replace
                />
              )
            }
          />
          <Route path="/new" element={<Welcome />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageWrapper>
      <RepositoryConflictPanel />
    </>
  );
};

const reportConflictFailure = reportRejection(
  showError,
  'Failed to resolve the library conflict'
);

/**
 * Asks what to do with an injection of the repository in the page address that
 * has the name of a saved one. The provider loads that repository and holds the
 * conflict, so this is the only component that reads the context.
 */
const RepositoryConflictPanel = () => {
  const configContext = useConfigContext();
  if (!configContext?.currentConflict) return null;
  const { currentConflict, handleConflictResolution, handleConflictCancel } =
    configContext;

  return (
    <ConflictResolutionDialog
      injectionName={currentConflict.name}
      injectionType={currentConflict.type}
      onResolve={(action, applyToAll) => {
        handleConflictResolution(action, applyToAll).catch(
          reportConflictFailure
        );
      }}
      onCancel={handleConflictCancel}
      data-testid="conflict-resolution-dialog"
    />
  );
};

// Each of these reads its panel itself, so that opening it does not render
// AppContent, and with it the whole page, again.
const BulkDownloadPanel = () => {
  const injections = useInjections();
  const configs = useConfigs((state) => state.configs);
  const activeConfigId = useConfigs((state) => state.activeConfigId);
  const isPreview = useConfigs((state) => state.isPreview);
  const isOpen = usePanels((panels) => panels.isBulkDownloadOpen);
  const [debug] = useSetting('debug');
  const [stlPreview] = useSetting('stlPreview');
  const [autorouting] = useSetting('autorouting');
  const [autoroutingSettings] = useSetting('autoroutingSettings');
  const routedPcbs = useRouting((state) => state.routedPcbs);
  if (!isOpen) return null;

  return (
    <BulkDownloadDialog
      isOpen
      configs={configs}
      injections={injections}
      debug={debug}
      stlPreview={stlPreview}
      autorouting={autorouting}
      isPreview={isPreview}
      activeConfigId={activeConfigId ?? undefined}
      routedPcbs={routedPcbs}
      autoroutingSettings={autoroutingSettings}
      onClose={() => setPanels({ isBulkDownloadOpen: false })}
      data-testid="bulk-download-dialog"
    />
  );
};

const SideNavigationPanel = () => (
  <SideNavigation
    isOpen={usePanels((panels) => panels.showSideNav)}
    onClose={() => setPanels({ showSideNav: false })}
    data-testid="side-navigation"
  />
);

const PageWrapper = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
`;

export default App;
