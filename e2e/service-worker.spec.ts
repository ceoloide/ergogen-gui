import fs from 'node:fs';
import type { Page, Response } from '@playwright/test';
import { test, expect } from './fixtures';
import { makeShooter } from './utils/screenshots';
import {
  appBase,
  expectDecodedImages,
  waitForServiceWorkerControl,
  welcomeImages,
} from './utils/baseAssets';
import {
  withEngineLink,
  type EngineLink,
} from '../scripts/llms/engine-link.mts';

const IMAGE_CACHE = 'public-images-v1';

/** Stands in for the engine item of llms.txt when comparing the rest. */
const anyEngine: EngineLink = {
  title: 'engine',
  url: 'engine',
  note: 'engine',
};

/** Reads the runtime image cache without creating it. */
const cachedImageUrls = (page: Page) =>
  page.evaluate(async (name) => {
    if (!(await caches.has(name))) return [];
    const cache = await caches.open(name);
    return (await cache.keys()).map((request) => request.url);
  }, IMAGE_CACHE);

/** Fetches a URL from the page, through its service worker. */
const fetchFromPage = (page: Page, url: string) =>
  page.evaluate(async (target) => {
    try {
      const response = await fetch(target);
      return {
        status: response.status,
        type: response.headers.get('content-type'),
      };
    } catch {
      return 'network error';
    }
  }, url);

test.use({ serviceWorkers: 'allow' });

// Runs against the root build and the subpath build (see playwright.config.mts).
test.describe('Service worker', () => {
  test('serves the precached logo and runtime-cached previews and favicon offline', async ({
    page,
    context,
    baseURL,
  }) => {
    // Arrange: the first visit installs the worker; the reload is controlled
    const shoot = makeShooter(page, test.info());
    const base = appBase(baseURL);
    const { previews, logo } = welcomeImages(page);
    await page.goto('new');
    expect(await waitForServiceWorkerControl(page)).toEqual({
      scope: base,
      script: `${base}service-worker.js`,
    });

    // Act: real requests through the worker prime its runtime cache
    await page.reload();
    await expectDecodedImages(previews, `${base}images/previews/`);
    await expectDecodedImages(logo, `${base}ergogen.png`);
    const previewUrls = await previews.evaluateAll((nodes) =>
      (nodes as HTMLImageElement[]).map((image) => image.currentSrc)
    );

    // Assert
    await expect
      .poll(() => cachedImageUrls(page))
      .toEqual(expect.arrayContaining(previewUrls));
    expect(await cachedImageUrls(page)).not.toContain(`${base}ergogen.png`);

    // Act: the favicon is cached the same way
    expect(await fetchFromPage(page, `${base}favicon.ico`)).toEqual({
      status: 200,
      type: 'image/x-icon',
    });

    // Assert
    await expect
      .poll(() => cachedImageUrls(page))
      .toContain(`${base}favicon.ico`);

    // Act: reload without a network
    await context.setOffline(true);
    const offlineImages: Response[] = [];
    page.on('response', (response) => {
      const path = response.url().slice(base.length);
      if (path.startsWith('images/') || path === 'ergogen.png') {
        offlineImages.push(response);
      }
    });
    const documentResponse = await page.reload();

    // Assert: the shell and logo come from the precache, the previews from the runtime cache
    expect(documentResponse?.fromServiceWorker()).toBe(true);
    await expect(page.getByText('Ergogen Web UI')).toBeVisible();
    await expectDecodedImages(previews, `${base}images/previews/`);
    await expectDecodedImages(logo, `${base}ergogen.png`);
    expect(offlineImages.map((response) => response.url()).sort()).toEqual(
      [...previewUrls, `${base}ergogen.png`].sort()
    );
    for (const response of offlineImages) {
      expect(response.fromServiceWorker()).toBe(true);
      expect(response.status()).toBe(200);
    }
    expect(await fetchFromPage(page, `${base}favicon.ico`)).toEqual({
      status: 200,
      type: 'image/x-icon',
    });
    // The network really is down, for the page and for the worker: an image
    // the worker never cached cannot load.
    const [uncachedImage] = fs.readdirSync('public/images/changelog');
    expect(
      await fetchFromPage(page, `${base}images/changelog/${uncachedImage}`)
    ).toBe('network error');
    expect(await fetchFromPage(page, `${base}build-id.txt`)).toBe(
      'network error'
    );
    await previews.first().scrollIntoViewIfNeeded();
    await shoot(`${test.info().project.name}-offline-welcome`);
  });

  test('precaches the logo and Ergogen worker but not the autorouter worker', async ({
    request,
    baseURL,
  }) => {
    // Arrange
    const base = appBase(baseURL);

    // Act
    const response = await request.get(`${base}service-worker.js`);
    const script = await response.text();

    // Assert: the precache manifest names each hashed chunk it precaches. The
    // runtime route of the autorouter worker names only its prefix.
    expect(response.status()).toBe(200);
    expect(script).toContain('"url":"ergogen.png"');
    expect(script).toMatch(/assets\/ergogen\.worker-[\w-]+\.js/);
    expect(script).not.toMatch(/autorouter\.worker-[\w-]+\.js/);
  });

  test('keeps the code of the autorouter in the chunk of its worker alone', async ({
    request,
    baseURL,
  }) => {
    // Arrange: text that only the autorouter's code holds, one from its
    // router and one from its KiCad reader.
    const markers = ['layerDirections[', 'malformed decimal number'];
    const base = appBase(baseURL);
    const serviceWorker = await (
      await request.get(`${base}service-worker.js`)
    ).text();
    const precachedScripts = [
      ...serviceWorker.matchAll(/"url":"([^"]+\.js)"/g),
    ].map(([, url]) => url);

    // Act
    const scripts = await Promise.all(
      precachedScripts.map(async (url) => ({
        url,
        text: await (await request.get(`${base}${url}`)).text(),
      }))
    );
    const workerUrl = scripts
      .map(({ text }) => text.match(/assets\/autorouter\.worker-[\w-]+\.js/))
      .find((match) => match !== null)?.[0];
    const worker = await (await request.get(`${base}${workerUrl}`)).text();

    // Assert: the main chunk names the worker's chunk, which alone holds the
    // autorouter, and no precached script holds any of it.
    expect(precachedScripts).toContainEqual(
      expect.stringMatching(/^assets\/index-[\w-]+\.js$/)
    );
    expect(workerUrl).toBeDefined();
    for (const marker of markers) {
      expect(worker).toContain(marker);
      expect(
        scripts
          .filter(({ text }) => text.includes(marker))
          .map(({ url }) => url)
      ).toEqual([]);
    }
  });

  test('serves llms.txt and llms-full.txt from the server as plain text', async ({
    page,
    baseURL,
  }) => {
    // Arrange: a service worker controls the app
    const base = appBase(baseURL);
    await page.goto('new');
    expect(await waitForServiceWorkerControl(page)).toEqual({
      scope: base,
      script: `${base}service-worker.js`,
    });

    for (const file of ['llms.txt', 'llms-full.txt']) {
      // Act: a navigation inside the scope of the worker
      const response = await page.goto(`${base}${file}`);

      // Assert: the server answers with the public file, not the app shell
      expect(response, file).not.toBeNull();
      expect(response!.status(), file).toBe(200);
      expect(response!.headers()['content-type'], file).toMatch(
        /^text\/plain\b/
      );
      expect(response!.fromServiceWorker(), file).toBe(false);
      const served = await response!.body();
      const committed = fs.readFileSync(`public/${file}`);
      if (file === 'llms.txt') {
        // The build links the engine that it runs, which ERGOGEN_VERSION can
        // select, so only the rest of llms.txt matches the public file.
        expect(withEngineLink(served.toString(), anyEngine), file).toBe(
          withEngineLink(committed.toString(), anyEngine)
        );
      } else {
        expect(served.equals(committed), file).toBe(true);
      }
    }
  });
});
