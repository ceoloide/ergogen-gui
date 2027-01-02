import { readFile } from 'node:fs/promises';
import type { Browser, Locator, Page } from '@playwright/test';
import { blockOtherHosts } from '../utils/blockOtherHosts';
import { printWorkerLogs } from '../utils/readiness';

// Google Analytics and Google Tag Manager, on any subdomain.
export const isAnalyticsHost = (hostname: string) =>
  /(^|\.)(googletagmanager|google-analytics)\.com$/.test(hostname);

// The widest viewport, in CSS pixels, at which the app shows its phone
// layout: the rules `@media (max-width: 639px)` of its styles and
// `window.innerWidth <= 639` in src/app/Ergogen.tsx. Below it, the header hides
// New, a bar above the panes switches between the editor and the outputs,
// and the editor of an injection covers the list of injections.
const PHONE_LAYOUT_MAX_WIDTH = 639;

// Whether the app shows the page in its phone layout. The helpers below ask
// the viewport, which the size of the run sets, and never whether a control
// is visible, so a desktop run that loses a control fails at that control
// instead of taking the path of the phone.
function showsPhoneLayout(page: Page) {
  const width = page.viewportSize()?.width;
  return width !== undefined && width <= PHONE_LAYOUT_MAX_WIDTH;
}

// Starts a new configuration, which opens the Welcome page. The phone layout
// hides New in the header, so a phone user chooses New in the navigation.
export async function startNewConfiguration(page: Page) {
  if (showsPhoneLayout(page)) {
    await page.getByRole('button', { name: 'Show navigation panel' }).click();
    await page.getByRole('button', { name: 'New', exact: true }).click();
  } else {
    await page.getByRole('button', { name: 'Start new configuration' }).click();
  }
}

// Brings the outputs into view: the preview and the list of output files.
// The desktop layout shows them beside the editor. The phone layout shows
// the editor or the outputs, so a phone user chooses Outputs. There, the
// choice of a file hides the list to show its preview, so the user shows the
// list again when it is hidden.
export async function openOutputs(page: Page) {
  if (showsPhoneLayout(page)) {
    await page.getByRole('button', { name: 'Show outputs panel' }).click();
    const showList = page.getByRole('button', { name: 'Show downloads panel' });
    if ((await showList.count()) > 0) await showList.click();
  }
}

// Brings the editor of the configuration and its controls back into view
// after openOutputs. A phone user chooses Config.
export async function openConfigEditor(page: Page) {
  if (showsPhoneLayout(page)) {
    await page
      .getByRole('button', { name: 'Show configuration panel' })
      .click();
  }
}

// Brings the list of injections in the settings back into view after the
// user adds or opens an injection. The desktop layout shows the editor of the
// injection beside the list. In the phone layout the editor covers the list,
// so a phone user chooses Close editor.
export async function showInjectionList(page: Page) {
  if (showsPhoneLayout(page)) {
    await page.getByRole('button', { name: 'Close editor' }).click();
  }
}

// Replaces the text of the editor with a paste, as a user does. Typed text
// gets the automatic indentation of the editor on each new line.
export async function pasteIntoEditor(page: Page, text: string) {
  await page.evaluate((value) => navigator.clipboard.writeText(value), text);
  await page.getByRole('textbox', { name: 'Editor content' }).focus();
  await page.keyboard.press('ControlOrMeta+A');
  await page.keyboard.press('ControlOrMeta+V');
}

// The width and height attributes of the SVG that the preview shows.
export async function previewSize(page: Page) {
  const source = await page
    .getByRole('img', { name: 'Ergogen SVG Output preview' })
    .getAttribute('src');
  const svg = decodeURIComponent(
    (source ?? '').replace(/^data:image\/svg\+xml;utf8,/, '')
  );
  const tag = /<svg\b[^>]*>/.exec(svg)?.[0] ?? '';
  const attribute = (name: string) =>
    new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1] ?? null;
  return { width: attribute('width'), height: attribute('height') };
}

// Chooses a control that makes the browser save a file, and reads the file.
// The wait for the download starts before the click.
export async function download(page: Page, control: Locator) {
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    control.click(),
  ]);
  return {
    name: file.suggestedFilename(),
    content: await readFile(await file.path()),
  };
}

// A custom footprint that Ergogen does not have. It draws only its name and
// its reference, whose designator JM the code sets, so a PCB that holds
// `journey_marker` with the reference JM1 can come only from this footprint.
export const markerFootprint = {
  name: 'journey_marker',
  code: `module.exports = {
  params: { designator: 'JM' },
  body: (p) =>
    \`(module journey_marker (layer F.Cu) \${p.at} (fp_text reference "\${p.ref}" (at 0 0) (layer F.SilkS) (effects (font (size 1 1) (thickness 0.15)))))\`,
};
`,
};

// A matrix of two columns and two rows, and the PCB `board` with the marker
// footprint at each of its four keys.
export const markerBoardConfig = `points:
  zones:
    matrix:
      columns:
        left:
        right:
      rows:
        bottom:
        top:
pcbs:
  board:
    footprints:
      marker:
        what: ${markerFootprint.name}
        where: true
`;

export const markerBoardFootprints = ['JM1', 'JM2', 'JM3', 'JM4'].map(
  (reference) => ({ name: markerFootprint.name, reference })
);

// The files of a keyboard whose configuration is the marker board and whose
// footprints folder holds the marker footprint, by their path in a repository
// or an archive.
export const markerBoardFiles: Record<string, string> = {
  'config.yaml': markerBoardConfig,
  [`footprints/${markerFootprint.name}.js`]: markerFootprint.code,
};

// Opens Settings and adds a custom footprint as a user does: Add new custom
// footprint, then the name, then the code pasted into the editor of the
// footprint, then back to the list of injections. Settings stay open.
export async function addCustomFootprint(
  page: Page,
  footprint: { name: string; code: string }
) {
  await page.getByRole('button', { name: 'Show settings panel' }).click();
  await page.getByRole('button', { name: 'Add new custom footprint' }).click();
  await page
    .getByRole('textbox', { name: 'Footprint name' })
    .fill(footprint.name);
  await pasteIntoEditor(page, footprint.code);
  await showInjectionList(page);
}

// The name and the reference of each footprint in a KiCad 5 PCB, in the order
// of the file.
export function pcbFootprints(kicadPcb: string) {
  return [
    ...kicadPcb.matchAll(/\(module (\S+)\s.*?\(fp_text reference "([^"]*)"/gs),
  ].map(([, name, reference]) => ({ name, reference }));
}

// A page in a new browser context, with empty storage, that blocks each
// request to another host than `baseURL` and prints the logs of its workers, as
// e2e/fixtures.ts does for the page of a journey. Close its context at the end
// of the journey.
export async function newContextPage(browser: Browser, baseURL: string) {
  const context = await browser.newContext({ baseURL });
  await blockOtherHosts(context, baseURL);
  await printWorkerLogs(context);
  return context.newPage();
}
