import JSZip from 'jszip';
import type { Page } from '@playwright/test';
import {
  download,
  openConfigEditor,
  openOutputs,
  pasteIntoEditor,
} from './app';
import { test, expect } from './journey';

// A 40 mm board from the template kicad8 with two diodes whose `from` pads
// share the net A: one connection of two pins for the router to route. The
// position of the second diode comes last, so a step can move it.
const wiredBoard = (secondShift: string) => `points:
  zones:
    matrix: {}
outlines:
  board:
    - what: rectangle
      where: true
      size: [40, 40]
pcbs:
  board:
    template: kicad8
    outlines:
      edge:
        outline: board
    footprints:
      first:
        what: ceoloide/diode_tht_sod123
        where: true
        params:
          from: A
          to: B
        adjust:
          shift: [-8, 0]
      second:
        what: ceoloide/diode_tht_sod123
        where: true
        params:
          from: A
          to: C
        adjust:
          shift: ${secondShift}
`;

const autorouteBoard = (page: Page) =>
  page.getByRole('button', { name: 'Autoroute board.kicad_pcb' });
const downloadOutput = (page: Page, file: string) =>
  page.getByLabel(`Download ${file}`, { exact: true });
const autoroutingSwitch = (page: Page) =>
  page.getByRole('checkbox', { name: 'Enable autorouting (experimental)' });
const outOfDate = (page: Page) =>
  page.getByRole('button', {
    name: 'Why board_routed.kicad_pcb is out of date',
  });

// The number of tracks and vias in a .kicad_pcb.
const countTracks = (kicadPcb: string) => ({
  segments: kicadPcb.match(/\(segment\b/g)?.length ?? 0,
  vias: kicadPcb.match(/\(via\b/g)?.length ?? 0,
});

test('routes a PCB on demand and keeps the routed board with its sources', async ({
  page,
  journey,
}) => {
  const errorBanner = page.getByRole('button', { name: 'Close error message' });
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

  // The browser downloads the router the first time a user routes a board.
  // The journey holds that download, as a slow connection does, so that the
  // user can cancel a routing that has not ended yet.
  let releaseRouter = () => {};
  const routerHeld = new Promise<void>((resolve) => {
    releaseRouter = resolve;
  });
  await page
    .context()
    .route(/\/assets\/autorouter\.worker-[^/]+\.js$/, async (route) => {
      await routerHeld;
      // A cancel ends the worker, which can drop its request first.
      await route.fallback().catch(() => undefined);
    });

  await journey.step('Open the app', async () => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeVisible();
  });

  await journey.step('Choose Empty Configuration', async () => {
    await page
      .getByRole('button', { name: 'Start with empty configuration' })
      .click();
    await expect(
      page.getByRole('textbox', { name: 'Editor content' })
    ).toBeAttached();
  });

  await journey.step('Paste a board with one connection', async () => {
    await pasteIntoEditor(page, wiredBoard('[8, 5]'));
    await openOutputs(page);
    await expect(downloadOutput(page, 'board.kicad_pcb')).toBeVisible({
      timeout: 30_000,
    });
    await expect(errorBanner).toBeHidden();
    await expect(
      autorouteBoard(page),
      'Autoroute, which Outputs shows only with autorouting on'
    ).toBeHidden();
  });

  await journey.step('Turn on Autorouting in the settings', async () => {
    await page.getByRole('button', { name: 'Show settings panel' }).click();
    await expect(autoroutingSwitch(page)).not.toBeChecked();
    await expect(
      page.getByRole('spinbutton', { name: 'Track width' }),
      'the rules of the router, which only autorouting shows'
    ).toBeHidden();
    await page.getByText('Autorouting', { exact: true }).click();
    await expect(autoroutingSwitch(page)).toBeChecked();
    const defaults = {
      'Track width': '0.15',
      Clearance: '0.20',
      'Via diameter': '0.56',
      'Via drill': '0.30',
      'Time limit (s)': '300',
    };
    for (const [name, value] of Object.entries(defaults)) {
      await expect(
        page.getByRole('spinbutton', { name, exact: true }),
        `the JLCPCB default of ${name}`
      ).toHaveValue(value);
    }
    journey.observe('defaults', defaults);
    await page.getByRole('button', { name: 'Hide settings panel' }).click();
  });

  await journey.step('See Autoroute beside the PCB', async () => {
    await openOutputs(page);
    await expect(autorouteBoard(page)).toBeEnabled();
    // Turning autorouting on routes nothing until the user asks.
    await expect(
      page.getByText('board_routed.kicad_pcb', { exact: true })
    ).toBeHidden();
  });

  await journey.step('Choose Autoroute, then Cancel', async () => {
    await autorouteBoard(page).click();
    await expect(
      page.getByText('board_routed.kicad_pcb', { exact: true })
    ).toBeVisible();
    await expect(
      page.getByLabel('Routing board_routed.kicad_pcb', { exact: true })
    ).toBeVisible();
    await expect(autorouteBoard(page)).toBeDisabled();
    await page
      .getByRole('button', {
        name: 'Cancel autorouting board_routed.kicad_pcb',
      })
      .click();
    await expect(
      page.getByText('board_routed.kicad_pcb', { exact: true })
    ).toBeHidden();
    await expect(autorouteBoard(page)).toBeEnabled();
  });

  await journey.step(
    'Choose Autoroute and wait for the routed PCB',
    async () => {
      releaseRouter();
      const started = Date.now();
      await autorouteBoard(page).click();
      await expect(downloadOutput(page, 'board_routed.kicad_pcb')).toBeVisible({
        timeout: 120_000,
      });
      journey.observe('routingMs', Date.now() - started);
      await expect(errorBanner).toBeHidden();
    }
  );

  await journey.step('Reload and reopen the routed PCB', async () => {
    await page.reload();
    await openOutputs(page);
    await expect(downloadOutput(page, 'board_routed.kicad_pcb')).toBeVisible({
      timeout: 30_000,
    });
    await expect(downloadOutput(page, 'board.kicad_pcb')).toBeVisible({
      timeout: 30_000,
    });
    await expect(outOfDate(page)).toBeHidden();
  });

  await journey.step('Download the routed PCB', async () => {
    const routed = await download(
      page,
      downloadOutput(page, 'board_routed.kicad_pcb')
    );
    const source = await download(
      page,
      downloadOutput(page, 'board.kicad_pcb')
    );
    expect(routed.name).toBe('board_routed.kicad_pcb');
    const tracks = countTracks(routed.content.toString('utf8'));
    expect(tracks.segments, 'the tracks of the routed PCB').toBeGreaterThan(0);
    expect(
      countTracks(source.content.toString('utf8')),
      'the tracks of the PCB that Ergogen generated'
    ).toEqual({ segments: 0, vias: 0 });
    journey.observe('routed', { name: routed.name, ...tracks });
  });

  await journey.step('Choose board_routed.kicad_pcb in Outputs', async () => {
    await page.getByText('board_routed.kicad_pcb', { exact: true }).click();
    const preview = page.getByLabel(/^PCB preview for pcbs\.board_routed-/);
    await expect(preview).toBeAttached();
    expect(
      countTracks((await preview.textContent()) ?? '').segments,
      'the tracks of the board in the preview'
    ).toBeGreaterThan(0);
  });

  await journey.step('Turn on Debug in the settings', async () => {
    await page.getByRole('button', { name: 'Show settings panel' }).click();
    await page.getByText('Debug', { exact: true }).click();
    await expect(
      page.getByRole('checkbox', { name: 'Enable debug mode' })
    ).toBeChecked();
    await page.getByRole('button', { name: 'Hide settings panel' }).click();
    await openOutputs(page);
    await expect(downloadOutput(page, 'board.dsn')).toBeVisible();
    await expect(downloadOutput(page, 'board.ses')).toBeVisible();
  });

  await journey.step('Choose board.dsn and board.ses in Outputs', async () => {
    await page.getByText('board.dsn', { exact: true }).click();
    await expect(
      page.getByLabel(/^Text preview for pcbDsns\.board-/)
    ).toContainText('(pcb');
    await openOutputs(page);
    await page.getByText('board.ses', { exact: true }).click();
    await expect(
      page.getByLabel(/^Text preview for pcbSess\.board-/)
    ).toContainText('(session');
  });

  await journey.step('Move the second diode', async () => {
    // The text preview is an editor too, so the preview goes back to the
    // routed board before the paste.
    await openOutputs(page);
    await page.getByText('board_routed.kicad_pcb', { exact: true }).click();
    await openConfigEditor(page);
    await pasteIntoEditor(page, wiredBoard('[8, -5]'));
    await openOutputs(page);
    await expect(outOfDate(page)).toBeVisible({ timeout: 30_000 });
    await expect(errorBanner).toBeHidden();
    await expect(outOfDate(page)).toHaveText('warning');
    await outOfDate(page).click();
    const reason = page.getByRole('tooltip');
    await expect(reason).toBeVisible();
    journey.observe('outOfDate', await reason.innerText());
    // Each generation leaves the routed board as it was until the user asks.
    await expect(
      page.getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
    ).toBeVisible();
  });

  await journey.step('Choose Refresh', async () => {
    const started = Date.now();
    await page
      .getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
      .click();
    await expect(outOfDate(page)).toBeHidden({ timeout: 120_000 });
    await expect(downloadOutput(page, 'board_routed.kicad_pcb')).toBeVisible();
    journey.observe('refreshMs', Date.now() - started);
  });

  await journey.step('Download the archive of all outputs', async () => {
    await openOutputs(page);
    const file = await download(
      page,
      page.getByRole('button', {
        name: 'Download archive of all generated files',
      })
    );
    const zip = await JSZip.loadAsync(file.content);
    const pcbFiles = Object.values(zip.files)
      .filter((entry) => !entry.dir && entry.name.startsWith('outputs/pcbs/'))
      .map((entry) => entry.name)
      .sort();
    expect(pcbFiles).toEqual([
      'outputs/pcbs/board.dsn',
      'outputs/pcbs/board.kicad_pcb',
      'outputs/pcbs/board.ses',
      'outputs/pcbs/board_routed.kicad_pcb',
    ]);
    const routed = await zip
      .file('outputs/pcbs/board_routed.kicad_pcb')!
      .async('string');
    const tracks = countTracks(routed);
    expect(
      tracks.segments,
      'the tracks of the routed PCB in the archive'
    ).toBeGreaterThan(0);
    journey.observe('archive', { name: file.name, pcbFiles, ...tracks });
  });

  await journey.step('Turn off Auto-generate PCB & 3D', async () => {
    await page.getByRole('button', { name: 'Show settings panel' }).click();
    await page.getByText('Auto-generate PCB & 3D', { exact: true }).click();
    await page.getByRole('button', { name: 'Hide settings panel' }).click();
    await openOutputs(page);
    await expect(downloadOutput(page, 'board.kicad_pcb')).toBeHidden({
      timeout: 30_000,
    });
    await expect(outOfDate(page)).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
    ).toBeHidden();
  });

  await journey.step('Generate the changed board manually', async () => {
    await openConfigEditor(page);
    await pasteIntoEditor(page, wiredBoard('[8, 4]'));
    await page.getByRole('button', { name: 'Generate configuration' }).click();
    await openOutputs(page);
    await expect(downloadOutput(page, 'board.kicad_pcb')).toBeVisible({
      timeout: 30_000,
    });
    await expect(outOfDate(page)).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
    ).toBeVisible();
  });

  await journey.step('Delete the stale board and its debug files', async () => {
    await page.getByText('board_routed.kicad_pcb', { exact: true }).click();
    await expect(
      page.getByLabel(/^PCB preview for pcbs\.board_routed-/)
    ).toBeAttached();
    await openOutputs(page);
    await page
      .getByRole('button', { name: 'Delete board_routed.kicad_pcb' })
      .click();
    for (const file of ['board_routed.kicad_pcb', 'board.dsn', 'board.ses']) {
      await expect(downloadOutput(page, file)).toBeHidden();
    }
    await expect(downloadOutput(page, 'board.kicad_pcb')).toBeVisible();
    await expect(
      page.getByRole('img', {
        name: 'Ergogen SVG Output preview',
        includeHidden: true,
      })
    ).toBeAttached();
  });
});
