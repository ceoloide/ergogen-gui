import { execFile, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { isAnalyticsHost } from './journeys/app';
import { CONTROL_HOST } from './release-image/observe-steps.mts';

// `pnpm release:image` (scripts/release/release-image.mts) against the slide
// that the owner exported for the release of 2026-07-16.
// release-image/slide-2026-07-16.png is that export, scaled from 2000 by 1125
// pixels down to 960 by 540 with a Lanczos filter, and
// release-image/screenshot-2026-07-16.png is the screenshot on that slide.

const root = path.join(__dirname, '..');
const fixture = (name: string) => path.join(__dirname, 'release-image', name);

const run = promisify(execFile);
const releaseImage = (args: string[], env = process.env) =>
  run('pnpm', ['release:image', ...args], { cwd: root, env });

// The rounded frame on the slide spans x 83.8 to 876.2 and y 66.6 to 473.4.
// These are the 12 by 12 pixel squares in its corners.
const corners = [84, 864].flatMap((left) =>
  [67, 461].map((top) => ({ left, top, size: 12 }))
);

// Differences are in levels from 0 to 255. The picture of the script differs
// from the slide by 0.83 on average and by up to 11 in a corner, since
// Chromium scales and smooths edges differently from Google Slides. A frame 2
// pixels to a side differs by 2.7 or more on average and by 61 or more in a
// corner. A corner radius 1 pixel larger or smaller differs by 30 or more in
// a corner.
const MEAN_LIMIT = 1.5;
const CORNER_LIMIT = 20;

const pngSize = (png: Buffer) => ({
  width: png.readUInt32BE(16),
  height: png.readUInt32BE(20),
});

/**
 * The mean difference of all channels of all pixels of two pictures of the
 * same size, and the largest difference of a channel inside the corners.
 */
async function difference(page: Page, picture: Buffer, slide: Buffer) {
  return page.evaluate(
    async ({ images, corners }) => {
      const decode = async (base64: string) => {
        const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
        const bitmap = await createImageBitmap(
          new Blob([bytes], { type: 'image/png' })
        );
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d')!;
        context.drawImage(bitmap, 0, 0);
        return context.getImageData(0, 0, bitmap.width, bitmap.height);
      };
      const [a, b] = await Promise.all([
        decode(images.picture),
        decode(images.slide),
      ]);
      const channel = (x: number, y: number, c: number) => {
        const i = (y * a.width + x) * 4 + c;
        const [levelA, levelB] = [a.data[i], b.data[i]];
        if (levelA === undefined || levelB === undefined) {
          throw new Error('The pictures do not have the same size');
        }
        return Math.abs(levelA - levelB);
      };
      let sum = 0;
      for (let y = 0; y < a.height; y++) {
        for (let x = 0; x < a.width; x++) {
          for (let c = 0; c < 3; c++) sum += channel(x, y, c);
        }
      }
      let corner = 0;
      for (const { left, top, size } of corners) {
        for (let y = top; y < top + size; y++) {
          for (let x = left; x < left + size; x++) {
            for (let c = 0; c < 3; c++) {
              corner = Math.max(corner, channel(x, y, c));
            }
          }
        }
      }
      return { mean: sum / (a.width * a.height * 3), corner };
    },
    {
      images: {
        picture: picture.toString('base64'),
        slide: slide.toString('base64'),
      },
      corners,
    }
  );
}

test('composes the picture of the release of 2026-07-16 like its slide', async ({
  page,
}, testInfo) => {
  const out = testInfo.outputPath('2026-07-16.png');

  await releaseImage([
    '--screenshot',
    fixture('screenshot-2026-07-16.png'),
    '--out',
    out,
  ]);

  const picture = readFileSync(out);
  await testInfo.attach('picture', { body: picture, contentType: 'image/png' });
  expect(pngSize(picture)).toEqual({ width: 960, height: 540 });
  const { mean, corner } = await difference(
    page,
    picture,
    readFileSync(fixture('slide-2026-07-16.png'))
  );
  expect(mean, 'the mean difference from the slide').toBeLessThanOrEqual(
    MEAN_LIMIT
  );
  expect(
    corner,
    'the largest difference from the slide in a corner of the frame'
  ).toBeLessThanOrEqual(CORNER_LIMIT);
});

test('captures the built app and composes a picture of 960 by 540 pixels', async ({
  baseURL,
}, testInfo) => {
  const out = testInfo.outputPath('capture.png');

  await releaseImage([
    '--url',
    `${baseURL}/`,
    '--steps',
    path.join(root, 'scripts', 'release', 'example-steps.mts'),
    '--out',
    out,
  ]);

  const picture = readFileSync(out);
  await testInfo.attach('picture', { body: picture, contentType: 'image/png' });
  expect(pngSize(picture)).toEqual({ width: 960, height: 540 });
});

const listen = async (server: Server) => {
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  return (server.address() as AddressInfo).port;
};

// A tag ID that starts with G-TEST makes the app send usage metrics from a
// loopback host, as a real tag ID does from a public host
// (isLiveTelemetryBlocked in src/utils/analytics.ts). The analytics journey
// builds the app in the same way.
const PLACEHOLDER_TAG_ID = 'G-TESTRELEASEIMAGE';

// Builds the app with the placeholder tag ID into a temporary folder and
// serves it with `vite preview` on a free loopback port, beside the servers of
// playwright.config.mts. The build of the root server there has already
// prepared the engine.
async function serveAppWithTag() {
  const outDir = mkdtempSync(path.join(tmpdir(), 'ergogen-gui-release-image-'));
  await run(
    'pnpm',
    ['exec', 'vite', 'build', '--outDir', outDir, '--emptyOutDir'],
    {
      cwd: root,
      env: {
        ...process.env,
        VITE_GTAG_ID: PLACEHOLDER_TAG_ID,
        VITE_PUBLIC_URL: '',
        PUBLIC_URL: '',
      },
    }
  );
  const probe = createServer();
  const port = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));
  const url = `http://127.0.0.1:${port}/`;
  // In its own process group, so that close() stops vite as well as pnpm.
  const server = spawn(
    'pnpm',
    [
      'exec',
      'vite',
      'preview',
      '--outDir',
      outDir,
      '--host',
      '127.0.0.1',
      '--port',
      String(port),
      '--strictPort',
      '--bypass-lock',
    ],
    { cwd: root, detached: true, stdio: 'ignore' }
  );
  const close = () => {
    process.kill(-server.pid!);
    rmSync(outDir, { recursive: true, force: true });
  };
  try {
    await expect
      .poll(async () => (await fetch(url).catch(() => undefined))?.ok, {
        timeout: 30_000,
      })
      .toBe(true);
  } catch (error) {
    close();
    throw error;
  }
  return { url, close };
}

// An HTTP proxy that records the host of each request it receives and
// refuses it. A browser that the environment points at this proxy sends it
// each request to a host on the network, so no request leaves the machine.
// Chromium connects to loopback addresses directly.
async function recordingProxy() {
  const hosts: string[] = [];
  const proxy = createServer((request, response) => {
    hosts.push(new URL(request.url!).hostname);
    response.writeHead(403).end();
  });
  proxy.on('connect', (request, socket) => {
    hosts.push(new URL(`https://${request.url}`).hostname);
    socket.end('HTTP/1.1 403 Forbidden\r\n\r\n');
  });
  const url = `http://127.0.0.1:${await listen(proxy)}`;
  return {
    hosts,
    // Both spellings, and no exceptions, so that no proxy of the environment
    // of the test takes its place.
    env: {
      http_proxy: url,
      https_proxy: url,
      HTTP_PROXY: url,
      HTTPS_PROXY: url,
      no_proxy: '',
      NO_PROXY: '',
    },
    close: () => new Promise((resolve) => proxy.close(resolve)),
  };
}

test('captures an app with an analytics tag and sends no usage metrics', async () => {
  test.setTimeout(180_000);
  const testInfo = test.info();
  const out = testInfo.outputPath('capture-with-tag.png');
  const observations = testInfo.outputPath('observations.json');
  const app = await serveAppWithTag();
  const proxy = await recordingProxy();

  try {
    await releaseImage(
      ['--url', app.url, '--steps', fixture('observe-steps.mts'), '--out', out],
      {
        ...process.env,
        ...proxy.env,
        RELEASE_IMAGE_OBSERVATIONS: observations,
      }
    );
  } finally {
    app.close();
    await proxy.close();
  }

  const { tagScripts, sendUsageMetrics } = JSON.parse(
    readFileSync(observations, 'utf8')
  );
  expect(tagScripts, 'the gtag.js scripts that the app added').toBe(1);
  expect(proxy.hosts, 'the hosts that reached the proxy').toContain(
    CONTROL_HOST
  );
  expect(
    proxy.hosts.filter(isAnalyticsHost),
    'the analytics hosts that a request left the browser for'
  ).toEqual([]);
  expect(sendUsageMetrics, 'Send usage metrics in the settings panel').toBe(
    true
  );
});

test('exits with 2 when an input file is missing', async () => {
  const missing = test.info().outputPath('missing');
  const out = test.info().outputPath('never.png');

  await expect(
    releaseImage(['--screenshot', `${missing}.png`, '--out', out]),
    'a missing screenshot'
  ).rejects.toMatchObject({ code: 2 });
  await expect(
    releaseImage([
      '--url',
      'about:blank',
      '--steps',
      `${missing}.mts`,
      '--out',
      out,
    ]),
    'a missing module of steps'
  ).rejects.toMatchObject({ code: 2 });
});
