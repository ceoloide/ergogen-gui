import { test, expect } from './fixtures';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/context/constants';

// Custom SVG outlines run in the production build of the worker, which
// resolves the engine modules that an outline requires.
const flagPath = 'M 0 0 L 0 -2.5 L -2.5 -2.5 L -2.5 5 Z';
const configPlacing = (outline: string) => `points:
  zones:
    matrix:
outlines:
  flag:
    - what: ${outline}
      where: true
`;

test.describe('Custom SVG outlines', () => {
  test('generates an outline from an SVG file loaded in the settings', async ({
    page,
  }) => {
    // Arrange
    await page.addInitScript(
      ({ config, key }) => localStorage.setItem(key, JSON.stringify(config)),
      { config: configPlacing('flag_shape'), key: CONFIG_LOCAL_STORAGE_KEY }
    );
    await page.goto('/');
    await page.getByRole('button', { name: 'Show settings panel' }).click();
    await page.getByRole('button', { name: 'Outlines', exact: true }).click();

    // Act
    // The test blocks the icon font, so the name of the next icon covers this
    // button. A keyboard user reaches it all the same.
    const [chooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page
        .getByRole('button', { name: 'Load custom outline files' })
        .press('Enter'),
    ]);
    await chooser.setFiles({
      name: 'flag_shape.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from(`<svg><path d="${flagPath}" /></svg>`),
    });
    await page.getByRole('button', { name: 'Hide settings panel' }).click();

    // Assert
    await expect(
      page.getByLabel('Download flag.dxf', { exact: true })
    ).toBeVisible({ timeout: 30_000 });
    await expect(
      page.getByRole('button', { name: 'Close error message' })
    ).toBeHidden();
  });

  test('generates an outline saved before Ergogen 4.3.0', async ({ page }) => {
    // Arrange: the format that the SVG upload wrote before Ergogen 4.3.0.
    const legacyOutline = `const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
        "${flagPath}"
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`;
    await page.addInitScript(
      ({ config, configKey, injections }) => {
        localStorage.setItem(configKey, JSON.stringify(config));
        localStorage.setItem('ergogen:injection', JSON.stringify(injections));
      },
      {
        config: configPlacing('legacy_flag'),
        configKey: CONFIG_LOCAL_STORAGE_KEY,
        injections: [['outline', 'legacy_flag', legacyOutline]],
      }
    );

    // Act
    await page.goto('/');

    // Assert
    await expect(
      page.getByLabel('Download flag.dxf', { exact: true })
    ).toBeVisible({ timeout: 30_000 });
    await expect(
      page.getByRole('button', { name: 'Close error message' })
    ).toBeHidden();
  });
});
