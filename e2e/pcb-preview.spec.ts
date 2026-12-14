import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import ADux from '../src/examples/adux';
import Reviung41 from '../src/examples/reviung41';
import Tiny20 from '../src/examples/tiny20';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/context/constants';

type Box = { x: number; y: number; w: number; h: number };
type Framing = { camera: Box; board: Box; sheet: Box };

/**
 * Waits for the KiCanvas board viewer of the PCB preview to load a board, and
 * reads from it the part of the world that the camera shows, the box of the
 * Edge.Cuts outline, and the box of the drawing sheet. One evaluation finds
 * the viewer and reads it, so a preview that remounts between two reads
 * cannot make the read fail. These are internals of the vendored KiCanvas
 * bundle, so a KiCanvas update that renames them fails this test.
 */
const waitForFraming = async (page: Page): Promise<Framing> => {
  const framing = await page.waitForFunction(
    (): Framing | null => {
      type Viewer = {
        viewport: { camera: { bbox: Box } };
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
      const viewer = findViewer(document);
      if (!viewer) return null;
      const box = ({ x, y, w, h }: Box) => ({ x, y, w, h });
      return {
        camera: box(viewer.viewport.camera.bbox),
        board: box(viewer.layers.by_name('Edge.Cuts').bbox),
        sheet: box(viewer.drawing_sheet.page_bbox),
      };
    },
    undefined,
    { timeout: 30_000 }
  );
  return (await framing.jsonValue())!;
};

const openPcbPreview = async (page: Page, config: string, pcb: string) => {
  await page.addInitScript(
    ({ value, key }) => {
      localStorage.setItem(key, JSON.stringify(value));
    },
    { value: config, key: CONFIG_LOCAL_STORAGE_KEY }
  );
  await page.goto('/');
  await page
    .getByText(`${pcb}.kicad_pcb`, { exact: true })
    .click({ timeout: 30_000 });
  // The end of the STL conversion of the cases remounts the preview, and the
  // archive button is disabled until then, so the test reads the final one.
  await expect(
    page.getByRole('button', {
      name: 'Download archive of all generated files',
    })
  ).toBeEnabled({ timeout: 60_000 });
  return waitForFraming(page);
};

const contains = (outer: Box, inner: Box) =>
  outer.x <= inner.x &&
  outer.y <= inner.y &&
  outer.x + outer.w >= inner.x + inner.w &&
  outer.y + outer.h >= inner.y + inner.h;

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
    const { camera, sheet } = await openPcbPreview(
      page,
      ADux.value,
      'architeuthis_dux'
    );

    expect(camera.w).toBeLessThan(sheet.w * 2);
  });
});
