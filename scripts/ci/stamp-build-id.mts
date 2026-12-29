// Copies a production build and gives the copy another build ID:
//
//   node scripts/ci/stamp-build-id.mts <build> <copy> <build ID>
//
// The copy has the bytes that `vite build` writes with that VITE_BUILD_ID, and
// takes a fraction of the time. playwright.config.mts makes the next build of
// the update drill with it. The build must have a build ID.
//
// The ID is in three files: build-id.txt, the ergogen-build-id meta tag of
// index.html, and the precache list of service-worker.js, which holds the MD5
// of index.html. tests/stamp-build-id.test.ts compares the copy with a build.
//
// It replaces the folder <copy>. It exits 1 when a file does not hold the ID
// exactly once where it should.
import { createHash } from 'node:crypto';
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [build, copy, buildId] = process.argv.slice(2);
if (!build || !copy || !buildId) {
  throw new Error('Usage: stamp-build-id.mts <build> <copy> <build ID>');
}

const read = (name: string) => readFileSync(join(build, name), 'utf8');

const replaceOnce = (name: string, from: string, to: string) => {
  const [before, after, ...others] = read(name).split(from);
  if (before === undefined || after === undefined || others.length > 0) {
    throw new Error(`${join(build, name)} must hold ${from} exactly once.`);
  }
  return `${before}${to}${after}`;
};

const metaTag = (id: string) =>
  `<meta name="ergogen-build-id" content="${id}">`;
const precacheEntry = (html: string) =>
  `{"revision":"${createHash('md5').update(html).digest('hex')}","url":"index.html"}`;

const html = replaceOnce(
  'index.html',
  metaTag(read('build-id.txt')),
  metaTag(buildId)
);
const serviceWorker = replaceOnce(
  'service-worker.js',
  precacheEntry(read('index.html')),
  precacheEntry(html)
);

rmSync(copy, { recursive: true, force: true });
cpSync(build, copy, { recursive: true });
writeFileSync(join(copy, 'build-id.txt'), buildId);
writeFileSync(join(copy, 'index.html'), html);
writeFileSync(join(copy, 'service-worker.js'), serviceWorker);
