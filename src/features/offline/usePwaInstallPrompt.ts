import { useEffect, useState, useRef } from 'react';
import { trackEvent } from '../../shared/analytics/analytics';
import { logger } from '../../shared/platform/logger';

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

export function usePwaInstallPrompt(): PwaState {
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
      logger.info('[PWA] beforeinstallprompt event fired and captured.');
    };

    const handleAppInstalled = () => {
      logger.info('[PWA] appinstalled event fired.');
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
            logger.info('[PWA] User accepted the install prompt');
            trackEvent('pwa_install_accepted');
            setIsInstalled(true);
          } else {
            logger.info('[PWA] User dismissed the install prompt');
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
      logger.info(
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
