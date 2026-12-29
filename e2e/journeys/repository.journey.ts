import type { Page, Route } from '@playwright/test';
import {
  download,
  markerBoardFiles,
  markerBoardFootprints,
  markerFootprint,
  newContextPage,
  openOutputs,
  pcbFootprints,
} from './app';
import { test, expect } from './journey';

// A repository that exists only in this journey, on each host.
const repository = 'journey-owner/journey-keyboard';

// Codeberg, and a Forgejo host that exists only in this journey. Both answer
// the API of Forgejo, which Gitea shares. A link to a repository on one of
// them chooses its provider in `Repository provider source`. The Forgejo host
// gets a link to the repository and a link to its config.yaml, which the app
// reads in different ways. `key` names the result in `observed`.
const forgejoLinks = [
  {
    name: 'Codeberg',
    key: 'codeberg',
    origin: 'https://codeberg.org',
    link: `https://codeberg.org/${repository}`,
  },
  {
    name: 'Forgejo',
    key: 'forgejo',
    origin: 'https://forgejo.journey.test',
    link: `https://forgejo.journey.test/${repository}`,
  },
  {
    name: 'Forgejo config.yaml',
    key: 'forgejoConfig',
    origin: 'https://forgejo.journey.test',
    link: `https://forgejo.journey.test/${repository}/src/branch/main/config.yaml`,
  },
];

const errorBanner = (page: Page) =>
  page.getByRole('button', { name: 'Close error message' });
const providerTrigger = (page: Page, provider: string) =>
  page.getByRole('button', {
    name: `Repository provider source: ${provider}`,
    exact: true,
  });
const providerOption = (page: Page, provider: string) =>
  page.getByRole('option', { name: provider, exact: true });
const downloadBoard = (page: Page) =>
  page.getByLabel('Download board.kicad_pcb', { exact: true });

const notFound = (route: Route) =>
  route.fulfill({ status: 404, body: 'Not Found' });

// The files below the folder, as the contents API of each host lists them.
const filesIn = (files: Record<string, string>, folder: string) =>
  Object.keys(files)
    .filter((path) => path.startsWith(`${folder}/`))
    .map((path) => ({ name: path.split('/').pop(), path, type: 'file' }));

// Serves the files of the repository on the branch main as GitHub does. The
// content of a file comes from raw.githubusercontent.com, and the list of the
// files in a folder from the contents API of api.github.com. Any other path
// answers 404. Returns the paths of the files that the app read, in order.
async function serveGitHubRepository(
  page: Page,
  files: Record<string, string>
) {
  const read: string[] = [];
  const pathAfter = (route: Route, prefix: string) =>
    new URL(route.request().url()).pathname.slice(prefix.length);

  await page.route(
    `https://raw.githubusercontent.com/${repository}/main/**`,
    (route) => {
      const path = pathAfter(route, `/${repository}/main/`);
      const body = files[path];
      if (body === undefined) return notFound(route);
      read.push(path);
      return route.fulfill({ body });
    }
  );
  await page.route(
    `https://api.github.com/repos/${repository}/contents/**`,
    (route) => {
      const folder = pathAfter(route, `/repos/${repository}/contents/`);
      const items = filesIn(files, folder);
      return items.length ? route.fulfill({ json: items }) : notFound(route);
    }
  );
  return read;
}

// Serves the files of the repository on the branch main as the API of
// Forgejo does at the origin. The content of a file comes from
// /raw/<path>?ref=main, and the list of the files in a folder from
// /contents/<folder>?ref=main. Any other path or branch answers 404. Returns
// the paths of the files that the app read, in order.
async function serveForgejoRepository(
  page: Page,
  origin: string,
  files: Record<string, string>
) {
  const read: string[] = [];
  const api = `/api/v1/repos/${repository}/`;
  await page.route(
    (url) => url.origin === origin && url.pathname.startsWith(api),
    (route) => {
      const url = new URL(route.request().url());
      const [kind, ...rest] = url.pathname.slice(api.length).split('/');
      const path = rest.join('/');
      if (url.searchParams.get('ref') !== 'main') return notFound(route);
      const body = files[path];
      if (kind === 'raw' && body !== undefined) {
        read.push(path);
        return route.fulfill({ body });
      }
      const items = kind === 'contents' ? filesIn(files, path) : [];
      return items.length ? route.fulfill({ json: items }) : notFound(route);
    }
  );
  return read;
}

test('opens the configuration and the footprints of a repository on GitHub, Codeberg, and a Forgejo host', async ({
  page,
  browser,
  baseURL,
  journey,
}) => {
  const read = await serveGitHubRepository(page, markerBoardFiles);

  await journey.step('Open the app', async () => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeVisible();
  });

  await journey.step('Open the provider menu with the keyboard', async () => {
    await providerTrigger(page, 'GitHub').focus();
    await page.keyboard.press('Enter');
    await expect(providerTrigger(page, 'GitHub')).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    await expect(providerOption(page, 'GitHub')).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(providerOption(page, 'Codeberg')).toBeFocused();
  });

  await journey.step('Choose Codeberg with the keyboard', async () => {
    await page.keyboard.press('Enter');
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(providerTrigger(page, 'Codeberg')).toBeFocused();
  });

  // The load below names no host, so it reads from GitHub only if this choice
  // counts.
  await journey.step('Choose GitHub again with the keyboard', async () => {
    await page.keyboard.press('Space');
    await expect(providerOption(page, 'Codeberg')).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Space');
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(providerTrigger(page, 'GitHub')).toBeFocused();
  });

  await journey.step('Leave the provider menu with Tab', async () => {
    await page.keyboard.press('Enter');
    await expect(providerOption(page, 'GitHub')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('listbox')).toBeHidden();
    await expect(
      page.getByRole('textbox', { name: 'Repository URL or path' })
    ).toBeFocused();
  });

  await journey.step(`Load ${repository} From Repo`, async () => {
    await page
      .getByRole('textbox', { name: 'Repository URL or path' })
      .fill(repository);
    await page
      .getByRole('button', { name: 'Load configuration from repository' })
      .click();
    await expect(
      page.getByRole('code'),
      'the editor, with the config.yaml of the repository'
    ).toContainText(`what: ${markerFootprint.name}`, { timeout: 30_000 });
    journey.observe('read', [...read]);
  });

  await journey.step('Wait for the outputs', async () => {
    await expect(
      downloadBoard(page),
      `board.kicad_pcb, which needs the footprint ${markerFootprint.name} of the repository`
    ).toBeVisible({ timeout: 30_000 });
    await expect(errorBanner(page)).toBeHidden();
  });

  await journey.step('Download board.kicad_pcb from Outputs', async () => {
    await openOutputs(page);
    const file = await download(page, downloadBoard(page));
    const footprints = pcbFootprints(file.content.toString('utf8'));
    expect(
      footprints,
      'the footprints of the downloaded board.kicad_pcb'
    ).toEqual(markerBoardFootprints);
    journey.observe('pcb', { name: file.name, footprints });
  });

  // Each link gets a new browser context with empty storage, which reaches
  // no other host, so only the host of the link can give the configuration
  // and the footprint.
  for (const { name, key, origin, link } of forgejoLinks) {
    const visitor = await newContextPage(browser, baseURL!);
    journey.follow(visitor);
    const hostRead = await serveForgejoRepository(
      visitor,
      origin,
      markerBoardFiles
    );
    // Each request that names the repository, on any host.
    const repositoryRequests: string[] = [];
    visitor.on('request', (request) => {
      if (request.url().includes(repository)) {
        repositoryRequests.push(request.url());
      }
    });

    await journey.step(`Open the app for ${name}`, async () => {
      await visitor.goto('/');
      await expect(
        visitor.getByRole('heading', { name: 'Ergogen Web UI' })
      ).toBeVisible();
    });

    await journey.step(`Load the ${name} link From Repo`, async () => {
      await visitor
        .getByRole('textbox', { name: 'Repository URL or path' })
        .fill(link);
      await visitor
        .getByRole('button', { name: 'Load configuration from repository' })
        .click();
      await expect(
        visitor.getByRole('code'),
        `the editor, with the config.yaml of the ${name} link`
      ).toContainText(`what: ${markerFootprint.name}`, { timeout: 30_000 });
      expect(
        repositoryRequests.filter((url) => new URL(url).origin !== origin),
        `the requests for ${repository} to another host than ${origin}`
      ).toEqual([]);
    });

    await journey.step(
      `Download board.kicad_pcb of the ${name} link`,
      async () => {
        await expect(
          downloadBoard(visitor),
          `board.kicad_pcb, which needs the footprint ${markerFootprint.name} of the ${name} link`
        ).toBeVisible({ timeout: 30_000 });
        await expect(errorBanner(visitor)).toBeHidden();
        await openOutputs(visitor);
        const file = await download(visitor, downloadBoard(visitor));
        const footprints = pcbFootprints(file.content.toString('utf8'));
        expect(
          footprints,
          `the footprints of board.kicad_pcb from the ${name} link`
        ).toEqual(markerBoardFootprints);
        journey.observe(key, {
          link,
          read: [...hostRead],
          requests: [...repositoryRequests],
          pcb: { name: file.name, footprints },
        });
      }
    );

    await visitor.context().close();
  }
});
