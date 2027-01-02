// Makes the picture of a release: a screenshot of the app in a rounded frame
// on the background of .agents/skills/ergogen-gui-release-image/, 960 by 540
// pixels.
//
//   pnpm release:image --screenshot <file.png> --out <file.png> [options]
//   pnpm release:image --url <address> [--steps <module>] --out <file.png> [options]
//
// --screenshot composes the picture from a PNG file. --url opens the address
// in Chromium, in a window of 1280 by 657 CSS pixels, which has the shape of
// the frame. It runs the steps, takes a screenshot at twice that size, and
// composes the picture from it. The steps are a module whose default export
// receives the Playwright page, such as scripts/release/example-steps.mts.
// The browser sends no request to Google Analytics or Google Tag Manager.
//
// The screenshot fills the frame, and the frame cuts off what is left over.
//
//   --anchor top|center|bottom  the part of the screenshot that the frame
//                               keeps when it cuts it at the top or bottom;
//                               top by default
//   --zoom <x,y,width,height>   fill the frame with this region of the
//                               screenshot, in pixels of the screenshot
//   --scale 1|2                 2 makes a picture of 1920 by 1080 pixels
//
// Chromium renders the picture as an SVG. The frame and its shadow come from
// the slide of the release of 2026-07-16, measured by image diff.
// e2e/release-image.spec.ts compares a picture of this script with the export
// of that slide.
//
// Exit status: 0 when the picture is written, 1 when it could not be made,
// 2 when the arguments or the input files are wrong.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium, type Browser, type Page } from '@playwright/test';

const CANVAS = { width: 960, height: 540 };
// In pixels of the 960 by 540 picture.
const FRAME = { x: 83.764, y: 66.614, width: 792.472, height: 406.772 };
const RADIUS = 13.5;
// The blur is the standard deviation of the Gaussian.
const SHADOW = { dx: 1, dy: 1.5, blur: 7, opacity: 0.5 };
const BACKGROUND = new URL(
  '../../.agents/skills/ergogen-gui-release-image/background.png',
  import.meta.url
);

// A window of this width, and of the height that gives it the shape of the
// frame, shows the desktop layout of the app.
const CAPTURE_WIDTH = 1280;

// Google Tag Manager, where the app loads gtag.js from, and Google Analytics,
// where gtag.js sends usage metrics (src/shared/analytics/analytics.ts), on any
// subdomain. A capture blocks them, as an ad blocker would. It sends no usage
// metrics, and the settings of the app stay as a first visitor has them.
const ANALYTICS_HOSTS = /(^|\.)(googletagmanager|google-analytics)\.com$/;

// Where the anchor puts the screenshot, from 0 at the top to 1 at the bottom.
const ANCHORS = { top: 0, center: 0.5, bottom: 1 };
type Anchor = keyof typeof ANCHORS;

interface Size {
  width: number;
  height: number;
}

interface Region extends Size {
  x: number;
  y: number;
}

interface Composition {
  anchor: Anchor;
  zoom?: Region | undefined;
  scale: number;
}

type Steps = (page: Page) => Promise<void>;

type Source =
  { screenshot: string } | { url: string; steps?: string | undefined };

/** The arguments or the input files are wrong. */
class UsageError extends Error {}

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// The width and height are the first fields of the IHDR chunk, which comes
// first in every PNG file.
function pngSize(png: Buffer): Size {
  if (png.length < 24 || !png.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new UsageError('The screenshot must be a PNG file.');
  }
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

const dataUrl = (png: Buffer) =>
  `data:image/png;base64,${png.toString('base64')}`;

/**
 * The box of the screenshot, relative to the frame: scaled so that the region
 * covers the frame, centered from left to right, at the anchor from top to
 * bottom, and never so far that the frame shows past an edge of the
 * screenshot.
 */
function place(image: Size, region: Region, anchor: Anchor): Region {
  const scale = Math.max(
    FRAME.width / region.width,
    FRAME.height / region.height
  );
  const width = image.width * scale;
  const height = image.height * scale;
  const keepCovering = (offset: number, overhang: number) =>
    Math.min(0, Math.max(overhang, offset));
  return {
    x: keepCovering(
      -region.x * scale + (FRAME.width - region.width * scale) / 2,
      FRAME.width - width
    ),
    y: keepCovering(
      -region.y * scale +
        (FRAME.height - region.height * scale) * ANCHORS[anchor],
      FRAME.height - height
    ),
    width,
    height,
  };
}

function svg(screenshot: Buffer, box: Region) {
  const { x, y, width, height } = FRAME;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS.width}" height="${CANVAS.height}">
  <defs>
    <clipPath id="frame">
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${RADIUS}" />
    </clipPath>
    <filter id="shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="${CANVAS.width}" height="${CANVAS.height}">
      <feDropShadow dx="${SHADOW.dx}" dy="${SHADOW.dy}" stdDeviation="${SHADOW.blur}" flood-opacity="${SHADOW.opacity}" />
    </filter>
  </defs>
  <image href="${dataUrl(readFileSync(BACKGROUND))}" width="${CANVAS.width}" height="${CANVAS.height}" preserveAspectRatio="none" />
  <g filter="url(#shadow)">
    <image href="${dataUrl(screenshot)}" x="${x + box.x}" y="${y + box.y}" width="${box.width}" height="${box.height}" preserveAspectRatio="none" clip-path="url(#frame)" />
  </g>
</svg>`;
}

async function compose(
  browser: Browser,
  screenshot: Buffer,
  { anchor, zoom, scale }: Composition
): Promise<Buffer> {
  const image = pngSize(screenshot);
  const region = zoom ?? { x: 0, y: 0, ...image };
  if (
    region.width <= 0 ||
    region.height <= 0 ||
    region.x < 0 ||
    region.y < 0 ||
    region.x + region.width > image.width ||
    region.y + region.height > image.height
  ) {
    throw new UsageError(
      `The zoom region must lie inside the screenshot, which is ${image.width} by ${image.height} pixels.`
    );
  }
  const page = await browser.newPage({
    viewport: CANVAS,
    deviceScaleFactor: scale,
  });
  try {
    await page.setContent(
      `<body style="margin: 0">${svg(screenshot, place(image, region, anchor))}</body>`
    );
    return await page.screenshot();
  } finally {
    await page.close();
  }
}

async function capture(
  browser: Browser,
  url: string,
  steps: Steps | undefined
): Promise<Buffer> {
  const context = await browser.newContext({
    viewport: {
      width: CAPTURE_WIDTH,
      height: Math.round((CAPTURE_WIDTH * FRAME.height) / FRAME.width),
    },
    deviceScaleFactor: 2,
  });
  try {
    await context.route(
      ({ hostname }) => ANALYTICS_HOSTS.test(hostname),
      (route) => route.abort('blockedbyclient')
    );
    const page = await context.newPage();
    await page.goto(url);
    await steps?.(page);
    return await page.screenshot({ animations: 'disabled' });
  } finally {
    await context.close();
  }
}

function readScreenshot(file: string): Buffer {
  let png;
  try {
    png = readFileSync(file);
  } catch (error) {
    throw new UsageError((error as Error).message);
  }
  pngSize(png); // Throws when the file is not a PNG file.
  return png;
}

async function loadSteps(file: string): Promise<Steps> {
  let module;
  try {
    module = await import(pathToFileURL(resolve(file)).href);
  } catch (error) {
    throw new UsageError((error as Error).message);
  }
  const steps: unknown = module.default;
  if (typeof steps !== 'function') {
    throw new UsageError(`${file} must export a function as its default.`);
  }
  return steps as Steps;
}

/** Reads the input files, and returns how to get the screenshot. */
async function readSource(
  source: Source
): Promise<(browser: Browser) => Promise<Buffer>> {
  if ('screenshot' in source) {
    const screenshot = readScreenshot(source.screenshot);
    return () => Promise.resolve(screenshot);
  }
  const { url, steps: file } = source;
  const steps = file === undefined ? undefined : await loadSteps(file);
  return (browser) => capture(browser, url, steps);
}

const isFourNumbers = (
  numbers: number[]
): numbers is [number, number, number, number] =>
  numbers.length === 4 && numbers.every((n) => Number.isFinite(n));

function parseZoom(text: string): Region {
  const numbers = text.split(',').map(Number);
  if (!isFourNumbers(numbers)) {
    throw new UsageError(
      `--zoom takes four numbers, x,y,width,height, not ${text}.`
    );
  }
  const [x, y, width, height] = numbers;
  return { x, y, width, height };
}

const USAGE = `Usage:
  pnpm release:image --screenshot <file.png> --out <file.png> [options]
  pnpm release:image --url <address> [--steps <module>] --out <file.png> [options]

Options:
  --anchor top|center|bottom  the part of the screenshot that the frame keeps (top)
  --zoom <x,y,width,height>   fill the frame with this region of the screenshot
  --scale 1|2                 2 makes a picture of 1920 by 1080 pixels`;

function parseCommand(args: string[]): {
  source: Source;
  out: string;
  composition: Composition;
} {
  const { values } = parseArgs({
    args,
    options: {
      screenshot: { type: 'string' },
      url: { type: 'string' },
      steps: { type: 'string' },
      out: { type: 'string' },
      anchor: { type: 'string', default: 'top' },
      zoom: { type: 'string' },
      scale: { type: 'string', default: '1' },
    },
  });
  const { screenshot, url, steps, out, anchor, zoom, scale } = values;
  if ((screenshot === undefined) === (url === undefined)) {
    throw new UsageError('Give either --screenshot or --url.');
  }
  if (steps !== undefined && url === undefined) {
    throw new UsageError('--steps works only with --url.');
  }
  if (out === undefined) throw new UsageError('Give --out.');
  if (!Object.hasOwn(ANCHORS, anchor)) {
    throw new UsageError('--anchor is top, center or bottom.');
  }
  if (scale !== '1' && scale !== '2') {
    throw new UsageError('--scale is 1 or 2.');
  }
  return {
    source: url === undefined ? { screenshot: screenshot! } : { url, steps },
    out,
    composition: {
      anchor: anchor as Anchor,
      zoom: zoom === undefined ? undefined : parseZoom(zoom),
      scale: Number(scale),
    },
  };
}

async function main(args: string[]) {
  let command;
  try {
    command = parseCommand(args);
  } catch (error) {
    process.stderr.write(`${(error as Error).message}\n\n${USAGE}\n`);
    return 2;
  }
  const { source, out, composition } = command;
  let browser: Browser | undefined;
  try {
    // A wrong input file fails here, before Chromium starts.
    const getScreenshot = await readSource(source);
    browser = await chromium.launch();
    const screenshot = await getScreenshot(browser);
    writeFileSync(out, await compose(browser, screenshot, composition));
  } catch (error) {
    process.stderr.write(`${(error as Error).message}\n`);
    return error instanceof UsageError ? 2 : 1;
  } finally {
    await browser?.close();
  }
  process.stdout.write(`Wrote ${out}\n`);
  return 0;
}

process.exitCode = await main(process.argv.slice(2));
