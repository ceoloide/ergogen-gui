// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assert, beforeAll, describe, expect, it } from 'vitest';
import { exampleOptions } from '../../src/examples';
import { withoutPcbGenerationDate } from './corpus/inspect';

/**
 * A prototype that adds the community footprints to the installed, unpatched
 * engine with `ergogen.inject`, instead of the footprint index that
 * patch/patch_ergogen.sh replaces. It registers every footprint file of both
 * libraries under its path without `.js`, as the app names the footprints of a
 * repository, and compares the result with the patched engine.
 *
 * The commits stay pinned only in patch/patch_ergogen.sh. The prototype reads
 * the files that the script fetched at those commits, so it needs no network.
 */

type Footprints = Record<string, unknown>;

/** The files of one drawing or case by extension: text, or a makerjs model. */
type Files = Record<string, unknown>;

type Results = {
  demo: Files;
  outlines: Record<string, Files>;
  cases: Record<string, Files>;
  pcbs: Record<string, string>;
};

type Engine = {
  inject: (type: 'footprint', name: string, footprint: unknown) => void;
  process: (
    config: string,
    options: { debug: boolean; svg: boolean }
  ) => Promise<Results>;
};

const projectRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..'
);
const patchFolder = join(projectRoot, 'patch');
const patchedFolder = join(projectRoot, 'node_modules', '.ergogen-engine');
const unpatchedFolder = join(projectRoot, 'node_modules', 'ergogen');
const patchedFootprintsFolder = join(patchedFolder, 'src', 'footprints');

// Node's own require skips the Vitest alias from `ergogen` to the patched
// engine. The two folders load as two engines, each with its own footprints.
const load = createRequire(import.meta.url);
const patched = load(patchedFolder) as Engine;
const unpatched = load(unpatchedFolder) as Engine;
const footprintsOf = (engineFolder: string) =>
  load(join(engineFolder, 'src', 'footprints')) as Footprints;

const isCommunity = (name: string) => name.includes('/');
const patchedNames = Object.keys(footprintsOf(patchedFolder));
const installedNames = Object.keys(footprintsOf(unpatchedFolder));

/** The library commits that patch/patch_ergogen.sh pins, or its overrides. */
const footprintPins = Array.from(
  readFileSync(join(patchFolder, 'patch_ergogen.sh'), 'utf8').matchAll(
    /^(\w+)_FOOTPRINTS_COMMIT=\$\{\1_FOOTPRINTS_COMMIT:-([0-9a-f]{40})\}$/gm
  )
).map(([, variable, commit]) => {
  assert(variable && commit, 'a pin has a library and a commit');
  return {
    library: variable.toLowerCase().replaceAll('_', '-'),
    commit: process.env[`${variable}_FOOTPRINTS_COMMIT`] || commit,
  };
});

/** The prototype: what the worker would do once, when it starts. */
const registerCommunityFootprints = (engine: Engine) => {
  for (const { library } of footprintPins) {
    const folder = join(patchedFootprintsFolder, library);
    for (const file of readdirSync(folder).sort()) {
      if (!file.endsWith('.js')) continue;
      const name = `${library}/${file.slice(0, -'.js'.length)}`;
      engine.inject('footprint', name, load(join(folder, file)));
    }
  }
};

/** Every file that the engine generates, by path, without the PCB date. */
const outputFiles = async (engine: Engine, config: string) => {
  // The options of src/workers/ergogen.worker.ts.
  const results = await engine.process(config, { debug: true, svg: true });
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

beforeAll(() => {
  registerCommunityFootprints(unpatched);
});

describe('community footprints registered with ergogen.inject', () => {
  it('start from an installed engine that has none of them', () => {
    // Assert
    expect(installedNames.filter(isCommunity)).toEqual([]);
    expect(installedNames).toEqual(
      patchedNames.filter((name) => !isCommunity(name))
    );
  });

  it('come from the commits and the index that patch/ pins', () => {
    // Arrange
    const stamp = readFileSync(join(patchedFolder, '.engine-stamp'), 'utf8');

    // Act
    const fetched = Array.from(
      stamp.matchAll(/^([\w-]+)=.+@([0-9a-f]{40})$/gm)
    ).map(([, library, commit]) => ({ library, commit }));

    // Assert
    expect(footprintPins.map(({ library }) => library)).toEqual([
      'ceoloide',
      'infused-kim',
    ]);
    expect(fetched).toEqual(footprintPins);
    expect(
      readFileSync(join(patchedFootprintsFolder, 'index.js'), 'utf8')
    ).toBe(readFileSync(join(patchFolder, 'footprints_index.js'), 'utf8'));
  });

  it('have the 39 names of the patched engine, and no other', () => {
    // Act
    const names = Object.keys(footprintsOf(unpatchedFolder));

    // Assert
    expect(names.filter(isCommunity)).toHaveLength(39);
    expect(names.sort()).toEqual([...patchedNames].sort());
  });

  it.each(patchedNames.filter(isCommunity))(
    'register %s as the footprint that the patched engine has',
    (name) => {
      // Assert
      expect(footprintsOf(unpatchedFolder)[name]).toBe(
        footprintsOf(patchedFolder)[name]
      );
    }
  );
});

describe('examples generated with ergogen.inject', () => {
  it.each(
    exampleOptions
      .flatMap((group) => group.options)
      .map((example) => [example.label, example.value])
  )(
    'gives the files of the patched engine for %s',
    async (_label, config) => {
      // Act
      const expected = await outputFiles(patched, config);
      const actual = await outputFiles(unpatched, config);

      // Assert
      const paths = new Set([...expected.keys(), ...actual.keys()]);
      const differing = [...paths].filter(
        (path) => actual.get(path) !== expected.get(path)
      );
      expect(differing).toEqual([]);
    },
    20000
  );
});
