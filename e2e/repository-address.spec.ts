import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';

const repository = 'owner/repository';
const forgejoOrigin = 'https://git.example';
const config = `# The config.yaml of ${repository} on git.example
points:
  zones:
    matrix:
`;
const noHostMessage =
  'Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)';

// The stylesheets of fonts that index.html links on every page.
const fontOrigins = ['https://fonts.googleapis.com'];

// The URL of each request that the page sends to another host than the app.
function recordRequests(page: Page, appURL: string) {
  const appOrigin = new URL(appURL).origin;
  const urls: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== appOrigin) urls.push(request.url());
  });
  return urls;
}

// Serves config.yaml of the repository on the branch main at the origin, as
// the API of Forgejo does. Every other path answers 404.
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
      const requests = recordRequests(page, baseURL!);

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
        requests.filter((url) => !fontOrigins.includes(new URL(url).origin)),
        'the requests to another host than the app and its fonts'
      ).toEqual([]);
    });
  }

  for (const value of [
    `git.example/${repository}`,
    `https://git.example/${repository}`,
  ]) {
    const parameter = value.startsWith('https://') ? 'gitea' : 'forgejo';
    test(`?${parameter}=${value} loads the repository from git.example`, async ({
      page,
      baseURL,
    }) => {
      await serveForgejoConfig(page, forgejoOrigin);
      const requests = recordRequests(page, baseURL!);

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
