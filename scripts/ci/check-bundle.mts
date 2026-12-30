// Fails when the production build in dist is larger than its ceilings:
//
//   node scripts/ci/check-bundle.mts
//
// Run it after `pnpm build`. It prints each measurement next to its ceiling in
// bundle-budgets.json, and exits 1 when one is above its ceiling:
//
// - entryBytes: the entry script, the module script of index.html.
// - eagerJsBytes: the JavaScript modules that a page load fetches before the
//   app starts, which are the entry script and each modulepreload link.
// - totalBytes: every file in dist.
// - precacheEntries and precacheBytes: the files that service-worker.js
//   downloads on the first visit, from the precache list inside it.
//
// Unlike budgets.json, a measurement below its ceiling passes, because most
// changes to the app move the size a little.
//
// It also exits 1 when it cannot measure the build, so that a build it does not
// understand never passes: index.html without one entry script or without a
// modulepreload link, a file that dist does not have, or a service worker
// without a precache list.
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const ceilingsPath = 'bundle-budgets.json';
const buildDirectory = 'dist';

const metrics = [
  'entryBytes',
  'eagerJsBytes',
  'totalBytes',
  'precacheEntries',
  'precacheBytes',
] as const;

/** One number for each metric. */
export type BundleNumbers = Record<(typeof metrics)[number], number>;

/** The build or bundle-budgets.json does not have the shape the check reads. */
export class BundleInputError extends Error {}

export function parseCeilings(text: string): BundleNumbers {
  const fail = (problem: string): never => {
    throw new BundleInputError(`${ceilingsPath}: ${problem}`);
  };
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    return fail(`not valid JSON: ${(error as Error).message}`);
  }
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    Object.keys(parsed).sort().join() !== [...metrics].sort().join()
  ) {
    return fail(`must be an object with exactly ${metrics.join(', ')}`);
  }
  for (const [name, ceiling] of Object.entries(parsed)) {
    if (!Number.isSafeInteger(ceiling) || ceiling <= 0) {
      return fail(`"${name}" needs a ceiling that is a positive whole number`);
    }
  }
  return parsed as BundleNumbers;
}

/** The size of each file under a directory, by its path in the directory. */
function readFileSizes(directory: string): Map<string, number> {
  if (!existsSync(join(directory, 'index.html'))) {
    throw new BundleInputError(
      `${directory} has no index.html. Run \`pnpm build\` first.`
    );
  }
  return new Map(
    readdirSync(directory, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => {
        const path = join(entry.parentPath, entry.name);
        return [
          relative(directory, path).split(sep).join('/'),
          lstatSync(path).size,
        ];
      })
  );
}

/** The URLs of the entry script and of the modulepreload links. */
function readEagerUrls(html: string): { entry: string; preloads: string[] } {
  const { DOMParser } = new JSDOM().window;
  const document = new DOMParser().parseFromString(html, 'text/html');
  const scripts = [...document.querySelectorAll('script[type="module"]')];
  const entry = scripts[0]?.getAttribute('src');
  if (scripts.length !== 1 || !entry) {
    throw new BundleInputError(
      `index.html must have exactly one entry script, <script type="module" src="...">, but has ${scripts.length} module scripts${scripts.length === 1 ? ' without src' : ''}.`
    );
  }
  const preloads = [
    ...document.querySelectorAll('link[rel~="modulepreload"]'),
  ].map((link) => link.getAttribute('href') ?? '');
  if (preloads.length === 0) {
    throw new BundleInputError(
      'index.html has no <link rel="modulepreload">, so the check cannot tell which chunks load at startup.'
    );
  }
  return { entry, preloads };
}

/** The URLs, relative to the build, that the service worker precaches. */
function readPrecacheUrls(serviceWorker: string): string[] {
  // vite-plugin-pwa writes the list as JSON in place of self.__WB_MANIFEST.
  const entry = String.raw`\{"revision":(?:null|"[^"]*"),"url":"[^"]*"\}`;
  const lists =
    serviceWorker.match(new RegExp(`\\[${entry}(?:,${entry})*\\]`, 'g')) ?? [];
  const [list] = lists;
  if (list === undefined || lists.length !== 1) {
    throw new BundleInputError(
      `service-worker.js must hold exactly one precache list, but has ${lists.length}.`
    );
  }
  return (JSON.parse(list) as { url: string }[]).map(({ url }) => url);
}

export function measureBundle(directory: string): BundleNumbers {
  const sizes = readFileSizes(directory);
  const sizeOf = (paths: Iterable<string>) =>
    [...new Set(paths)].reduce((total, path) => {
      const size = sizes.get(path);
      if (size === undefined) {
        throw new BundleInputError(
          `The build names ${path}, but ${directory} has no such file.`
        );
      }
      return total + size;
    }, 0);
  // A URL of index.html starts with the base path of the build, which the check
  // does not know, so its file is the longest path that the URL ends with.
  const fileOf = (url: string) =>
    [...sizes.keys()]
      .filter((path) => `/${url}`.endsWith(`/${path}`))
      .sort((a, b) => b.length - a.length)[0] ?? url;

  const { entry, preloads } = readEagerUrls(
    readFileSync(join(directory, 'index.html'), 'utf8')
  );
  if (!sizes.has('service-worker.js')) {
    throw new BundleInputError(`${directory} has no service-worker.js.`);
  }
  const precache = readPrecacheUrls(
    readFileSync(join(directory, 'service-worker.js'), 'utf8')
  );
  return {
    entryBytes: sizeOf([fileOf(entry)]),
    eagerJsBytes: sizeOf([entry, ...preloads].map(fileOf)),
    totalBytes: sizeOf(sizes.keys()),
    precacheEntries: precache.length,
    precacheBytes: sizeOf(precache),
  };
}

/** The metrics that are above their ceiling. */
export const findExceeded = (actual: BundleNumbers, ceilings: BundleNumbers) =>
  metrics.filter((name) => actual[name] > ceilings[name]);

function main() {
  let ceilings: BundleNumbers;
  let actual: BundleNumbers;
  try {
    ceilings = parseCeilings(readFileSync(ceilingsPath, 'utf8'));
    actual = measureBundle(buildDirectory);
  } catch (error) {
    if (!(error instanceof BundleInputError)) throw error;
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
    return;
  }
  const exceeded = findExceeded(actual, ceilings);
  const rows = metrics.map(
    (name) =>
      `| ${name} | ${actual[name]} | ${ceilings[name]} | ${exceeded.includes(name) ? 'ABOVE' : 'ok'} |`
  );
  process.stdout.write(
    [
      '| Metric | Actual | Ceiling | Result |',
      '| ------ | -----: | ------: | ------ |',
      ...rows,
    ]
      .map((line) => `${line}\n`)
      .join('')
  );
  if (exceeded.length > 0) {
    process.stderr.write(
      `The build is above the ceiling of ${exceeded.join(', ')}. Make it smaller, or load the new code on demand. Raise a ceiling in ${ceilingsPath} only on purpose, in review.\n`
    );
    process.exitCode = 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
