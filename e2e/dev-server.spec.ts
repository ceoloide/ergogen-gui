import { CONFIG_LOCAL_STORAGE_KEY } from '../src/shared/storage/keys';
import { test, expect } from './fixtures';

// `pnpm dev` serves the engine from CommonJS sources that Vite converts only
// for the modules that it pre-bundles, so a build that generates says nothing
// about the dev server. The project "chromium-dev" runs this file there.
test('generates a board with a PCB in the dev server', async ({ page }) => {
  // Arrange
  const config = JSON.stringify({
    points: { zones: { matrix: {} } },
    outlines: { board: [{ what: 'rectangle', where: true, size: 18 }] },
    pcbs: {
      board: {
        footprints: {
          diodes: {
            what: 'infused-kim/diode',
            where: true,
            params: { from: '{{colrow}}', to: 'GND' },
          },
        },
      },
    },
  });
  await page.addInitScript(
    ({ config, key }) => localStorage.setItem(key, JSON.stringify(config)),
    { config, key: CONFIG_LOCAL_STORAGE_KEY }
  );

  // Act
  await page.goto('/');

  // Assert
  await expect(
    page.getByLabel('Download board.dxf', { exact: true })
  ).toBeVisible({ timeout: 45_000 });
  await expect(
    page.getByLabel('Download board.kicad_pcb', { exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Close error message' })
  ).toBeHidden();
});
