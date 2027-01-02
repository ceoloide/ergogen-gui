import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { isAnalyticsHost } from './journeys/app';
import { MULTI_CONFIG_STORAGE_KEY } from '../src/shared/storage/keys';

const repository = 'owner/repository';
const forgejoOrigin = 'https://git.example';
const config = `# The config.yaml of ${repository} on git.example
points:
  zones:
    matrix:
`;
const noHostMessage =
  'Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)';

const indexHtmlFontOrigins = ['https://fonts.googleapis.com'];

const savedConfig = `# The saved config of a returning user
points:
  zones:
    matrix:
outlines:
  saved_plate:
    - what: rectangle
      where: true
      size: 18
`;

/** Opens the app as a user who saved a config on an earlier visit. */
async function seedSavedConfig(page: Page) {
  const now = new Date().toISOString();
  const container = {
    version: 2,
    activeConfigId: 'saved',
    configs: [
      {
        id: 'saved',
        name: 'Saved Config',
        config: savedConfig,
        createdAt: now,
        updatedAt: now,
      },
    ],
  };
  await page.addInitScript(
    ({ key, value }) => localStorage.setItem(key, value),
    { key: MULTI_CONFIG_STORAGE_KEY, value: JSON.stringify(container) }
  );
}

// Also leaves out the analytics script, which the root build asks for because
// it has a tag ID (see playwright.config.mts).
function withoutFonts(urls: string[]) {
  return urls.filter((url) => {
    const { origin, hostname } = new URL(url);
    return !indexHtmlFontOrigins.includes(origin) && !isAnalyticsHost(hostname);
  });
}

function recordRequestsToOtherHosts(page: Page, appURL: string) {
  const appOrigin = new URL(appURL).origin;
  const urls: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== appOrigin) urls.push(request.url());
  });
  return urls;
}

async function serveForgejoConfig(page: Page, origin: string) {
  const configPath = `/api/v1/repos/${repository}/raw/config.yaml`;
  await page.route(
    (url) => url.origin === origin,
    (route) => {
      const url = new URL(route.request().url());
      return url.pathname === configPath &&
        url.searchParams.get('ref') === 'main'
        ? route.fulfill({ body: config })
        : route.fulfill({ status: 404, body: 'Not Found' });
    }
  );
}

test.describe('Repository in the address', () => {
  for (const parameter of ['forgejo', 'gitea']) {
    test(`?${parameter}= without a host sends no request and shows the error of the Welcome page`, async ({
      page,
      baseURL,
    }) => {
      const requests = recordRequestsToOtherHosts(page, baseURL!);

      await page.goto(`/?${parameter}=${repository}`);

      await expect(
        page.getByText(noHostMessage, { exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole('heading', { name: 'Ergogen Web UI' })
      ).toBeVisible();
      await expect(
        page.getByRole('progressbar', { name: 'Loading' })
      ).toBeHidden();
      await page.waitForLoadState('networkidle');
      expect(
        withoutFonts(requests),
        'the requests to another host than the app and its fonts'
      ).toEqual([]);
    });

    test(`?${parameter}= without a host keeps the error of the Welcome page for a returning user`, async ({
      page,
      baseURL,
    }) => {
      await seedSavedConfig(page);
      const requests = recordRequestsToOtherHosts(page, baseURL!);

      await page.goto(`/?${parameter}=${repository}`);

      await expect(
        page.getByRole('code'),
        'the editor, with the saved config'
      ).toContainText('The saved config of a returning user');
      await expect(
        page.getByText('saved_plate.dxf', { exact: true }),
        'the output of the saved config, whose generation once cleared the error'
      ).toBeVisible({ timeout: 30_000 });
      await page.waitForLoadState('networkidle');
      await expect(
        page.getByText(noHostMessage, { exact: true })
      ).toBeVisible();
      await expect(
        page.getByRole('progressbar', { name: 'Loading' })
      ).toBeHidden();
      expect(
        withoutFonts(requests),
        'the requests to another host than the app and its fonts'
      ).toEqual([]);
    });
  }

  test('?forgejo= with a host but no repository keeps the load error for a returning user', async ({
    page,
    baseURL,
  }) => {
    await seedSavedConfig(page);
    const requests = recordRequestsToOtherHosts(page, baseURL!);

    await page.goto('/?forgejo=https://git.example/onlyone');

    await expect(
      page.getByText('saved_plate.dxf', { exact: true }),
      'the output of the saved config, whose generation once cleared the error'
    ).toBeVisible({ timeout: 30_000 });
    await page.waitForLoadState('networkidle');
    await expect(
      page.getByText(
        'Failed to load from remote repository: Invalid Forgejo/Gitea URL. Must contain owner and repository name.',
        { exact: true }
      )
    ).toBeVisible();
    await expect(
      page.getByRole('progressbar', { name: 'Loading' })
    ).toBeHidden();
    expect(
      withoutFonts(requests),
      'the requests to another host than the app and its fonts'
    ).toEqual([]);
  });

  test('an empty ?forgejo= generates the saved config of a returning user', async ({
    page,
    baseURL,
  }) => {
    await seedSavedConfig(page);
    const requests = recordRequestsToOtherHosts(page, baseURL!);

    await page.goto('/?forgejo=');

    await expect(
      page.getByText('saved_plate.dxf', { exact: true }),
      'the output of the saved config'
    ).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(noHostMessage)).toHaveCount(0);
    expect(
      withoutFonts(requests),
      'the requests to another host than the app and its fonts'
    ).toEqual([]);
  });

  // A page reads Retry-After only when the host lists it in
  // Access-Control-Expose-Headers.
  for (const { exposed, wait } of [
    { exposed: true, wait: 'Please wait 2 minutes' },
    { exposed: false, wait: 'Please wait' },
  ]) {
    test(`a 429 of git.example${exposed ? ' that exposes Retry-After' : ''} stops the load and names the host`, async ({
      page,
      baseURL,
    }) => {
      await page.route(
        (url) => url.origin === forgejoOrigin,
        (route) =>
          route.fulfill({
            status: 429,
            headers: {
              'Access-Control-Allow-Origin': '*',
              ...(exposed
                ? { 'Access-Control-Expose-Headers': 'Retry-After' }
                : {}),
              'Retry-After': '120',
            },
            body: 'Too Many Requests',
          })
      );
      const requests = recordRequestsToOtherHosts(page, baseURL!);

      await page.goto(`/?forgejo=git.example/${repository}`);

      await expect(
        page.getByText(
          `Failed to load from remote repository: Too many requests to git.example. ${wait} and try again.`,
          { exact: true }
        )
      ).toBeVisible({ timeout: 30_000 });
      await page.waitForLoadState('networkidle');
      expect(
        withoutFonts(requests),
        'the requests to another host than the app and its fonts'
      ).toEqual([
        `${forgejoOrigin}/api/v1/repos/${repository}/raw/config.yaml?ref=main`,
      ]);
    });
  }

  for (const { value, returningUser } of [
    { value: `git.example/${repository}`, returningUser: false },
    { value: `https://git.example/${repository}`, returningUser: false },
    { value: `git.example/${repository}`, returningUser: true },
  ]) {
    const parameter = value.startsWith('https://') ? 'gitea' : 'forgejo';
    const user = returningUser ? ' for a returning user' : '';
    test(`?${parameter}=${value} loads the repository from git.example${user}`, async ({
      page,
      baseURL,
    }) => {
      if (returningUser) await seedSavedConfig(page);
      await serveForgejoConfig(page, forgejoOrigin);
      const requests = recordRequestsToOtherHosts(page, baseURL!);

      await page.goto(`/?${parameter}=${value}`);

      await expect(
        page.getByRole('code'),
        'the editor, with the config.yaml of git.example'
      ).toContainText(`The config.yaml of ${repository} on git.example`, {
        timeout: 30_000,
      });
      const repositoryRequests = requests.filter((url) =>
        url.includes(repository)
      );
      expect(
        repositoryRequests,
        `the requests to another host that name ${repository}`
      ).toContainEqual(
        `${forgejoOrigin}/api/v1/repos/${repository}/raw/config.yaml?ref=main`
      );
      expect(
        repositoryRequests.filter(
          (url) => new URL(url).origin !== forgejoOrigin
        ),
        `the requests that name ${repository}, to another host than git.example`
      ).toEqual([]);
    });
  }
});
