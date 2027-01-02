import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assert } from 'vitest';
import { registerCommunityFootprints } from '../../../src/features/generation/communityFootprints';
import { withoutPcbGenerationDate } from './inspect';

/**
 * The prepared engine with the registry of the community footprints, and its
 * reference: the installed engine with every footprint file of both libraries,
 * each under its path without `.js`, as the app names the footprints of a
 * repository.
 *
 * The commits stay pinned only in patch/patch_ergogen.sh. The tests read the
 * files that the script fetched at those commits, so they need no network.
 */

type Footprints = Record<string, unknown>;

/** The files of one drawing or case by extension: text, or a makerjs model. */
type Files = Record<string, unknown>;

/** A drawing always has an SVG, because `generateFiles` asks for it. */
type Drawing = Files & { svg: string };

export type Results = {
  demo: Drawing;
  outlines: Record<string, Drawing>;
  cases: Record<string, Files>;
  pcbs: Record<string, string>;
};

type Engine = {
  inject: (type: 'footprint', name: string, footprint: unknown) => void;
  process: (
    config: string | object,
    options: { debug: boolean; svg: boolean }
  ) => Promise<Results>;
};

export const projectRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
  '..'
);
export const preparedFolder = join(
  projectRoot,
  'node_modules',
  '.ergogen-engine'
);
export const installedFolder = join(projectRoot, 'node_modules', 'ergogen');
export const footprintsFolderOf = (engineFolder: string) =>
  join(engineFolder, 'src', 'footprints');

// Node's own require skips the Vitest alias from `ergogen` to the prepared
// engine. The two folders load as two engines, each with its own footprints.
const load = createRequire(import.meta.url);
export const prepared = load(preparedFolder) as Engine;
export const installed = load(installedFolder) as Engine;
export const footprintsOf = (engineFolder: string) =>
  load(footprintsFolderOf(engineFolder)) as Footprints;

// Read before the community footprints are added to both engines below.
export const preparedNames = Object.keys(footprintsOf(preparedFolder));
export const installedNames = Object.keys(footprintsOf(installedFolder));

/** The library commits that patch/patch_ergogen.sh pins, or its overrides. */
export const footprintPins = Array.from(
  readFileSync(join(projectRoot, 'patch', 'patch_ergogen.sh'), 'utf8').matchAll(
    /^(\w+)_FOOTPRINTS_COMMIT=\$\{\1_FOOTPRINTS_COMMIT:-([0-9a-f]{40})\}$/gm
  )
).map(([, variable, commit]) => {
  assert(variable && commit, 'a pin has a library and a commit');
  return {
    library: variable.toLowerCase().replaceAll('_', '-'),
    commit: process.env[`${variable}_FOOTPRINTS_COMMIT`] || commit,
  };
});

/** Every footprint file that patch/patch_ergogen.sh fetched, by name. */
export const fetchedFootprints: Footprints = Object.fromEntries(
  footprintPins.flatMap(({ library }) => {
    const folder = join(footprintsFolderOf(preparedFolder), library);
    return readdirSync(folder)
      .filter((file) => file.endsWith('.js'))
      .map((file) => [
        `${library}/${file.slice(0, -'.js'.length)}`,
        load(join(folder, file)),
      ]);
  })
);

for (const [name, footprint] of Object.entries(fetchedFootprints)) {
  installed.inject('footprint', name, footprint);
}
registerCommunityFootprints(prepared);

/** Generates with the options of src/features/generation/ergogen.worker.ts. */
export const generateFiles = (engine: Engine, config: string | object) =>
  engine.process(config, { debug: true, svg: true });

/** Every generated file, by path, without the PCB date. */
const outputFiles = (results: Results) => {
  const { demo, outlines, cases, pcbs, ...debug } = results;
  const files = new Map<string, string>();
  const add = (path: string, contents: Files) => {
    for (const [extension, content] of Object.entries(contents)) {
      files.set(
        `${path}.${extension}`,
        typeof content === 'string' ? content : JSON.stringify(content)
      );
    }
  };
  add('demo', demo);
  for (const [name, outline] of Object.entries(outlines)) {
    add(`outlines/${name}`, outline);
  }
  for (const [name, model] of Object.entries(cases)) {
    add(`cases/${name}`, model);
  }
  for (const [name, pcb] of Object.entries(pcbs)) {
    files.set(`pcbs/${name}.kicad_pcb`, withoutPcbGenerationDate(pcb));
  }
  add('debug', debug);
  return files;
};

/** The paths of the files that differ between two generations. */
export const differingFiles = (expected: Results, actual: Results) => {
  const expectedFiles = outputFiles(expected);
  const actualFiles = outputFiles(actual);
  const paths = new Set([...expectedFiles.keys(), ...actualFiles.keys()]);
  return [...paths].filter(
    (path) => actualFiles.get(path) !== expectedFiles.get(path)
  );
};
