// Steps for `pnpm release:image --url <address of the app> --steps <this file>`:
// load the Corney Island example from the Welcome page and wait until its
// outputs show. Copy this file to show another state of the app.
import type { Page } from '@playwright/test';

export default async function steps(page: Page) {
  await page.getByLabel('Load Corney Island example', { exact: true }).click();
  await page
    .getByLabel('Download demo.dxf', { exact: true })
    .waitFor({ timeout: 30_000 });
}
