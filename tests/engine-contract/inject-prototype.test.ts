// @vitest-environment node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { communityFootprints } from '../../src/features/generation/communityFootprints';
import {
  differingFiles,
  fetchedFootprints,
  footprintPins,
  footprintsFolderOf,
  footprintsOf,
  generateFiles,
  installed,
  installedFolder,
  installedNames,
  prepared,
  preparedFolder,
  preparedNames,
} from './corpus/engines';

/**
 * Checks the registry of the community footprints, which the app and the
 * scripts add to the prepared engine with `ergogen.inject`, against the
 * reference in corpus/engines.ts. The preview-consistency test files make the
 * same comparison for the examples.
 */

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
    // Arrange
    const config = boardWith(name);

    // Act
    const registered = footprintsOf(preparedFolder)[name];
    const expected = await generateFiles(installed, config);
    const actual = await generateFiles(prepared, config);

    // Assert
    expect(registered).toBeDefined();
    expect(registered).toBe(fetchedFootprints[name]);
    expect(differingFiles(expected, actual)).toEqual([]);
  });
});
