import { test as base, expect } from '@playwright/test';
import { blockOtherHosts } from './utils/blockOtherHosts';
import { resolveNoHostName } from './utils/hostNames';
import { printWorkerLogs, ReadinessLog } from './utils/readiness';

// App assets and workers must come from this run's production server. Provider
// tests register narrower page routes with deterministic fixtures before goto.
export const test = base.extend({
  context: async ({ context, baseURL, launchOptions }, use) => {
    await blockOtherHosts(
      context,
      baseURL!,
      launchOptions.args?.includes(resolveNoHostName)
    );
    await printWorkerLogs(context);
    await use(context);
  },
  // A failed test gets a "readiness" attachment: the app's worker milestones
  // and how busy the machine was (see DEVELOPMENT.md, Browser tests).
  page: async ({ page }, use, testInfo) => {
    const readiness = new ReadinessLog();
    page.on('console', (message) => readiness.record(message.text()));
    await use(page);
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('readiness', {
        body: readiness.summary(),
        contentType: 'text/plain',
      });
    }
  },
});
export { expect };
