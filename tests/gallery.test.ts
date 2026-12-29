import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { sizeLabel, writeGallery } from '../scripts/verify/gallery.mts';
import {
  SIZES,
  type JourneyResult,
  type Size,
  type StepProof,
} from '../scripts/verify/proof.mts';
import { defined } from './defined';

// Real PNG pictures of 2 × 2 pixels: green, blue, and cyan. BLUE and CYAN
// have the same length, 72 bytes.
const GREEN = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAEElEQVR4nGPQWO4KRAwQCgAdygRRvMGMdAAAAABJRU5ErkJggg==',
  'base64'
);
const BLUE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAD0lEQVR4nGNgqP4PQhAKACVqBeniFlYVAAAAAElFTkSuQmCC',
  'base64'
);
const CYAN = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAD0lEQVR4nGNg+P8fhCAUADPaB/lrca7CAAAAAElFTkSuQmCC',
  'base64'
);
const HEAD_COMMIT = '1'.repeat(40);
const BASE_COMMIT = '2'.repeat(40);

/** A step and its screenshot, or no screenshot when the step failed. */
type Step = [name: string, picture?: Buffer];

/** The folder of the proof at the phone size, in the proof of one side. */
const phone = (dir: string) => join(dir, SIZES.phone.folder);

/** Writes result.json and the screenshots of one journey, as a run does. */
function writeProof(
  dir: string,
  feature: string,
  commit: string,
  steps: Step[],
  failure?: { error: string; picture: Buffer }
) {
  const folder = join(dir, feature);
  mkdirSync(folder, { recursive: true });
  const proofs = steps.map(([name, picture], index): StepProof => {
    if (!picture) return { name, status: 'failed', durationMs: 1 };
    const screenshot = `${index + 1}-${name.replace(/\W+/g, '-')}.png`;
    writeFileSync(join(folder, screenshot), picture);
    return { name, status: 'passed', durationMs: 1, screenshot };
  });
  if (failure) writeFileSync(join(folder, 'failed.png'), failure.picture);
  const result: JourneyResult = {
    feature,
    journey: `the ${feature} journey`,
    status: failure ? 'failed' : 'passed',
    error: failure ? failure.error : null,
    commit,
    dirty: false,
    buildId: 'build',
    baseURL: 'http://127.0.0.1:4173',
    startedAt: '2026-11-30T12:00:00.000Z',
    finishedAt: '2026-11-30T12:00:10.000Z',
    steps: proofs,
    observed: {},
    pageErrors: [],
    readiness: '',
    ...(failure && { failure: { screenshot: 'failed.png' } }),
  };
  writeFileSync(join(folder, 'result.json'), JSON.stringify(result));
}

describe('the screenshot gallery', () => {
  let folder: string;
  let headDir: string;
  let baseDir: string;
  let outDir: string;

  const write = (features: string[]) =>
    writeGallery({ headDir, baseDir, baseName: 'main', features, outDir });

  // The page, the part of the page for one size, the bytes of a picture that
  // it shows at a size, and the rows of a size.
  const openPage = () => {
    document.documentElement.innerHTML = readFileSync(
      join(outDir, 'index.html'),
      'utf8'
    );
    const view = within(document.body);
    // The part of a size is named by the feature and the size.
    const at = (size: Size) =>
      within(
        view.getByRole('region', {
          name: (name) => name.endsWith(` ${sizeLabel(size)}`),
        })
      );
    const pictureOf = (alt: string, size: Size = 'desktop') =>
      readFileSync(
        join(
          outDir,
          decodeURIComponent(
            at(size).getByRole('img', { name: alt }).getAttribute('src') ?? ''
          )
        )
      );
    const rows = (size: Size = 'desktop') =>
      at(size)
        .queryAllByRole('heading', { level: 4 })
        .map((heading) => heading.textContent);
    return { view, at, pictureOf, rows };
  };

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'gallery-test-'));
    headDir = join(folder, 'head');
    baseDir = join(folder, 'base');
    outDir = join(folder, 'gallery');
  });

  afterEach(() => {
    rmSync(folder, { recursive: true, force: true });
  });

  it('marks a changed step and each step that one side lacks, and not an unchanged step', () => {
    // Arrange
    writeProof(headDir, 'generate', HEAD_COMMIT, [
      ['Open the app', GREEN],
      ['Choose Generate', BLUE],
      ['Choose board.dxf', GREEN],
    ]);
    writeProof(baseDir, 'generate', BASE_COMMIT, [
      ['Open the app', GREEN],
      ['Paste a board', GREEN],
      ['Choose Generate', GREEN],
    ]);

    // Act
    write(['generate']);

    // Assert
    const { view, pictureOf, rows } = openPage();
    expect(rows()).toEqual([
      '1. Open the app Same as the base',
      '2. Paste a board Only the base has a picture',
      '3. Choose Generate Changed',
      '4. Choose board.dxf Only this checkout has a picture',
    ]);
    expect(pictureOf('Base and this checkout: Open the app')).toEqual(GREEN);
    expect(pictureOf('Base: Paste a board')).toEqual(GREEN);
    expect(pictureOf('Base: Choose Generate')).toEqual(GREEN);
    expect(pictureOf('This checkout: Choose Generate')).toEqual(BLUE);
    expect(pictureOf('This checkout: Choose board.dxf')).toEqual(GREEN);
    expect(view.getByText('3 of 4 steps marked.')).toBeTruthy();
    expect(view.getByText(`Base: main, commit ${BASE_COMMIT}.`)).toBeTruthy();
    expect(
      view.getByText(`This checkout: commit ${HEAD_COMMIT}.`)
    ).toBeTruthy();
    const references = Array.from(
      document.querySelectorAll('[src], [href]'),
      (element) =>
        element.getAttribute('src') ?? element.getAttribute('href') ?? ''
    );
    expect(references.length).toBeGreaterThan(0);
    for (const reference of references) {
      expect(reference).not.toMatch(/^(\/|[a-z][a-z0-9+.-]*:)/i);
    }
  });

  it('marks a step whose two pictures have the same length and other bytes', () => {
    // Arrange
    expect(CYAN.length).toBe(BLUE.length);
    writeProof(headDir, 'generate', HEAD_COMMIT, [['Open the app', BLUE]]);
    writeProof(baseDir, 'generate', BASE_COMMIT, [['Open the app', CYAN]]);

    // Act
    write(['generate']);

    // Assert
    const { pictureOf, rows } = openPage();
    expect(rows()).toEqual(['1. Open the app Changed']);
    expect(pictureOf('Base: Open the app')).toEqual(CYAN);
    expect(pictureOf('This checkout: Open the app')).toEqual(BLUE);
  });

  it('says when the base has no proof for a feature at a size, and marks each step of that size', () => {
    // Arrange: a base from before the phone size
    writeProof(headDir, 'share', HEAD_COMMIT, [['Open the app', GREEN]]);
    writeProof(phone(headDir), 'share', HEAD_COMMIT, [['Open the app', BLUE]]);
    writeProof(baseDir, 'share', BASE_COMMIT, [['Open the app', GREEN]]);

    // Act
    write(['share']);

    // Assert
    const { view, at, rows } = openPage();
    expect(
      at('phone').getByText(
        'The base has no proof for this feature at this size.'
      )
    ).toBeTruthy();
    expect(rows('phone')).toEqual([
      '1. Open the app Only this checkout has a picture',
    ]);
    expect(at('phone').getByText('1 of 1 steps marked.')).toBeTruthy();
    expect(rows('desktop')).toEqual(['1. Open the app Same as the base']);
    expect(
      view.getByRole('region', { name: 'share Pixel 10, 360 × 732' })
    ).toBeTruthy();
  });

  it('pairs each step with the same step at the same size of the base, never with a picture of the other size', () => {
    // Arrange: each side has other pictures at each size, and only the
    // picture of Choose Generate at the phone size changed
    writeProof(headDir, 'generate', HEAD_COMMIT, [
      ['Open the app', GREEN],
      ['Choose Generate', BLUE],
    ]);
    writeProof(phone(headDir), 'generate', HEAD_COMMIT, [
      ['Open the app', BLUE],
      ['Choose Generate', GREEN],
    ]);
    writeProof(baseDir, 'generate', BASE_COMMIT, [
      ['Open the app', GREEN],
      ['Choose Generate', BLUE],
    ]);
    writeProof(phone(baseDir), 'generate', BASE_COMMIT, [
      ['Open the app', BLUE],
      ['Choose Generate', CYAN],
    ]);

    // Act
    const galleries = write(['generate']);

    // Assert
    const { view, pictureOf, rows } = openPage();
    expect(rows('desktop')).toEqual([
      '1. Open the app Same as the base',
      '2. Choose Generate Same as the base',
    ]);
    expect(rows('phone')).toEqual([
      '1. Open the app Same as the base',
      '2. Choose Generate Changed',
    ]);
    expect(pictureOf('Base and this checkout: Open the app')).toEqual(GREEN);
    expect(pictureOf('Base and this checkout: Open the app', 'phone')).toEqual(
      BLUE
    );
    expect(pictureOf('Base: Choose Generate', 'phone')).toEqual(CYAN);
    expect(pictureOf('This checkout: Choose Generate', 'phone')).toEqual(GREEN);
    expect(
      view.getByText(
        'Desktop, 1280 × 720: 0 of 2 steps marked. Pixel 10, 360 × 732: 1 of 2 steps marked.'
      )
    ).toBeTruthy();
    expect(
      defined(galleries[0], 'a gallery').sizes.map(({ size, rows }) => [
        size,
        rows.map((row) => row.change),
      ])
    ).toEqual([
      ['desktop', ['same', 'same']],
      ['phone', ['same', 'changed']],
    ]);
  });

  it('shows a step that only one size has at that size alone, and marks it when only one side has it', () => {
    // Arrange: the phone layout has a menu to open, and the base had no menu
    writeProof(headDir, 'settings', HEAD_COMMIT, [
      ['Open the app', GREEN],
      ['Open the settings', BLUE],
    ]);
    writeProof(phone(headDir), 'settings', HEAD_COMMIT, [
      ['Open the app', GREEN],
      ['Open the menu', CYAN],
      ['Open the settings', BLUE],
    ]);
    writeProof(baseDir, 'settings', BASE_COMMIT, [
      ['Open the app', GREEN],
      ['Open the settings', BLUE],
    ]);
    writeProof(phone(baseDir), 'settings', BASE_COMMIT, [
      ['Open the app', GREEN],
      ['Open the settings', BLUE],
    ]);

    // Act
    write(['settings']);

    // Assert
    const { pictureOf, rows } = openPage();
    expect(rows('desktop')).toEqual([
      '1. Open the app Same as the base',
      '2. Open the settings Same as the base',
    ]);
    expect(rows('phone')).toEqual([
      '1. Open the app Same as the base',
      '2. Open the menu Only this checkout has a picture',
      '3. Open the settings Same as the base',
    ]);
    expect(pictureOf('This checkout: Open the menu', 'phone')).toEqual(CYAN);
  });

  it('names the step that failed at the phone size, and keeps every desktop picture of the feature', () => {
    // Arrange: the phone run stopped at its second step
    const passed: Step[] = [
      ['Open the app', GREEN],
      ['Choose Generate', BLUE],
      ['Choose board.dxf', CYAN],
    ];
    writeProof(headDir, 'generate', HEAD_COMMIT, passed);
    writeProof(
      phone(headDir),
      'generate',
      HEAD_COMMIT,
      [['Open the app', GREEN], ['Choose Generate']],
      { error: 'The button Generate is hidden', picture: BLUE }
    );
    writeProof(baseDir, 'generate', BASE_COMMIT, passed);
    writeProof(phone(baseDir), 'generate', BASE_COMMIT, passed);

    // Act
    write(['generate']);

    // Assert
    const { view, at, pictureOf, rows } = openPage();
    expect(
      at('phone').getByText(
        'This checkout: the journey failed at the step “Choose Generate”.'
      )
    ).toBeTruthy();
    expect(at('phone').getByText('The button Generate is hidden')).toBeTruthy();
    expect(rows('phone')).toEqual([
      '1. Open the app Same as the base',
      '2. Choose Generate Only the base has a picture',
      '3. The page when the journey failed Only this checkout has a picture',
      '4. Choose board.dxf Only the base has a picture',
    ]);
    expect(
      pictureOf('This checkout: The page when the journey failed', 'phone')
    ).toEqual(BLUE);
    expect(
      at('desktop').getByText('This checkout: the journey passed.')
    ).toBeTruthy();
    expect(rows('desktop')).toEqual([
      '1. Open the app Same as the base',
      '2. Choose Generate Same as the base',
      '3. Choose board.dxf Same as the base',
    ]);
    expect(
      view.getByRole('row', {
        name: 'generate Pixel 10 failed at “Choose Generate” passed 3 of 4',
      })
    ).toBeTruthy();
    expect(
      view.getByRole('row', { name: 'generate Desktop passed passed 0 of 3' })
    ).toBeTruthy();
  });

  it('links the Playwright log of each size on each side', () => {
    // Arrange
    writeProof(headDir, 'welcome', HEAD_COMMIT, [['Open the app', GREEN]]);
    writeProof(baseDir, 'welcome', BASE_COMMIT, [['Open the app', GREEN]]);
    mkdirSync(phone(headDir));
    writeFileSync(join(headDir, 'playwright.log'), 'desktop log');
    writeFileSync(join(phone(headDir), 'playwright.log'), 'phone log');

    // Act
    write(['welcome']);

    // Assert
    const { view } = openPage();
    const logOf = (name: string) =>
      readFileSync(
        join(
          outDir,
          decodeURIComponent(
            view.getByRole('link', { name }).getAttribute('href') ?? ''
          )
        ),
        'utf8'
      );
    expect(logOf('Playwright log, Desktop')).toBe('desktop log');
    expect(logOf('Playwright log, Pixel 10')).toBe('phone log');
  });

  it('says when the journey failed in this checkout, and shows the page when it failed', () => {
    // Arrange
    writeProof(
      headDir,
      'download',
      HEAD_COMMIT,
      [['Open the app', GREEN], ['Choose Download']],
      { error: 'Timed out waiting for the download', picture: BLUE }
    );
    writeProof(baseDir, 'download', BASE_COMMIT, [
      ['Open the app', GREEN],
      ['Choose Download', GREEN],
    ]);

    // Act
    write(['download']);

    // Assert
    const { view, pictureOf, rows } = openPage();
    expect(
      view.getByText(
        'This checkout: the journey failed at the step “Choose Download”.'
      )
    ).toBeTruthy();
    expect(view.getByText('Timed out waiting for the download')).toBeTruthy();
    expect(rows()).toEqual([
      '1. Open the app Same as the base',
      '2. Choose Download Only the base has a picture',
      '3. The page when the journey failed Only this checkout has a picture',
    ]);
    expect(
      pictureOf('This checkout: The page when the journey failed')
    ).toEqual(BLUE);
  });

  it('keeps one copy of a picture that both sides share', () => {
    // Arrange
    writeProof(headDir, 'welcome', HEAD_COMMIT, [['Open the app', GREEN]]);
    writeProof(baseDir, 'welcome', BASE_COMMIT, [['Open the app', GREEN]]);

    // Act
    write(['welcome']);

    // Assert
    expect(existsSync(join(outDir, 'head', 'desktop', 'welcome'))).toBe(true);
    expect(existsSync(join(outDir, 'base'))).toBe(false);
  });
});
