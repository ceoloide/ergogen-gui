// @vitest-environment node
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  checkExamples,
  drawableExamples,
  exampleGroups,
  otherExamples,
  previewFileName,
  previewsDirectory,
} from './corpus/exampleChecks';

/**
 * The example previews in public/images/previews are generated files that the
 * repository tracks. `pnpm generate-previews` (scripts/generate-previews.js)
 * renders each example with the prepared engine, then only restyles the SVG
 * (size, background, stroke colour). These tests regenerate the same geometry
 * and compare it with the tracked file, so a stale or hand-edited preview
 * fails. Path direction and start vertex are ignored: an identical outline can
 * be traversed differently by different makerjs runs.
 *
 * The other preview-consistency test files check the slowest examples.
 */

describe('example checks', () => {
  it('have a test file for each group of examples', () => {
    // Act
    const missing = Object.keys(exampleGroups).filter(
      (group) =>
        !existsSync(
          join(import.meta.dirname, `preview-consistency-${group}.test.ts`)
        )
    );

    // Assert
    expect(missing).toEqual([]);
  });
});

describe('tracked example previews', () => {
  it('has exactly one preview per drawable example', () => {
    // Assert
    expect(readdirSync(previewsDirectory).sort()).toEqual(
      drawableExamples.map((example) => previewFileName(example.label)).sort()
    );
  });
});

checkExamples(otherExamples());
