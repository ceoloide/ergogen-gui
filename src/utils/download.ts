import { useEffect, useState } from 'react';
import { startTimer } from './timers';

const REVOKE_DELAY_MS = 40_000;

/** Downloads `blob` as a file called `filename`. */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  // A browser, such as Safari (WebKit), may read the URL only after the click
  // returns, and a URL revoked before that loses the file. No event tells a page
  // that the download started, so only time can mark when to revoke the URL. 40
  // seconds also covers a slow start, such as a prompt to allow the download.
  startTimer(REVOKE_DELAY_MS, () => URL.revokeObjectURL(url));

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
  }
};

/**
 * An object URL for `blob`, for a link that stays on the page.
 *
 * The URL is revoked when `blob` changes and on unmount, so memoize `blob`: a
 * new one on each render also makes a new URL on each render.
 *
 * @returns The URL, or undefined in the first render.
 */
export const useObjectUrl = (blob: Blob): string | undefined => {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);

  return url;
};
