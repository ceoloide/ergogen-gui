import * as ergogen from 'ergogen';
import engineFootprints from 'ergogen/src/footprints';
import * as engineIo from 'ergogen/src/io';
import JSZip from 'jszip';
import { afterEach, assert, describe, expect, it, vi } from 'vitest';
import Tiny20 from '../../src/examples/tiny20';
import { mapSeparateToInjectionsArray } from '../../src/features/local-files/ergogenBundleLoader';
import { fetchConfigFromUrl } from '../../src/features/repository/github';
import '../../src/features/repository/forgejo';
import { newOutlineCode } from '../../src/shared/lib/svgOutline';
import type { WorkerResponse } from '../../src/features/generation/ergogen.worker.types';
import { serveRepositories } from '../fakeRepositories';
import { generate } from './corpus/inProcessWorker';

// These tests run the svg module of the engine, which Ergogen 4.3.0 added, so
// they describe the canonical engine. The outlines of every test stay
// registered in the one engine of this file, so each test names its outlines
// apart from the others, and no outline of an earlier test stands in for a
// missing one. e2e/svg-outline.spec.ts loads the files in the settings.

// An outline drawn in a vector editor: a frame of 40 by 20 mm, and in its
// definitions a square that nothing draws. Ergogen draws only the frame.
const frameSvg = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Drawn in a vector editor -->
<svg xmlns="http://www.w3.org/2000/svg" width="40mm" height="20mm" viewBox="0 0 40 20">
  <defs>
    <path id="unused" d="M 50 0 L 55 0 L 55 5 L 50 5 Z" />
  </defs>
  <path d="M 0 0 L 40 0 L 40 20 L 0 20 Z" />
</svg>
`;
const framePath = 'M 0 0 L 40 0 L 40 20 L 0 20 Z';

// An outline that Ergogen rejects, because a group moves its path. The
// parser of earlier builds took the path and left out the move.
const bentSvg = `<svg xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(5 5)"><path d="M 0 0 L 10 0 L 10 5 Z" /></g>
</svg>`;
const bentReason = (name: string) =>
  `SVG outline "${name}" has a transform on <g> affecting path 0, transforms are not supported! Flatten transforms before exporting.`;

/** A configuration that places the outline `outline` on one key, as `frame`. */
const placing = (outline: string) => `points:
  zones:
    matrix:
outlines:
  frame:
    - what: ${outline}
      where: true
`;

type Success = Extract<WorkerResponse, { type: 'success' }>;
type Outputs = { outlines: Record<string, { dxf: string }> };

const outlineDxf = (results: unknown, name: string) => {
  const outline = (results as Outputs).outlines[name];
  assert(outline, `outline ${name} is generated`);
  return outline.dxf;
};

const succeeded = (response: WorkerResponse): Success => {
  if (response.type !== 'success') {
    throw new Error(`Expected a generation, got: ${response.error}`);
  }
  return response;
};
const frameDxf = (response: WorkerResponse) =>
  outlineDxf(succeeded(response).results, 'frame');

/**
 * The DXF of `frame` that the command line of Ergogen writes for a bundle with
 * a config.yaml that places the outline file `fileName`: src/cli.js of the
 * engine reads a bundle with `io.unpack`, injects what it returns, and
 * generates.
 */
const commandLineDxf = async (fileName: string, text: string) => {
  const bundle = new JSZip();
  bundle.file('config.yaml', placing(fileName.replace(/\.svg$/, '')));
  bundle.file(`outlines/${fileName}`, text);
  const [configText, injections] = await engineIo.unpack(
    await new JSZip().loadAsync(
      await bundle.generateAsync({ type: 'uint8array' })
    )
  );
  for (const [type, name, value] of injections) {
    ergogen.inject(type, name, value);
  }
  const results = await ergogen.process(configText, {}, () => undefined);
  return outlineDxf(results, 'frame');
};

describe('an SVG outline file', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['GitHub', 'https://github.com', 'github_frame'],
    ['Forgejo', 'https://forgejo.test', 'forgejo_frame'],
  ])(
    'in the outlines folder of a repository on %s draws what the command line draws for a bundle with it',
    async (_host, host, outline) => {
      // Arrange
      const expected = await commandLineDxf('cli_frame.svg', frameSvg);
      serveRepositories({
        [`${host}/owner/keyboard`]: {
          'config.yaml': placing(outline),
          [`outlines/${outline}.svg`]: frameSvg,
        },
      });
      const repository = await fetchConfigFromUrl(`${host}/owner/keyboard`);

      // Act
      const response = await generate(
        repository.config,
        mapSeparateToInjectionsArray(
          repository.footprints,
          repository.outlines,
          repository.templates
        )
      );

      // Assert
      expect(succeeded(response).warnings).toEqual([]);
      expect(frameDxf(response)).toBe(expected);
    }
  );

  it('stored as its text, as an upload stores it, draws what the command line draws for a bundle with it', async () => {
    // Arrange
    const expected = await commandLineDxf('cli_frame.svg', frameSvg);

    // Act
    const response = await generate(placing('uploaded_frame'), [
      ['outline', 'uploaded_frame', frameSvg],
    ]);

    // Assert
    expect(succeeded(response).warnings).toEqual([]);
    expect(frameDxf(response)).toBe(expected);
  });
});

describe('an outline saved as JavaScript by an earlier build', () => {
  it.each([
    [
      'the svg module, as uploads and Add new custom outline wrote it',
      'saved_svg_module_frame',
      `const svg = require('../svg');

module.exports = svg.outline([
    "${framePath}"
]);`,
    ],
    [
      'the svg_paths_to_outline helper of earlier engines',
      'saved_legacy_frame',
      `const u = require('../utils');

module.exports = (config, name, points, outlines, units) => {
    const paths = [
        "${framePath}"
    ];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`,
    ],
  ])(
    'with %s draws what the SVG file draws',
    async (_form, outline, savedCode) => {
      // Arrange
      const expected = await commandLineDxf('cli_frame.svg', frameSvg);

      // Act
      const response = await generate(placing(outline), [
        ['outline', outline, savedCode],
      ]);

      // Assert
      expect(succeeded(response).warnings).toEqual([]);
      expect(frameDxf(response)).toBe(expected);
    }
  );

  it('as Add new custom outline starts it loads, and draws once it has a path', async () => {
    // Arrange
    const expected = await commandLineDxf('cli_frame.svg', frameSvg);
    const unused = await generate(placing('cli_frame'), [
      ['outline', 'started_empty', newOutlineCode],
    ]);

    // Act
    const response = await generate(placing('started_frame'), [
      [
        'outline',
        'started_frame',
        newOutlineCode.replace('""', `"${framePath}"`),
      ],
    ]);

    // Assert
    expect(succeeded(unused).warnings).toEqual([]);
    expect(succeeded(response).warnings).toEqual([]);
    expect(frameDxf(response)).toBe(expected);
  });
});

describe('an outline that does not load', () => {
  it.each([
    ['an SVG file with a transform', 'bent', bentSvg, bentReason('bent')],
    [
      'JavaScript with a syntax error',
      'broken_code',
      'module.exports = (',
      "Unexpected token 'return'",
    ],
    [
      'JavaScript that exports no function',
      'not_a_function',
      'module.exports = 42',
      'Outline "not_a_function" should export a function!',
    ],
  ])(
    'is skipped with a warning when it is %s, and a built-in example generates',
    async (_kind, outline, text, reason) => {
      // Act
      const response = await generate(Tiny20.value, [
        ['outline', outline, text],
      ]);

      // Assert
      const { warnings, results } = succeeded(response);
      expect(warnings).toEqual([`Skipped outline "${outline}": ${reason}`]);
      expect(outlineDxf(results, 'plate')).toContain('ENTITIES');
    }
  );

  it.each([
    ['a blank SVG file', 'blanked_frame', ' \n'],
    [
      'JavaScript that exports nothing',
      'unexported_frame',
      'const unused = 1;',
    ],
  ])(
    'is skipped with a warning when it is %s, and replaces the outline of the same name without adding a footprint',
    async (_kind, outline, text) => {
      // Arrange
      const reason = `Outline "${outline}" should export a function!`;
      succeeded(
        await generate(placing(outline), [['outline', outline, frameSvg]])
      );

      // Act: the outline now loads to no function.
      const example = await generate(Tiny20.value, [
        ['outline', outline, text],
      ]);
      const placed = await generate(placing(outline), [
        ['outline', outline, text],
      ]);

      // Assert
      expect(succeeded(example).warnings).toEqual([
        `Skipped outline "${outline}": ${reason}`,
      ]);
      expect(Object.keys(engineFootprints)).not.toContain('outline');
      expect(placed).toMatchObject({
        type: 'error',
        error: `Error: Outline "${outline}" could not be loaded: ${reason}`,
      });
    }
  );

  it('fails a configuration that uses it with an error that names it', async () => {
    // Act
    const response = await generate(placing('bent_in_use'), [
      ['outline', 'bent_in_use', bentSvg],
    ]);

    // Assert
    expect(response).toMatchObject({
      type: 'error',
      code: 'CONFIG_INVALID',
      error: `Error: Outline "bent_in_use" could not be loaded: ${bentReason('bent_in_use')}`,
    });
  });

  it('replaces the outline of the same name that an earlier generation loaded', async () => {
    // Arrange
    succeeded(
      await generate(placing('edited_frame'), [
        ['outline', 'edited_frame', frameSvg],
      ])
    );

    // Act: the user edits the outline into one that does not load.
    const response = await generate(placing('edited_frame'), [
      ['outline', 'edited_frame', bentSvg],
    ]);

    // Assert
    expect(response).toMatchObject({
      type: 'error',
      error: `Error: Outline "edited_frame" could not be loaded: ${bentReason('edited_frame')}`,
    });
  });
});
