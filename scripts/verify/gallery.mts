// The screenshot gallery of `pnpm verify --gallery`. It pairs each screenshot
// that a journey kept in this checkout with the screenshot of the same step
// at the same size from a base, copies both into one folder, and writes
// index.html there: one static page that opens from the disk, with no server
// and no request to another host.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { basename, join } from 'node:path';
import {
  readResult,
  SIZE_NAMES,
  SIZES,
  type JourneyResult,
  type Size,
} from './proof.mts';

/** The folder of the gallery, from the root of the repository. */
export const GALLERY_PATH = join('reports', 'gallery');

/**
 * How the screenshot of a step in this checkout compares with the screenshot
 * of the same step in the base. Only equal bytes give `same`, and only `same`
 * leaves a step unmarked.
 */
export type Change =
  | 'same'
  | 'changed'
  | 'only-head'
  | 'only-base'
  | 'no-picture';

export interface Row {
  step: string;
  change: Change;
  /** The pictures, as paths inside the gallery folder. */
  head?: string;
  base?: string | undefined;
}

/** The steps of a feature at one size. */
export interface SizeRows {
  size: Size;
  head: JourneyResult | null;
  base: JourneyResult | null;
  rows: Row[];
}

export interface FeatureRows {
  feature: string;
  /** One entry for each size, in the order of SIZES. */
  sizes: SizeRows[];
}

/** The playwright.log of each size, by side. */
type Logs = Record<'head' | 'base', { size: Size; path: string }[]>;

interface Shot {
  step: string;
  screenshot?: string | undefined;
}

const FAILURE_STEP = 'The page when the journey failed';

/** How the page names a size, such as `Pixel 10, 360 × 732`. */
export function sizeLabel(size: Size) {
  const { name, use } = SIZES[size];
  return `${name}, ${use.viewport.width} × ${use.viewport.height}`;
}

/** The name of the step that failed, when the journey failed in a step. */
function failedStep(result: JourneyResult) {
  return result.steps.find((step) => step.status === 'failed')?.name;
}

const LABELS: Record<Change, string> = {
  same: 'Same as the base',
  changed: 'Changed',
  'only-head': 'Only this checkout has a picture',
  'only-base': 'Only the base has a picture',
  'no-picture': 'Neither side has a picture',
};

function shots(dir: string, result: JourneyResult | null): Shot[] {
  if (!result) return [];
  const list: Shot[] = result.steps.map((step) => ({
    step: step.name,
    screenshot: step.screenshot,
  }));
  if (result.failure) {
    list.push({ step: FAILURE_STEP, screenshot: result.failure.screenshot });
  }
  return list.map(({ step, screenshot }) =>
    screenshot && existsSync(join(dir, screenshot))
      ? { step, screenshot }
      : { step }
  );
}

/**
 * Pairs the steps of both sides by name, in the order of this checkout. A
 * name that repeats pairs by its occurrence. A step that only the base has
 * follows the step before it in the base.
 */
function pairShots(head: Shot[], base: Shot[]) {
  const keyed = (shots: Shot[]) => {
    const seen = new Map<string, number>();
    return shots.map((shot) => {
      const occurrence = (seen.get(shot.step) ?? 0) + 1;
      seen.set(shot.step, occurrence);
      return { key: `${occurrence} ${shot.step}`, shot };
    });
  };
  const headShots = keyed(head);
  const baseShots = keyed(base);
  const inHead = new Set(headShots.map(({ key }) => key));
  const baseIndex = new Map(baseShots.map(({ key }, index) => [key, index]));
  const pairs: { step: string; head?: Shot; base?: Shot | undefined }[] = [];
  let nextBase = 0;
  const placeBaseOnly = (end: number) => {
    for (const { key, shot } of baseShots.slice(nextBase, end)) {
      if (!inHead.has(key)) pairs.push({ step: shot.step, base: shot });
    }
  };
  for (const { key, shot } of headShots) {
    const match = baseIndex.get(key);
    if (match !== undefined) {
      placeBaseOnly(match);
      nextBase = Math.max(nextBase, match + 1);
    }
    pairs.push({
      step: shot.step,
      head: shot,
      base: match === undefined ? undefined : base[match],
    });
  }
  placeBaseOnly(base.length);
  return pairs;
}

function compare(headFile?: string, baseFile?: string): Change {
  if (headFile && baseFile) {
    return readFileSync(headFile).equals(readFileSync(baseFile))
      ? 'same'
      : 'changed';
  }
  if (headFile) return 'only-head';
  if (baseFile) return 'only-base';
  return 'no-picture';
}

/**
 * Writes the gallery of the features to `outDir`: index.html, the pictures of
 * this checkout in head/<size>/, the pictures of the base that differ in
 * base/<size>/, and each playwright.log. `headDir` and `baseDir` each hold the
 * proof of one side at every size, as reports/verify/ does. Returns what the
 * page shows.
 */
export function writeGallery(options: {
  headDir: string;
  baseDir: string;
  /** How the page names the base, such as `main`. */
  baseName: string;
  features: string[];
  outDir: string;
}): FeatureRows[] {
  const { features, outDir } = options;
  // Only the base name counts, so a name in result.json cannot lead outside
  // the gallery.
  const copy = (from: string, folder: string) => {
    const to = `${folder}/${basename(from)}`;
    mkdirSync(join(outDir, folder), { recursive: true });
    copyFileSync(from, join(outDir, to));
    return to;
  };

  // A step pairs only with the same step at the same size: each side reads
  // a size from the folder of that size.
  const sizeRows = (feature: string, size: Size): SizeRows => {
    const { folder } = SIZES[size];
    const headDir = join(options.headDir, folder, feature);
    const baseDir = join(options.baseDir, folder, feature);
    const headResult = readResult(headDir);
    const baseResult = readResult(baseDir);
    const pairs = pairShots(
      shots(headDir, headResult),
      shots(baseDir, baseResult)
    );
    const rows = pairs.map(({ step, head: headShot, base: baseShot }) => {
      const headFile =
        headShot?.screenshot && join(headDir, headShot.screenshot);
      const baseFile =
        baseShot?.screenshot && join(baseDir, baseShot.screenshot);
      const change = compare(headFile, baseFile);
      const row: Row = { step, change };
      if (headFile) row.head = copy(headFile, `head/${size}/${feature}`);
      if (change === 'same') row.base = row.head;
      else if (baseFile) row.base = copy(baseFile, `base/${size}/${feature}`);
      return row;
    });
    return { size, head: headResult, base: baseResult, rows };
  };
  const galleries = features.map((feature) => ({
    feature,
    sizes: SIZE_NAMES.map((size) => sizeRows(feature, size)),
  }));

  const logs: Logs = { head: [], base: [] };
  for (const [side, dir] of [
    ['head', options.headDir],
    ['base', options.baseDir],
  ] as const) {
    for (const size of SIZE_NAMES) {
      const log = join(dir, SIZES[size].folder, 'playwright.log');
      if (existsSync(log)) {
        logs[side].push({ size, path: copy(log, `${side}/${size}`) });
      }
    }
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, 'index.html'),
    renderPage(galleries, options.baseName, logs)
  );
  return galleries;
}

export const isMarked = (row: Row) => row.change !== 'same';

/**
 * How many steps the gallery marks at each size, such as `Pixel 10, 360 ×
 * 732: 3 of 90 steps marked.`, one line for each size.
 */
export function markedBySize(galleries: FeatureRows[]) {
  return SIZE_NAMES.map((size) => {
    const rows = galleries.flatMap((gallery) =>
      gallery.sizes
        .filter((entry) => entry.size === size)
        .flatMap((entry) => entry.rows)
    );
    return `${sizeLabel(size)}: ${rows.filter(isMarked).length} of ${rows.length} steps marked.`;
  });
}

const escape = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const href = (path: string) =>
  escape(path.split('/').map(encodeURIComponent).join('/'));

function commits(results: (JourneyResult | null)[]) {
  const found = [
    ...new Set(
      results.flatMap((result) =>
        result?.commit
          ? [
              `${result.commit}${result.dirty ? ' with changes that are not committed' : ''}`,
            ]
          : []
      )
    ),
  ];
  if (found.length === 0) return 'no proof';
  return `${found.length === 1 ? 'commit' : 'commits'} ${found.join(', ')}`;
}

// How the summary names the result of a side, such as `failed at “Open the
// app”`.
function outcome(result: JourneyResult | null) {
  if (!result) return 'no proof';
  const step = result.status === 'failed' && failedStep(result);
  return step ? `failed at “${escape(step)}”` : result.status;
}

function status(side: string, result: JourneyResult | null) {
  if (!result) {
    return `<p>${side} has no proof for this feature at this size.</p>`;
  }
  if (result.status === 'passed') return `<p>${side}: the journey passed.</p>`;
  const step = failedStep(result);
  return (
    `<p class="failed">${side}: the journey failed${step ? ` at the step “${escape(step)}”` : ''}.</p>` +
    `<pre>${escape(result.error ?? '')}</pre>`
  );
}

function picture(src: string, caption: string, alt: string) {
  return (
    `<figure><a href="${href(src)}"><img src="${href(src)}" alt="${escape(alt)}" loading="lazy"></a>` +
    `<figcaption>${caption}</figcaption></figure>`
  );
}

function renderRow(id: string, row: Row, index: number) {
  const heading =
    `<h4 id="${id}-title">${index + 1}. ${escape(row.step)} ` +
    `<span class="badge ${row.change}">${LABELS[row.change]}</span></h4>`;
  const article = (body: string) =>
    `<article class="row ${row.change}" id="${id}" aria-labelledby="${id}-title">${heading}${body}</article>`;
  if (row.change === 'same' && row.head) {
    return article(
      `<details><summary>Show the picture</summary>` +
        picture(
          row.head,
          'Base and this checkout',
          `Base and this checkout: ${row.step}`
        ) +
        `</details>`
    );
  }
  const figures = [
    row.base
      ? picture(row.base, 'Base', `Base: ${row.step}`)
      : '<figure class="empty"><p>The base has no picture.</p><figcaption>Base</figcaption></figure>',
    row.head
      ? picture(row.head, 'This checkout', `This checkout: ${row.step}`)
      : '<figure class="empty"><p>This checkout has no picture.</p><figcaption>This checkout</figcaption></figure>',
  ];
  if (row.change === 'changed' && row.base && row.head) {
    figures.push(
      `<figure><div class="difference"><img src="${href(row.base)}" alt="">` +
        `<img src="${href(row.head)}" alt="Difference: ${escape(row.step)}"></div>` +
        `<figcaption>Difference: changed pixels are bright, equal pixels are black</figcaption></figure>`
    );
  }
  return article(`<div class="pictures">${figures.join('')}</div>`);
}

function renderSize(feature: string, { size, head, base, rows }: SizeRows) {
  const id = `${feature}-${size}`;
  return (
    `<section class="size ${size}" id="${id}" aria-labelledby="${feature}-title ${id}-title">` +
    `<h3 id="${id}-title">${escape(sizeLabel(size))}</h3>` +
    status('This checkout', head) +
    status('The base', base) +
    `<p>${rows.filter(isMarked).length} of ${rows.length} steps marked.</p>` +
    rows
      .map((row, index) => renderRow(`${id}-${index + 1}`, row, index))
      .join('') +
    `</section>`
  );
}

function renderPage(galleries: FeatureRows[], baseName: string, logs: Logs) {
  const all = galleries.flatMap((gallery) => gallery.sizes);
  const logLinks = (side: keyof Logs) =>
    logs[side]
      .map(
        ({ size, path }) =>
          ` <a href="${href(path)}">Playwright log, ${escape(SIZES[size].name)}</a>.`
      )
      .join('');
  const summary = galleries
    .flatMap(({ feature, sizes }) =>
      sizes.map(({ size, head, base, rows }) => {
        const count = rows.filter(isMarked).length;
        return (
          `<tr><td><a href="#${feature}-${size}">${feature}</a></td>` +
          `<td>${escape(SIZES[size].name)}</td>` +
          `<td>${outcome(head)}</td><td>${outcome(base)}</td>` +
          `<td${count > 0 ? ' class="marked"' : ''}>${count} of ${rows.length}</td></tr>`
        );
      })
    )
    .join('');
  const sections = galleries
    .map(
      ({ feature, sizes }) =>
        `<section id="${feature}" aria-labelledby="${feature}-title">` +
        `<h2 id="${feature}-title">${feature}</h2>` +
        sizes.map((entry) => renderSize(feature, entry)).join('') +
        `</section>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Screenshot gallery</title>
<style>
:root { color-scheme: light dark; }
body { margin: 0 auto; max-width: 1800px; padding: 16px; background: Canvas; color: CanvasText; font: 16px/1.5 system-ui, sans-serif; overflow-wrap: anywhere; }
table { border-collapse: collapse; }
th, td { padding: 4px 8px; border-bottom: 1px solid GrayText; text-align: left; }
td.marked { font-weight: bold; }
section { margin-top: 32px; padding-top: 8px; border-top: 2px solid GrayText; }
section.size { margin-top: 16px; border-top-width: 1px; }
pre { white-space: pre-wrap; max-height: 240px; overflow: auto; padding: 8px; border: 1px solid GrayText; }
.failed { font-weight: bold; }
.row { margin: 16px 0; padding: 8px 12px; border: 1px solid GrayText; border-radius: 6px; }
.row.same { border-style: dashed; }
.row h4 { margin: 0 0 8px; font-size: 1rem; }
.badge { margin-left: 8px; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: normal; background: Highlight; color: HighlightText; }
.badge.changed { background: Mark; color: MarkText; }
.badge.same { background: none; color: GrayText; border: 1px solid GrayText; }
.pictures { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px; }
figure { margin: 0; }
figure img { display: block; width: 100%; height: auto; border: 1px solid GrayText; }
figcaption { font-size: 0.8rem; color: GrayText; }
figure.empty p { margin: 0; padding: 24px; border: 1px dashed GrayText; color: GrayText; }
details figure { max-width: 640px; margin-top: 8px; }
.phone .pictures { grid-template-columns: repeat(auto-fill, minmax(200px, 320px)); }
.phone details figure { max-width: 320px; }
.difference { position: relative; filter: brightness(40); }
.difference img + img { position: absolute; inset: 0; mix-blend-mode: difference; }
</style>
</head>
<body>
<main>
<h1>Screenshot gallery</h1>
<p>Base: ${escape(baseName)}, ${escape(commits(all.map((entry) => entry.base)))}.${logLinks('base')}</p>
<p>This checkout: ${escape(commits(all.map((entry) => entry.head)))}.${logLinks('head')}</p>
<p>${escape(markedBySize(galleries).join(' '))}</p>
<p>The journeys run once at each size. A step is marked unless its screenshot in this checkout has the same bytes as the screenshot of the same step at the same size in the base.</p>
<table><thead><tr><th>Feature</th><th>Size</th><th>This checkout</th><th>Base</th><th>Marked steps</th></tr></thead><tbody>${summary}</tbody></table>
${sections}
</main>
</body>
</html>
`;
}
