import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/shared/storage/keys';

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
 * Finds the green pixels of a screenshot of the canvas: the pixels of the
 * model, as the preview without `?debug` draws nothing else in green. Returns
 * their count, and the box around them in pixels from the center of the canvas.
 */
const findModel = async (page: Page, canvas: Locator) => {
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
    const box = {
      left: Infinity,
      right: -Infinity,
      top: Infinity,
      bottom: -Infinity,
    };
    for (let i = 0; i < data.length; i += 4) {
      const [red = 0, green = 0, blue = 0] = data.subarray(i, i + 3);
      if (!(green > red + 30 && green > blue + 30)) continue;
      count++;
      const x = ((i / 4) % image.width) - image.width / 2;
      const y = Math.floor(i / 4 / image.width) - image.height / 2;
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y);
    }
    return { count, box, canvas: { width: image.width, height: image.height } };
  }, screenshot.toString('base64'));
};

const modelPixels = async (page: Page, canvas: Locator) =>
  (await findModel(page, canvas)).count;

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

  test('keeps the model framed when the window resizes, until the user moves the camera', async ({
    page,
  }) => {
    // A poll takes a screenshot of a WebGL canvas, which can take seconds on a
    // busy machine.
    const poll = expect.configure({ timeout: 15_000 }).poll;

    // Arrange: only the width changes, because the height sets the scale at
    // which a camera that stays in place shows the model.
    const wide = { width: 1280, height: 720 };
    const narrow = { width: 1000, height: 720 };
    await page.setViewportSize(wide);
    const canvas = await openStlPreview(page, '/');
    await poll(() => modelPixels(page, canvas)).toBeGreaterThan(0);
    const { canvas: wideCanvas } = await findModel(page, canvas);

    // Act and assert: the model fits the narrow canvas and fills its width.
    await page.setViewportSize(narrow);
    await poll(async () => {
      const { box, canvas: shown } = await findModel(page, canvas);
      const filled = (box.right - box.left) / shown.width;
      return shown.width < wideCanvas.width && filled > 0.6 && filled < 0.95;
    }).toBe(true);

    // Act: orbit, pan, and zoom out, and wait until the canvas shows each.
    const area = (await canvas.boundingBox())!;
    const center = {
      x: area.x + area.width / 2,
      y: area.y + area.height / 2,
    };
    const drag = async (button: 'left' | 'right') => {
      await page.mouse.move(center.x, center.y);
      await page.mouse.down({ button });
      await page.mouse.move(center.x + 10, center.y + 30);
      await page.mouse.up({ button });
    };
    for (const move of [
      () => drag('left'),
      () => drag('right'),
      () => page.mouse.wheel(0, 100),
    ]) {
      const { box: before } = await findModel(page, canvas);
      await move();
      await poll(async () => (await findModel(page, canvas)).box).not.toEqual(
        before
      );
    }
    const { box: chosen } = await findModel(page, canvas);
    await page.setViewportSize(wide);
    await poll(async () => (await findModel(page, canvas)).canvas).toEqual(
      wideCanvas
    );

    // Assert: the model keeps its place and its size, within the pixel that a
    // canvas of an odd width moves it.
    const { box: kept } = await findModel(page, canvas);
    for (const side of ['left', 'right', 'top', 'bottom'] as const) {
      expect(Math.abs(kept[side] - chosen[side])).toBeLessThanOrEqual(1);
    }
  });
});
