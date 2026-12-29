// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assert, beforeAll, describe, expect, it } from 'vitest';
import { exampleOptions } from '../../src/examples';
import {
  communityFootprints,
  registerCommunityFootprints,
} from '../../src/workers/communityFootprints';
import { withoutPcbGenerationDate } from './corpus/inspect';

/**
 * Checks the registry of the community footprints, which the app and the
 * scripts add to the prepared engine with `ergogen.inject`. The reference is
 * the installed engine with every footprint file of both libraries, each under
 * its path without `.js`, as the app names the footprints of a repository.
 *
 * The commits stay pinned only in patch/patch_ergogen.sh. The tests read the
 * files that the script fetched at those commits, so they need no network.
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
    config: string | object,
    options: { debug: boolean; svg: boolean }
  ) => Promise<Results>;
};

const projectRoot = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  '..'
);
const preparedFolder = join(projectRoot, 'node_modules', '.ergogen-engine');
const installedFolder = join(projectRoot, 'node_modules', 'ergogen');
const footprintsFolderOf = (engineFolder: string) =>
  join(engineFolder, 'src', 'footprints');

// Node's own require skips the Vitest alias from `ergogen` to the prepared
// engine. The two folders load as two engines, each with its own footprints.
const load = createRequire(import.meta.url);
const prepared = load(preparedFolder) as Engine;
const installed = load(installedFolder) as Engine;
const footprintsOf = (engineFolder: string) =>
  load(footprintsFolderOf(engineFolder)) as Footprints;

// Read before beforeAll adds the community footprints to both engines.
const preparedNames = Object.keys(footprintsOf(preparedFolder));
const installedNames = Object.keys(footprintsOf(installedFolder));

/** The library commits that patch/patch_ergogen.sh pins, or its overrides. */
const footprintPins = Array.from(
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
const fetchedFootprints: Footprints = Object.fromEntries(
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

/** Every file that the engine generates, by path, without the PCB date. */
const outputFiles = async (engine: Engine, config: string | object) => {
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

/** The paths of the files that the two engines generate differently. */
const differingFiles = async (config: string | object) => {
  const expected = await outputFiles(installed, config);
  const actual = await outputFiles(prepared, config);
  const paths = new Set([...expected.keys(), ...actual.keys()]);
  return [...paths].filter((path) => actual.get(path) !== expected.get(path));
};

/** A board with the footprint on one key, and a net for each required param. */
const boardWith = (name: string) => {
  const params = communityFootprints[name]?.params ?? {};
  const required = Object.entries(params).filter(([, definition]) => {
    const { type, value } = (definition ?? { type: 'net' }) as {
      type?: string;
      value?: unknown;
    };
    return type === 'net' && value === undefined;
  });
  return {
    points: { zones: { matrix: {} } },
    pcbs: {
      board: {
        template: 'kicad8',
        footprints: {
          placed: {
            what: name,
            where: true,
            params: Object.fromEntries(required.map(([net]) => [net, net])),
          },
        },
      },
    },
  };
};

beforeAll(() => {
  for (const [name, footprint] of Object.entries(fetchedFootprints)) {
    installed.inject('footprint', name, footprint);
  }
  registerCommunityFootprints(prepared);
});

describe('prepared engine', () => {
  it('keeps the footprint index of the installed engine', () => {
    // Act
    const [preparedIndex, installedIndex] = [
      preparedFolder,
      installedFolder,
    ].map((folder) =>
      readFileSync(join(footprintsFolderOf(folder), 'index.js'), 'utf8')
    );

    // Assert
    expect(preparedIndex).toBe(installedIndex);
    expect(preparedNames).toEqual(installedNames);
    expect(preparedNames.filter((name) => name.includes('/'))).toEqual([]);
  });

  it('has the footprint libraries at the commits that patch/ pins', () => {
    // Arrange
    const stamp = readFileSync(join(preparedFolder, '.engine-stamp'), 'utf8');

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
  });
});

describe('registry of the community footprints', () => {
  const names = Object.keys(communityFootprints);

  it('names every footprint of both libraries, and no other', () => {
    // Assert
    expect(names.filter((name) => name.startsWith('ceoloide/'))).toHaveLength(
      24
    );
    expect(
      names.filter((name) => name.startsWith('infused-kim/'))
    ).toHaveLength(15);
    expect([...names].sort()).toEqual(Object.keys(fetchedFootprints).sort());
  });

  it('adds its footprints after the ones of the engine', () => {
    // Assert
    expect(Object.keys(footprintsOf(preparedFolder))).toEqual([
      ...preparedNames,
      ...names,
    ]);
  });

  it.each(names)('registers the file of %s', async (name) => {
    // Act
    const registered = footprintsOf(preparedFolder)[name];

    // Assert
    expect(registered).toBeDefined();
    expect(registered).toBe(fetchedFootprints[name]);
    expect(await differingFiles(boardWith(name))).toEqual([]);
  });
});

describe('examples generated with the registry', () => {
  it.each(
    exampleOptions
      .flatMap((group) => group.options)
      .map((example) => [example.label, example.value])
  )(
    'gives the files of the installed engine for %s',
    async (_label, config) => {
      // Act
      const differing = await differingFiles(config);

      // Assert
      expect(differing).toEqual([]);
    },
    20000
  );
});
