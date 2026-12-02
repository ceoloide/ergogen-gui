import { test, expect } from './fixtures';
import { compressToEncodedURIComponent } from 'lz-string';
import { makeShooter } from './utils/screenshots';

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
