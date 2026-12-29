import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { assert, describe, expect, it } from 'vitest';
import { type ConfigOption, exampleOptions } from '../../../src/examples';
import {
  differingFiles,
  generateFiles,
  installed,
  prepared,
  projectRoot,
  type Results,
} from './engines';
import { segmentDifferences, svgOutlineGeometry } from './inspect';

/**
 * The checks of each example: the prepared engine generates the files of the
 * installed engine, and the tracked preview shows what it generates. Both read
 * one generation of the prepared engine, so an example needs all its checks in
 * one test file. The files run in parallel, and each takes a group of examples
 * that generates in about the same time.
 */

const examples = exampleOptions.flatMap((group) => group.options);

/**
 * The examples of each test file, by the end of its name. An example that is
 * not listed, such as a new one, runs in preview-consistency.test.ts.
 */
export const exampleGroups = {
  'a-dux': ['A. Dux'],
  'briefs-56': ['Briefs 56', 'Tiny20'],
  plank: ['Plank', 'Willy 50'],
};

const exampleNamed = (label: string) => {
  const example = examples.find((candidate) => candidate.label === label);
  assert(example, `an example has the label ${label}`);
  return example;
};

export const examplesOf = (group: keyof typeof exampleGroups) =>
  exampleGroups[group].map(exampleNamed);

export const otherExamples = () => {
  const grouped = Object.values(exampleGroups).flat().map(exampleNamed);
  return examples.filter((example) => !grouped.includes(example));
};

export const previewsDirectory = join(
  projectRoot,
  'public',
  'images',
  'previews'
);

// The same file name rule as scripts/generate-previews.js and the Welcome page.
export const previewFileName = (label: string) =>
  `${label.toLowerCase().replace(/[\s()]/g, '_')}.svg`;

// The script skips the empty example, which has nothing to draw.
export const drawable = (candidates: readonly ConfigOption[]) =>
  candidates.filter((example) => example.label !== 'Empty YAML configuration');

export const drawableExamples = drawable(examples);

const preparedResults = new Map<string, Promise<Results>>();

/** The files of the prepared engine, generated once per test file. */
const generatePrepared = ({ label, value }: ConfigOption) => {
  const results = preparedResults.get(label) ?? generateFiles(prepared, value);
  preparedResults.set(label, results);
  return results;
};

/** Declares the tests of the given examples in the test file that calls it. */
export const checkExamples = (group: readonly ConfigOption[]) => {
  describe('examples generated with the registry', () => {
    it.each(group.map((example) => [example.label, example] as const))(
      'gives the files of the installed engine for %s',
      async (_label, example) => {
        // Act
        const expected = await generateFiles(installed, example.value);
        const actual = await generatePrepared(example);

        // Assert
        expect(differingFiles(expected, actual)).toEqual([]);
      },
      20000
    );
  });

  describe('tracked example previews', () => {
    it.each(
      drawable(group).map((example) => [example.label, example] as const)
    )(
      'preview of %s matches the geometry generated now',
      async (label, example) => {
        // Arrange
        const previewPath = join(previewsDirectory, previewFileName(label));
        expect(existsSync(previewPath), `${previewPath} exists`).toBe(true);
        // Act: the same engine options and output choice as the script.
        const output = await generatePrepared(example);
        const generated = output.outlines?.preview?.svg || output.demo.svg;
        const tracked = svgOutlineGeometry(readFileSync(previewPath, 'utf8'));
        const expected = svgOutlineGeometry(generated);
        // Assert
        const stale = `${previewFileName(label)} is stale; run pnpm generate-previews`;
        expect(tracked.width, stale).toBeCloseTo(expected.width, 2);
        expect(tracked.height, stale).toBeCloseTo(expected.height, 2);
        expect(tracked.regions, stale).toBe(expected.regions);
        expect(tracked.otherPaths, stale).toBe(expected.otherPaths);
        expect(
          segmentDifferences(tracked.segments, expected.segments),
          stale
        ).toEqual({ missing: [], unexpected: [] });
      },
      20000
    );
  });
};
