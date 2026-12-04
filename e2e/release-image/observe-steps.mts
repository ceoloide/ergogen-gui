// Steps for the analytics test of e2e/release-image.spec.ts. They run the
// example steps, send one request to a host on the network that the proxy of
// the test records, and write what the page shows to the JSON file that
// RELEASE_IMAGE_OBSERVATIONS names.
import { writeFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import exampleSteps from '../../scripts/release/example-steps.mts';

export const CONTROL_HOST = 'proxy-control.invalid';

export default async function steps(page: Page) {
  await exampleSteps(page);
  await page.evaluate(
    (host) => fetch(`https://${host}/`).catch(() => undefined),
    CONTROL_HOST
  );
  const tagScripts = await page
    .locator('script[src^="https://www.googletagmanager.com/gtag/js"]')
    .count();
  await page.getByRole('button', { name: 'Show settings panel' }).click();
  const sendUsageMetrics = await page
    .getByRole('checkbox', { name: 'Send usage metrics' })
    .isChecked();
  writeFileSync(
    process.env.RELEASE_IMAGE_OBSERVATIONS!,
    JSON.stringify({ tagScripts, sendUsageMetrics })
  );
}
