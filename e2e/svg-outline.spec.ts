import type { Page, Route } from '@playwright/test';
import { test, expect } from './fixtures';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/shared/storage/keys';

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

const errorBanner = (page: Page) =>
  page.getByRole('button', { name: 'Close error message' });
const warningBanner = (page: Page) =>
  page.getByRole('button', { name: 'Close warning message' });
const downloadDxf = (page: Page, outline: string) =>
  page.getByLabel(`Download ${outline}.dxf`, { exact: true });

/** Shows the Outlines of Custom Libraries in the settings. */
async function showOutlines(page: Page) {
  await page.getByRole('button', { name: 'Show settings panel' }).click();
  await page.getByRole('button', { name: 'Outlines', exact: true }).click();
}

/** Loads `file` with `Load custom outline files`. */
async function loadOutlineFile(
  page: Page,
  file: { name: string; buffer: Buffer }
) {
  // The test blocks the icon font, so the name of the next icon covers this
  // button. A keyboard user reaches it all the same.
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page
      .getByRole('button', { name: 'Load custom outline files' })
      .press('Enter'),
  ]);
  await chooser.setFiles({ ...file, mimeType: 'image/svg+xml' });
}

const hideSettings = (page: Page) =>
  page.getByRole('button', { name: 'Hide settings panel' }).click();

/** The language and the text of each model of the code editors of the page. */
const editorModels = (page: Page) =>
  page.evaluate(() =>
    (
      window as unknown as {
        monaco: {
          editor: {
            getModels: () => {
              getLanguageId: () => string;
              getValue: () => string;
            }[];
          };
        };
      }
    ).monaco.editor
      .getModels()
      .map((model) => [model.getLanguageId(), model.getValue()])
  );

/**
 * Serves `repositories`, by `owner/name`, on their branch main as GitHub
 * does: a file from raw.githubusercontent.com, and the files in a folder from
 * the contents API of api.github.com. Any other path answers 404.
 */
async function serveGitHubRepositories(
  page: Page,
  repositories: Record<string, Record<string, string>>
) {
  const notFound = (route: Route) =>
    route.fulfill({ status: 404, body: 'Not Found' });
  await page.route('https://raw.githubusercontent.com/**', (route) => {
    const [owner, name, branch, ...path] = new URL(
      route.request().url()
    ).pathname
      .slice(1)
      .split('/');
    const file = repositories[`${owner}/${name}`]?.[path.join('/')];
    return branch === 'main' && file !== undefined
      ? route.fulfill({ body: file })
      : notFound(route);
  });
  await page.route('https://api.github.com/repos/**', (route) => {
    const url = new URL(route.request().url());
    const [owner, name, , ...folder] = url.pathname
      .slice('/repos/'.length)
      .split('/');
    const prefix = folder
      .filter(Boolean)
      .map((part) => `${part}/`)
      .join('');
    const items = Object.keys(repositories[`${owner}/${name}`] ?? {})
      .filter((path) => path.startsWith(prefix) && path !== '.gitmodules')
      .filter((path) => !path.slice(prefix.length).includes('/'))
      .map((path) => ({ name: path.split('/').pop(), path, type: 'file' }));
    return url.searchParams.get('ref') === 'main' && items.length
      ? route.fulfill({ json: items })
      : notFound(route);
  });
}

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

    // Act
    await showOutlines(page);
    await loadOutlineFile(page, {
      name: 'flag_shape.svg',
      buffer: Buffer.from(`<svg><path d="${flagPath}" /></svg>`),
    });
    await hideSettings(page);

    // Assert
    await expect(downloadDxf(page, 'flag')).toBeVisible({ timeout: 30_000 });
    await expect(errorBanner(page)).toBeHidden();
  });

  test('keeps an SVG file loaded in the settings as SVG, also through the conflict dialog and in the editor', async ({
    page,
  }) => {
    // Arrange
    const svg = `<svg><path d="${flagPath}" /></svg>`;
    const file = { name: 'flag_shape.svg', buffer: Buffer.from(svg) };
    const storedInjections = () =>
      page.evaluate(() =>
        JSON.parse(localStorage.getItem('ergogen:injection') ?? '[]')
      );
    await page.addInitScript(
      ({ config, key }) => localStorage.setItem(key, JSON.stringify(config)),
      { config: configPlacing('flag_shape_1'), key: CONFIG_LOCAL_STORAGE_KEY }
    );
    await page.goto('/');
    await showOutlines(page);
    await loadOutlineFile(page, file);
    await expect
      .poll(storedInjections)
      .toEqual([['outline', 'flag_shape', svg]]);

    // Act: load the file again, and keep both outlines.
    await loadOutlineFile(page, file);
    await page.getByRole('button', { name: 'Keep both outlines' }).click();
    await hideSettings(page);

    // Assert
    await expect.poll(storedInjections).toEqual([
      ['outline', 'flag_shape', svg],
      ['outline', 'flag_shape_1', svg],
    ]);
    await expect(downloadDxf(page, 'flag')).toBeVisible({ timeout: 30_000 });
    await expect(errorBanner(page)).toBeHidden();

    // Act: open the outline in the editor.
    await showOutlines(page);
    await page.getByText('flag_shape_1', { exact: true }).click();

    // Assert: the editor shows the SVG and highlights it as XML.
    await expect(
      page.getByRole('textbox', { name: 'Outline name' })
    ).toHaveValue('flag_shape_1');
    await expect.poll(() => editorModels(page)).toContainEqual(['xml', svg]);
  });

  test('highlights an SVG outline as XML when the settings open again with it selected', async ({
    page,
  }) => {
    // Arrange
    const svg = `<svg><path d="${flagPath}" /></svg>`;
    const languagesOfOutline = async () =>
      (await editorModels(page))
        .filter(([, content]) => content === svg)
        .map(([language]) => language);
    // The test reads only the editor, so no generation needs to run for the
    // edits of the settings.
    await page.addInitScript(
      ({ config, key }) => {
        localStorage.setItem(key, JSON.stringify(config));
        localStorage.setItem('ergogen:config:autoGen', 'false');
      },
      { config: configPlacing('flag_shape'), key: CONFIG_LOCAL_STORAGE_KEY }
    );
    await page.goto('/');
    await showOutlines(page);
    await loadOutlineFile(page, {
      name: 'flag_shape.svg',
      buffer: Buffer.from(svg),
    });
    await page.getByText('flag_shape', { exact: true }).click();
    await expect.poll(languagesOfOutline).toEqual(['xml']);

    // Act
    await hideSettings(page);
    await page.getByRole('button', { name: 'Show settings panel' }).click();

    // Assert
    await expect(
      page.getByRole('textbox', { name: 'Outline name' })
    ).toHaveValue('flag_shape');
    await expect.poll(languagesOfOutline).toEqual(['xml']);
  });

  test('generates the .svg and .js outlines of a repository and of a submodule in its outlines folder', async ({
    page,
  }) => {
    // Arrange
    const svgOutline = (path: string) =>
      `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}" /></svg>\n`;
    const jsOutline = (path: string) =>
      `const svg = require('../svg');\n\nmodule.exports = svg.outline(['${path}']);\n`;
    const outlines = ['frame', 'bracket', 'plate', 'tab'];
    await serveGitHubRepositories(page, {
      'svg-owner/svg-keyboard': {
        'config.yaml': `points:
  zones:
    matrix:
outlines:
  frame:
    - what: frame
      where: true
  bracket:
    - what: bracket
      where: true
  plate:
    - what: shared/plate
      where: true
  tab:
    - what: shared/tab
      where: true
`,
        'outlines/frame.svg': svgOutline('M 0 0 L 40 0 L 40 20 L 0 20 Z'),
        'outlines/bracket.js': jsOutline('M 0 0 L 10 0 L 10 5 Z'),
        '.gitmodules':
          '[submodule "outlines/shared"]\n\tpath = outlines/shared\n\turl = https://github.com/svg-owner/svg-shapes.git\n',
      },
      'svg-owner/svg-shapes': {
        'plate.svg': svgOutline('M 0 0 L 30 0 L 30 30 L 0 30 Z'),
        'tab.js': jsOutline('M 0 0 L 4 0 L 4 8 L 0 8 Z'),
      },
    });
    await page.goto('/');

    // Act
    await page
      .getByRole('textbox', { name: 'Repository URL or path' })
      .fill('svg-owner/svg-keyboard');
    await page
      .getByRole('button', { name: 'Load configuration from repository' })
      .click();

    // Assert
    for (const outline of outlines) {
      await expect(downloadDxf(page, outline)).toBeVisible({
        timeout: 30_000,
      });
    }
    await expect(errorBanner(page)).toBeHidden();
    await expect(warningBanner(page)).toBeHidden();

    // Act: the outlines stay SVG and JavaScript in the storage of the page.
    await page.reload();

    // Assert
    for (const outline of outlines) {
      await expect(downloadDxf(page, outline)).toBeVisible({
        timeout: 30_000,
      });
    }
    await expect(errorBanner(page)).toBeHidden();
  });

  test('skips an SVG file that Ergogen rejects with a warning, and a built-in example still generates', async ({
    page,
  }) => {
    // Arrange: a group moves the path. The parser of earlier builds took the
    // path and left out the move.
    const reason =
      'SVG outline "bent" has a transform on <g> affecting path 0, transforms are not supported! Flatten transforms before exporting.';
    // The test opens two pages in this tab, and only the first gets the
    // configuration.
    await page.addInitScript(
      ({ config, key }) => {
        if (!sessionStorage.getItem('arranged')) {
          sessionStorage.setItem('arranged', 'yes');
          localStorage.setItem(key, JSON.stringify(config));
        }
      },
      { config: configPlacing('bent'), key: CONFIG_LOCAL_STORAGE_KEY }
    );
    await page.goto('/');

    // Act
    await showOutlines(page);
    await loadOutlineFile(page, {
      name: 'bent.svg',
      buffer: Buffer.from(
        `<svg><g transform="translate(5 5)"><path d="${flagPath}" /></g></svg>`
      ),
    });
    await hideSettings(page);

    // Assert: the configuration uses the outline, so it does not generate.
    await expect(
      page.getByText(`Outline "bent" could not be loaded: ${reason}`)
    ).toBeVisible({ timeout: 30_000 });

    // Act
    await page.goto('/new');
    await page.getByLabel('Load Tiny20 example', { exact: true }).click();

    // Assert
    await expect(downloadDxf(page, 'plate')).toBeVisible({ timeout: 30_000 });
    await expect(errorBanner(page)).toBeHidden();
    await expect(
      page.getByText(`Skipped outline "bent": ${reason}`)
    ).toBeVisible();
  });

  test.describe('saved by an earlier build as JavaScript', () => {
    for (const [form, savedOutline] of [
      [
        'with the svg module of Ergogen 4.3.0',
        `const svg = require('../svg');

module.exports = svg.outline([
    "${flagPath}"
]);`,
      ],
      [
        'with the svg_paths_to_outline helper of earlier engines',
        `const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
        "${flagPath}"
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`,
      ],
    ]) {
      test(`generates an outline ${form}`, async ({ page }) => {
        // Arrange
        await page.addInitScript(
          ({ config, configKey, injections }) => {
            localStorage.setItem(configKey, JSON.stringify(config));
            localStorage.setItem(
              'ergogen:injection',
              JSON.stringify(injections)
            );
          },
          {
            config: configPlacing('saved_flag'),
            configKey: CONFIG_LOCAL_STORAGE_KEY,
            injections: [['outline', 'saved_flag', savedOutline]],
          }
        );

        // Act
        await page.goto('/');

        // Assert
        await expect(downloadDxf(page, 'flag')).toBeVisible({
          timeout: 30_000,
        });
        await expect(errorBanner(page)).toBeHidden();
      });
    }
  });
});
