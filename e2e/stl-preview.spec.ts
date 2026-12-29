import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/context/constants';

// One flat square case, so the STL preview shows one model that the camera
// sees as a whole.
const plateCase = `points:
  zones:
    matrix:
outlines:
  plate:
    - what: rectangle
      where: true
      size: [18, 18]
cases:
  plate:
    - what: outline
      name: plate
      extrude: 1
`;

/**
 * Opens the app at `url` with the case of `plateCase`, previews its STL file,
 * and returns the canvas of the preview.
 */
const openStlPreview = async (page: Page, url: string) => {
  await page.addInitScript(
    ({ value, key }) => localStorage.setItem(key, JSON.stringify(value)),
    { value: plateCase, key: CONFIG_LOCAL_STORAGE_KEY }
  );
  await page.goto(url);
  // The row shows its download button once the STL conversion ends, and only
  // then does a click on its name open the preview.
  await expect(
    page.getByLabel('Download plate.stl', { exact: true })
  ).toBeVisible({ timeout: 30_000 });
  await page.getByText('plate.stl', { exact: true }).click();
  // The label ends with the version of the results.
  const canvas = page
    .getByLabel(/^STL preview for cases\.plate\.stl-\d+$/)
    .locator('canvas');
  await expect(canvas).toBeVisible();
  return canvas;
};

/**
 * Counts the green pixels of a screenshot of the canvas: the pixels of the
 * model, as the preview without `?debug` draws nothing else in green.
 */
const modelPixels = async (page: Page, canvas: Locator) => {
  const screenshot = await canvas.screenshot();
  return page.evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const context = new OffscreenCanvas(image.width, image.height).getContext(
      '2d'
    )!;
    context.drawImage(image, 0, 0);
    const { data } = context.getImageData(0, 0, image.width, image.height);
    let count = 0;
    for (let i = 0; i < data.length; i += 4) {
      const [red = 0, green = 0, blue = 0] = data.subarray(i, i + 3);
      if (green > red + 30 && green > blue + 30) count++;
    }
    return count;
  }, screenshot.toString('base64'));
};

test.describe('STL preview', () => {
  test('draws the case on a canvas and zooms in with the wheel', async ({
    page,
  }) => {
    // Arrange
    const canvas = await openStlPreview(page, '/');
    const area = (await canvas.boundingBox())!;
    expect(area.width).toBeGreaterThan(0);
    expect(area.height).toBeGreaterThan(0);
    await expect.poll(() => modelPixels(page, canvas)).toBeGreaterThan(0);
    const fitted = await modelPixels(page, canvas);

    // Act: three notches of the wheel towards the model.
    await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2);
    for (let notch = 0; notch < 3; notch++) {
      await page.mouse.wheel(0, -100);
    }

    // Assert: each notch brings the camera 5% closer, so the model covers
    // about a third more of the canvas.
    await expect
      .poll(() => modelPixels(page, canvas))
      .toBeGreaterThan(fitted * 1.2);
  });

  test('shows the camera orientation with ?debug and orbits on a drag', async ({
    page,
  }) => {
    // Arrange
    const canvas = await openStlPreview(page, '/?debug');
    const overlay = page.getByText(/^Pitch: /);
    // The orientation at which the preview fits the camera to the model.
    await expect(overlay).toHaveText('Pitch: -23.00, Yaw: 23.00, Roll: 0.00');
    const area = (await canvas.boundingBox())!;

    // Act: drag sideways, clear of the overlay in the middle of the canvas.
    const y = area.y + area.height * 0.75;
    await page.mouse.move(area.x + area.width * 0.25, y);
    await page.mouse.down();
    await page.mouse.move(area.x + area.width * 0.5, y, { steps: 5 });
    await page.mouse.up();

    // Assert: the camera turned around the vertical axis only.
    await expect(overlay).toHaveText(
      /^Pitch: -23\.00, Yaw: (?!23\.00)-?\d+\.\d{2}, Roll: -?0\.00$/
    );
  });
});
