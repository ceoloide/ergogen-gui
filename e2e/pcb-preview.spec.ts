import type { ElementHandle, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { openOutputs, pasteIntoEditor } from './journeys/app';
import ADux from '../src/examples/adux';
import Reviung41 from '../src/examples/reviung41';
import Tiny20 from '../src/examples/tiny20';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/shared/storage/keys';

type Box = { x: number; y: number; w: number; h: number };
type Size = { w: number; h: number };
type Framing = { camera: Box; board: Box; sheet: Box; canvas: Size };

/**
 * Waits for the KiCanvas board viewer of the PCB preview to load a board, and
 * reads from it the part of the world that the camera shows, the box of the
 * Edge.Cuts outline, the box of the drawing sheet, and the size of the canvas
 * in CSS pixels that the camera uses. One evaluation finds the viewer and
 * reads it, so a preview that remounts between two reads cannot make the read
 * fail. Given an element, it reads only the viewer inside that element. These
 * are internals of the vendored KiCanvas bundle, so a KiCanvas update that
 * renames them fails this test.
 */
const waitForFraming = async (
  page: Page,
  embed: ElementHandle<Element> | null = null
): Promise<Framing> => {
  const framing = await page.waitForFunction(
    (embed: Element | null): Framing | null => {
      type Viewer = {
        viewport: { camera: { bbox: Box }; width: number; height: number };
        layers: { by_name: (name: string) => { bbox: Box } };
        drawing_sheet: { page_bbox: Box };
      };
      const findViewer = (root: ParentNode): Viewer | null => {
        for (const element of Array.from(root.querySelectorAll('*'))) {
          const candidate = element as Element & {
            loaded?: boolean;
            viewer?: Partial<Viewer> & { zoom_to_board?: unknown };
          };
          if (candidate.loaded && candidate.viewer?.zoom_to_board)
            return candidate.viewer as Viewer;
          if (element.shadowRoot) {
            const found = findViewer(element.shadowRoot);
            if (found) return found;
          }
        }
        return null;
      };
      const viewer = findViewer(embed?.shadowRoot ?? embed ?? document);
      if (!viewer) return null;
      const box = ({ x, y, w, h }: Box) => ({ x, y, w, h });
      return {
        camera: box(viewer.viewport.camera.bbox),
        board: box(viewer.layers.by_name('Edge.Cuts').bbox),
        sheet: box(viewer.drawing_sheet.page_bbox),
        canvas: { w: viewer.viewport.width, h: viewer.viewport.height },
      };
    },
    embed,
    { timeout: 30_000 }
  );
  return (await framing.jsonValue())!;
};

const showPcbPreview = async (page: Page, config: string, pcb: string) => {
  await page.addInitScript(
    ({ value, key }) => {
      localStorage.setItem(key, JSON.stringify(value));
    },
    { value: config, key: CONFIG_LOCAL_STORAGE_KEY }
  );
  await page.goto('/');
  await openOutputs(page);
  await page
    .getByText(`${pcb}.kicad_pcb`, { exact: true })
    .click({ timeout: 30_000 });
};

const archiveButton = (page: Page) =>
  page.getByRole('button', { name: 'Download archive of all generated files' });

const openPcbPreview = async (page: Page, config: string, pcb: string) => {
  await showPcbPreview(page, config, pcb);
  // The archive button is disabled until the STL conversion of the cases
  // ends, so the test reads the preview of the final results.
  await expect(archiveButton(page)).toBeEnabled({ timeout: 60_000 });
  return waitForFraming(page);
};

// Tiny20 with a case, so that each generation converts the case to STL after
// the PCB is ready.
const tiny20WithCase = `${Tiny20.value}cases:
  plate:
    - what: outline
      name: plate
      extrude: 1
`;

const contains = (outer: Box, inner: Box) =>
  outer.x <= inner.x &&
  outer.y <= inner.y &&
  outer.x + outer.w >= inner.x + inner.w &&
  outer.y + outer.h >= inner.y + inner.h;

/** Zooms in on the board with Ctrl and the wheel, and reads the new view. */
const zoomIn = async (page: Page, embed: ElementHandle<Element>) => {
  const before = await waitForFraming(page, embed);
  const area = (await embed.boundingBox())!;
  await page.mouse.move(area.x + area.width / 2, area.y + area.height / 2);
  await page.keyboard.down('Control');
  await page.mouse.wheel(0, -100);
  await page.keyboard.up('Control');
  await expect
    .poll(async () => (await waitForFraming(page, embed)).camera.w)
    .toBeLessThan(before.camera.w);
  return waitForFraming(page, embed);
};

/**
 * Resizes the window, and waits until KiCanvas has measured the new size of
 * its canvas. Until then, the camera still shows the view of the old size.
 */
const resizeWindow = async (
  page: Page,
  viewport: { width: number; height: number }
) => {
  const before = (await waitForFraming(page)).canvas;
  await page.setViewportSize(viewport);
  await expect
    .poll(async () => (await waitForFraming(page)).canvas)
    .not.toEqual(before);
};

/** Waits until the camera shows the whole board and the board fills it. */
const expectFramedBoard = (page: Page) =>
  expect
    .poll(async () => {
      const { camera, board } = await waitForFraming(page);
      return {
        showsBoard: contains(camera, board),
        filled: Math.max(board.w / camera.w, board.h / camera.h) > 0.75,
      };
    })
    .toEqual({ showsBoard: true, filled: true });

test.describe('PCB preview', () => {
  test('frames the board outline when the preview loads', async ({ page }) => {
    const { camera, board, sheet } = await openPcbPreview(
      page,
      Tiny20.value,
      'tiny20'
    );

    expect(board.w).toBeGreaterThan(0);
    expect(contains(camera, board)).toBe(true);
    // zoom_to_board() adds a margin of a tenth of the board's width on each
    // side, so the board fills at least 3/4 of the camera in one direction.
    expect(Math.max(board.w / camera.w, board.h / camera.h)).toBeGreaterThan(
      0.75
    );
    // The drawing sheet would fill the camera without the zoom.
    expect(contains(camera, sheet)).toBe(false);
  });

  test('shows the drawing sheet of a board without an outline', async ({
    page,
  }) => {
    const { camera, board, sheet } = await openPcbPreview(
      page,
      Reviung41.value,
      'simple_reviung41'
    );

    expect(board.w).toBe(0);
    expect(contains(camera, sheet)).toBe(true);
  });

  test('keeps the board in view when KiCanvas measures its outline as kilometres wide', async ({
    page,
  }) => {
    // KiCanvas bounds a tiny arc of the A. dux outline by a huge circle, so
    // zoom_to_board() would show empty space. The preview keeps the sheet.
    // Its cases need no STL conversion, which changes nothing in the PCB.
    await page.addInitScript(() =>
      localStorage.setItem('ergogen:config:stlPreview', 'false')
    );
    const { camera, sheet } = await openPcbPreview(
      page,
      ADux.value,
      'architeuthis_dux'
    );

    expect(camera.w).toBeLessThan(sheet.w * 2);
  });

  for (const { name, viewport } of [
    { name: 'a phone', viewport: { width: 360, height: 732 } },
    { name: 'a desktop', viewport: { width: 1280, height: 720 } },
  ]) {
    test(`fills the preview panel on ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await openPcbPreview(page, Tiny20.value, 'tiny20');

      // The bar of KiCanvas takes part of the width beside the board, so only
      // the height of the canvas is that of the panel.
      const embed = page.getByLabel(/^PCB preview for /);
      const panelBox = (await embed.locator('..').boundingBox())!;
      const embedBox = await embed.boundingBox();
      const canvasBox = (await embed.locator('canvas').boundingBox())!;
      expect(panelBox.y + panelBox.height).toBeCloseTo(viewport.height, 0);
      expect(embedBox).toEqual(panelBox);
      expect(canvasBox.y).toBeCloseTo(panelBox.y, 0);
      expect(canvasBox.height).toBeCloseTo(panelBox.height, 0);
    });
  }

  test('keeps the board framed when the window resizes, until the user zooms', async ({
    page,
  }) => {
    const desktop = { width: 1280, height: 720 };
    await page.setViewportSize(desktop);
    await openPcbPreview(page, Tiny20.value, 'tiny20');

    await resizeWindow(page, { width: 900, height: 600 });
    await expectFramedBoard(page);

    const embed = await page.locator('kicanvas-embed').elementHandle();
    const zoomed = await zoomIn(page, embed!);
    await resizeWindow(page, desktop);

    // The view of the user keeps its center and its scale.
    const view = ({ camera, canvas }: Framing) => ({
      x: camera.x + camera.w / 2,
      y: camera.y + camera.h / 2,
      scale: canvas.w / camera.w,
    });
    const kept = view(await waitForFraming(page));
    const chosen = view(zoomed);
    expect(kept.x).toBeCloseTo(chosen.x, 3);
    expect(kept.y).toBeCloseTo(chosen.y, 3);
    expect(kept.scale).toBeCloseTo(chosen.scale, 3);
  });

  test('keeps the board framed when a phone turns to landscape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 732 });
    await openPcbPreview(page, Tiny20.value, 'tiny20');

    await resizeWindow(page, { width: 732, height: 360 });

    await expectFramedBoard(page);
  });

  test.describe('across generations', () => {
    test('keeps the view of a board that the STL conversion does not change', async ({
      page,
    }) => {
      // Arrange: hold back the JSCAD worker script, so that the STL
      // conversion of the case ends only when the test lets it.
      let releaseConversion = () => {};
      const conversionHeld = new Promise<void>((resolve) => {
        releaseConversion = resolve;
      });
      await page.route(/\/jscad\.worker-[^/]+\.js$/, async (route) => {
        await conversionHeld;
        await route.continue();
      });
      await showPcbPreview(page, tiny20WithCase, 'tiny20');
      const embed = await page.locator('kicanvas-embed').elementHandle();
      await waitForFraming(page, embed);
      await expect(archiveButton(page)).toBeDisabled();

      // Act: zoom in on the board, then let the conversion end.
      const zoomed = await zoomIn(page, embed!);
      releaseConversion();
      await expect(archiveButton(page)).toBeEnabled({ timeout: 60_000 });

      // Assert: the same element still shows the zoomed view.
      expect(await embed!.evaluate((element) => element.isConnected)).toBe(
        true
      );
      expect((await waitForFraming(page, embed)).camera).toEqual(zoomed.camera);
    });

    test('loads and frames the new board of an edit that changes it', async ({
      page,
    }) => {
      // Arrange
      await page
        .context()
        .grantPermissions(['clipboard-read', 'clipboard-write']);
      const before = await openPcbPreview(page, tiny20WithCase, 'tiny20');
      const embed = await page.locator('kicanvas-embed').elementHandle();

      // Act: move the whole keyboard 30 mm to the right.
      await pasteIntoEditor(
        page,
        tiny20WithCase.replace('shift: [50,-75]', 'shift: [80,-75]')
      );

      // Assert: a new element loads the moved board and frames it.
      await expect
        .poll(() => embed!.evaluate((element) => element.isConnected), {
          timeout: 30_000,
        })
        .toBe(false);
      await expect(archiveButton(page)).toBeEnabled({ timeout: 60_000 });
      const { camera, board } = await waitForFraming(page);
      expect(board.x - before.board.x).toBeCloseTo(30, 0);
      expect(contains(camera, board)).toBe(true);
      expect(Math.max(board.w / camera.w, board.h / camera.h)).toBeGreaterThan(
        0.75
      );
    });
  });
});
