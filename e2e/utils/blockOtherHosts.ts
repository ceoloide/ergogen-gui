import type { BrowserContext } from '@playwright/test';
import { isHostName } from './hostNames';

/**
 * Blocks each request of the browser context to another origin than the one of
 * `baseURL`, such as a request to Google Analytics, before it leaves the
 * browser.
 *
 * Once a service worker's request was aborted here, Chromium installs a new
 * worker on every later navigation, as after a DevTools change. Where the
 * browser resolves no host name (the update drill), `hostNamesFail` lets such
 * a request fail there instead.
 */
export async function blockOtherHosts(
  context: Pick<BrowserContext, 'route'>,
  baseURL: string,
  hostNamesFail = false
) {
  const { origin } = new URL(baseURL);
  await context.route('**/*', (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) return route.continue();
    if (hostNamesFail && request.serviceWorker() && isHostName(url.hostname))
      return route.continue();
    return route.abort('blockedbyclient');
  });
}
