import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { CONFIG_LOCAL_STORAGE_KEY } from '../../src/shared/storage/keys';
import Tiny20 from '../../src/examples/tiny20';
import { test, expect } from '../fixtures';
import { waitForGenerationEnd } from '../utils/generation';
import { installRenderCounter, type RenderCountResult } from './renderCounter';

// The measurement of `pnpm verify --renders`. It is no journey: it proves no
// feature and runs on the dev server, whose build keeps the component names.

// 20 characters that make a YAML comment, also after a value.
const TYPED = ' # twenty characters';
const KEY_INTERVAL_MS = 50;

// The editor hands its text to the app this long after the last key
// (src/features/editor/ConfigEditor.tsx). A longer pause while the test types would
// start a generation in the middle of the typing.
const EDITOR_DEBOUNCE_MS = 500;

const IDLE_MS = 1000;

// Waits until no generation runs or is due and nothing commits for a while.
async function waitUntilSettled(page: Page) {
  await waitForGenerationEnd(page);
  await page.waitForFunction(
    (idleMs) => renderCounter.idleMs() >= idleMs,
    IDLE_MS,
    { timeout: 30_000 }
  );
}

test('counts the renders while a user types in the editor', async ({
  page,
}, testInfo) => {
  const errorBanner = page.getByRole('button', { name: 'Close error message' });
  await page.addInitScript(installRenderCounter);
  await page.addInitScript(
    ({ config, key }) => localStorage.setItem(key, JSON.stringify(config)),
    { config: Tiny20.value, key: CONFIG_LOCAL_STORAGE_KEY }
  );

  // The dev server bundles the dependencies on the first request, and can load
  // the page again when it finds one more.
  await page.goto('/');
  await expect(page.getByLabel(/^Download .+\.kicad_pcb$/)).toBeVisible({
    timeout: 60_000,
  });
  await page.getByRole('textbox', { name: 'Editor content' }).focus();
  await page.keyboard.press('ControlOrMeta+End');
  await waitUntilSettled(page);
  await expect(errorBanner).toBeHidden();
  await page.evaluate(() => renderCounter.start());

  let longestPauseMs = 0;
  let lastKey = Date.now();
  for (const character of TYPED) {
    await page.waitForTimeout(KEY_INTERVAL_MS);
    const pressed = Date.now();
    await page.keyboard.type(character);
    longestPauseMs = Math.max(longestPauseMs, Date.now() - lastKey);
    lastKey = pressed;
  }
  const typing = await page.evaluate(async () => {
    for (let frame = 0; frame < 2; frame += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    return renderCounter.read();
  });
  longestPauseMs = Math.max(longestPauseMs, Date.now() - lastKey);
  expect(
    longestPauseMs,
    'A pause between two keys, in ms, let the editor hand over its text. Run the count again on a less busy machine.'
  ).toBeLessThan(EDITOR_DEBOUNCE_MS);
  await expect(page.getByRole('code')).toContainText(TYPED.trim());

  await waitUntilSettled(page);
  const settled = await page.evaluate(() => renderCounter.read());
  await expect(errorBanner).toBeHidden();
  // Without a commit, the count did not see the renderer or the generation.
  expect(settled.commits).toBeGreaterThan(typing.commits);

  const result: RenderCountResult = {
    reactVersion: await page.evaluate(() => renderCounter.reactVersion()),
    typing,
    settled,
  };
  const { proofDir } = testInfo.project.metadata as { proofDir: string };
  mkdirSync(proofDir, { recursive: true });
  writeFileSync(
    join(proofDir, 'result.json'),
    `${JSON.stringify(result, null, 2)}\n`
  );
});
