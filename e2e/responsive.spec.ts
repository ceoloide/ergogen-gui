import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { compressToEncodedURIComponent } from 'lz-string';
import { makeShooter } from './utils/screenshots';
import { MULTI_CONFIG_STORAGE_KEY } from '../src/shared/storage/keys';

// A configuration that Ergogen cannot generate. Its error text holds the long
// word `pcbs.board.footprints.marker.what`, which has no space to break at.
const failingConfig = `points:
  zones:
    matrix:
pcbs:
  board:
    template: kicad8
    footprints:
      marker:
        what: ''
`;
const longWord = 'pcbs.board.footprints.marker.what';

// A configuration that shows a warning banner and an error banner at once. The
// footprint `journey_marker` does not exist, so generation fails.
const warningAndErrorConfig = `points:
  zones:
    matrix:
      columns:
        left:
      rows:
        bottom:
pcbs:
  board:
    footprints:
      sw:
        what: ceoloide/switch_choc_v1_v2
        where: true
      marker:
        what: journey_marker
        where: true
`;

const shareLink = (config: string) =>
  `/#${compressToEncodedURIComponent(JSON.stringify({ config }))}`;

test.describe('Responsive Layout', () => {
  test('should show/hide panels correctly on mobile', async ({ page }) => {
    const shoot = makeShooter(page, test.info());
    // Set viewport to a mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.getByTestId('empty-config-button').click();

    const configEditor = page.getByTestId('config-editor');
    const outputPanel = page.getByTestId('demo.svg-file-preview');

    // 1. On mobile, "Config" is active, editor is visible, output is hidden
    await shoot('before-mobile-config-visible-output-hidden');
    await expect(configEditor).toBeVisible();
    await expect(outputPanel).toBeHidden();
    await shoot('after-mobile-config-visible-output-hidden');

    // 2. Click "Outputs" button
    await page.getByTestId('mobile-outputs-button').click();
    await page.getByTestId('mobile-downloads-toggle-button').click();

    // 3. "Outputs" is active, editor is hidden, output is visible
    await shoot('before-mobile-output-visible-config-hidden');
    await expect(configEditor).toBeHidden();
    await expect(outputPanel).toBeVisible();
    await shoot('after-mobile-output-visible-config-hidden');
  });
});

test.describe('Banners on a phone', () => {
  test.use({ viewport: { width: 360, height: 732 }, hasTouch: true });

  test('a tap on Show settings panel opens the settings while an error banner shows', async ({
    page,
  }) => {
    await page.goto(shareLink(failingConfig));
    const closeError = page.getByRole('button', {
      name: 'Close error message',
    });
    await expect(closeError, 'the banner of the failed generation').toBeVisible(
      { timeout: 30_000 }
    );

    await page.getByRole('button', { name: 'Show settings panel' }).tap();

    await expect(
      page.getByRole('button', { name: 'Hide settings panel' }),
      'the settings, which the tap opened'
    ).toBeVisible();
    await expect(closeError, 'the banner, which stays open').toBeVisible();
  });

  test('a long word in the error stays inside the banner, which a tap on its close button dismisses', async ({
    page,
  }) => {
    await page.goto(shareLink(failingConfig));
    const text = page.getByText(longWord);
    await expect(text).toBeVisible({ timeout: 30_000 });
    const closeError = page.getByRole('button', {
      name: 'Close error message',
    });

    const bannerBox = await closeError.locator('xpath=..').boundingBox();
    const textBox = await text.boundingBox();
    expect(
      bannerBox && textBox,
      'the boxes of the banner and its text'
    ).toBeTruthy();
    expect(textBox!.x + textBox!.width).toBeLessThanOrEqual(
      bannerBox!.x + bannerBox!.width
    );
    expect(bannerBox!.x + bannerBox!.width).toBeLessThanOrEqual(360);

    await closeError.tap();
    await expect(text, 'the message after the tap').toBeHidden();
  });
});

test.describe('Banners and dialogs on a phone', () => {
  test.use({ hasTouch: true });

  const openWithTwoBanners = async (page: Page) => {
    await page.addInitScript(
      ({ key, config }) => {
        localStorage.setItem(
          key,
          JSON.stringify({
            version: 2,
            activeConfigId: 'layout-1',
            configs: [1, 2, 3].map((n) => ({
              id: `layout-${n}`,
              name: `Layout ${n}`,
              config,
            })),
          })
        );
      },
      { key: MULTI_CONFIG_STORAGE_KEY, config: warningAndErrorConfig }
    );
    await page.goto('/');
    await expect(
      page.getByRole('button', { name: 'Close error message' }),
      'the banner of the failed generation'
    ).toBeVisible({ timeout: 30_000 });
    await expect(
      page.getByRole('button', { name: 'Close warning message' }),
      'the banner of the warning'
    ).toBeVisible();
  };

  test('the close button of the share dialog takes a tap while two banners show', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 480, height: 732 });
    await openWithTwoBanners(page);

    await page.getByRole('button', { name: 'Share configuration' }).tap();
    await page.getByRole('button', { name: 'Close dialog' }).tap({
      timeout: 5_000,
    });

    await expect(
      page.getByRole('button', { name: 'Close dialog' }),
      'the share dialog after the tap on its close button'
    ).toBeHidden();
  });

  test('a configuration of the bulk download dialog takes a tap while two banners show', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 732 });
    await openWithTwoBanners(page);

    await page.getByRole('button', { name: 'Show navigation panel' }).tap();
    await page.getByRole('button', { name: 'Download All' }).tap();
    const title = page.getByRole('heading', {
      name: 'Download Configurations',
    });
    await expect(title, 'the bulk download dialog').toBeVisible();
    const dialog = title.locator('xpath=..');
    const first = page.getByRole('checkbox', { name: 'Layout 1' });
    await expect(first, 'the first configuration, selected').toBeChecked();

    await dialog.getByText('Layout 1', { exact: true }).tap({ timeout: 5_000 });

    await expect(
      first,
      'the first configuration after the tap'
    ).not.toBeChecked();
  });

  test('the bottom of the editor stays inside the window with two banners', async ({
    page,
  }) => {
    const height = 732;
    await page.setViewportSize({ width: 360, height });
    await openWithTwoBanners(page);

    const editor = await page.locator('.monaco-editor').first().boundingBox();

    expect(editor, 'the box of the editor').toBeTruthy();
    expect(
      editor!.y + editor!.height,
      'the bottom of the editor'
    ).toBeLessThanOrEqual(height);
  });
});
