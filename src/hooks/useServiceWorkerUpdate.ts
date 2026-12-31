import { useEffect, useState, useRef } from 'react';
import * as serviceWorkerRegistration from '../serviceWorkerRegistration';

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
