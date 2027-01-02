import * as ergogen from 'ergogen';
import { assert, beforeAll, describe, expect, it } from 'vitest';
import type { WorkerResponse } from '../../src/features/generation/ergogen.worker.types';
import {
  expectedKeys,
  expectedRectangleUnionSize,
  invalidSyntaxConfig,
  outlineRectangles,
  probePadInjection,
  staggeredThumbsConfig,
  unknownOutlineConfig,
} from './corpus/corpus';
import { generate } from './corpus/inProcessWorker';
import {
  dxfLineSegments,
  pcbDeclaredNets,
  pcbEdgeCutsSize,
  pcbFootprints,
  segmentDifferences,
  svgOutlineGeometry,
  withoutPcbGenerationDate,
} from './corpus/inspect';

// A small semantic fixture exercises the same prepared engine as the browser,
// including a vendor footprint that the worker adds to the engine.
const twoKeys = {
  points: {
    zones: { matrix: { columns: { one: {}, two: {} }, rows: { row: {} } } },
  },
  outlines: { keys: [{ what: 'rectangle', where: true, size: [18, 18] }] },
  pcbs: {
    board: {
      template: 'kicad8',
      footprints: {
        keys: {
          what: 'ceoloide/switch_mx',
          where: true,
          params: { from: '{{colrow}}', to: 'GND' },
        },
      },
    },
  },
};
let output: {
  points: Record<string, { x: number; y: number }>;
  outlines: { keys: { svg: string } };
  pcbs: { board: string };
};

beforeAll(async () => {
  // Act: run the real engine through the real worker handler, which adds the
  // community footprints that the tests below use.
  const response = await generate(JSON.stringify(twoKeys));
  assert(response.type === 'success', 'the two keys generate');
  output = response.results as typeof output;
}, 20000);

describe('prepared engine semantic corpus', () => {
  it('preserves key count and pitch', () => {
    // Assert
    expect(Object.keys(output.points)).toEqual([
      'matrix_one_row',
      'matrix_two_row',
    ]);
    const { matrix_one_row: one, matrix_two_row: two } = output.points;
    assert(one && two);
    expect(two.x - one.x).toBe(19);
    expect(one.y).toBe(two.y);
  });

  it('preserves outline dimensions without a volatile SVG snapshot', () => {
    // Assert
    expect(output.outlines.keys.svg).toContain('viewBox="0 0 37 18"');
  });

  it('draws a mirrored hull around a mirrored board', async () => {
    // Arrange: a large key next to a small one, mirrored. The engine's older
    // hull gave only one of the two halves a notch between those keys.
    const mirroredBoard = (hullOptions: { symmetric?: boolean }) => ({
      points: {
        zones: {
          matrix: {
            columns: {
              wide: {
                key: { width: 72, height: 72 },
                rows: { middle: { skip: true }, top: { skip: true } },
              },
              narrow: { key: { spread: 45 } },
            },
            rows: { bottom: {}, middle: {}, top: {} },
          },
        },
        mirror: 100,
      },
      outlines: {
        board: [
          {
            what: 'hull',
            concavity: 15,
            ...hullOptions,
            points: [
              'matrix_wide_bottom',
              'matrix_narrow_top',
              'mirror_matrix_wide_bottom',
              'mirror_matrix_narrow_top',
            ],
          },
        ],
      },
    });
    // Compares the outline with its own reflection about its centre line.
    const differencesFromMirrorImage = (dxf: string) => {
      const segments = dxfLineSegments(dxf);
      const width = Math.max(...segments.flat().map(([x]) => x));
      const mirrored = segments.map(([start, end]) => [
        [width - start[0], start[1]],
        [width - end[0], end[1]],
      ]) as typeof segments;
      return segmentDifferences(segments, mirrored);
    };

    // Act
    const byDefault = await ergogen.process(mirroredBoard({}));
    const optedOut = await ergogen.process(mirroredBoard({ symmetric: false }));

    // Assert
    expect(differencesFromMirrorImage(byDefault.outlines.board.dxf)).toEqual({
      missing: [],
      unexpected: [],
    });
    expect(
      differencesFromMirrorImage(optedOut.outlines.board.dxf).missing
    ).not.toEqual([]);
  });

  it('compiles the pinned vendor footprint into a KiCad 8 PCB', () => {
    // Assert
    expect(output.pcbs.board).toContain('(version 20240108)');
    expect(output.pcbs.board.match(/\(footprint /g)).toHaveLength(2);
    expect(output.pcbs.board).toContain('GND');
  });

  it('rejects an unknown footprint rather than emitting a partial PCB', async () => {
    // Arrange
    const invalid = structuredClone(twoKeys);
    invalid.pcbs.board.footprints.keys.what = 'missing/footprint';
    // Act / Assert
    await expect(ergogen.process(invalid, { svg: true })).rejects.toThrow();
  });

  it('compiles the infused-kim diode and rejects the typo name', async () => {
    // Arrange
    const config = structuredClone(twoKeys);
    config.pcbs.board.template = 'kicad5';
    config.pcbs.board.footprints.keys.what = 'infused-kim/diode';

    // Act
    const current = await ergogen.process(config);
    config.pcbs.board.footprints.keys.what = 'infused-kimo/isde';

    // Assert
    expect(current.pcbs.board.match(/\(module /g)).toHaveLength(2);
    expect(current.pcbs.board).toContain('GND');
    await expect(ergogen.process(config)).rejects.toThrow(
      'Field "pcbs.board.footprints.keys.what" should be one of'
    );
  });
});

type CorpusResults = {
  points: Record<string, { x: number; y: number; r: number }>;
  outlines: Record<string, { svg: string; dxf: string }>;
  pcbs: { board: string };
};

const successfulResults = (response: WorkerResponse): CorpusResults => {
  if (response.type !== 'success') {
    throw new Error(`Generation failed: ${response.error}`);
  }
  return response.results as CorpusResults;
};

const outlineOf = ({ outlines }: CorpusResults, name: string) => {
  const outline = outlines[name];
  assert(outline, `outline ${name} is generated`);
  return outline;
};

describe('staggered thumb corpus through the app worker', () => {
  let response: WorkerResponse;
  // A failed generation fails every case with the engine's message, rather
  // than failing the hook and reporting the cases as skipped.
  const results = () => successfulResults(response);

  beforeAll(async () => {
    // Act: the real worker handler, injection evaluator and prepared engine.
    response = await generate(staggeredThumbsConfig, [probePadInjection]);
  }, 20000);

  it('places every key at its hand-derived position', () => {
    // Assert
    expect(Object.keys(results().points)).toEqual(
      expectedKeys.map((key) => key.name)
    );
    for (const key of expectedKeys) {
      const point = results().points[key.name];
      assert(point, `${key.name} is generated`);
      expect(point.x, `${key.name} x`).toBeCloseTo(key.x, 3);
      expect(point.y, `${key.name} y`).toBeCloseTo(key.y, 3);
      expect(point.r, `${key.name} rotation`).toBeCloseTo(key.r, 3);
    }
  });

  it.each(Object.entries(outlineRectangles))(
    'draws outline %s as the union of rotated key rectangles',
    (name, { size, regions }) => {
      // Arrange
      const expected = expectedRectangleUnionSize(size);
      // Act
      const geometry = svgOutlineGeometry(outlineOf(results(), name).svg);
      // Assert
      expect(geometry.width, `${name} width`).toBeCloseTo(expected.width, 2);
      expect(geometry.height, `${name} height`).toBeCloseTo(expected.height, 2);
      expect(geometry.regions, `${name} closed regions`).toBe(regions);
      expect(geometry.otherPaths, `${name} non-line paths`).toBe(0);
    }
  );

  it('fails the region count when one keycap outline is left open', () => {
    // Arrange: drop the closing side of the first keycap rectangle.
    const { svg } = outlineOf(results(), 'keycaps');
    const opened = svg.replace(/ L [-\d.]+ [-\d.]+ Z/, '');
    expect(opened).not.toBe(svg);
    const expected = expectedRectangleUnionSize(outlineRectangles.keycaps.size);
    // Act
    const geometry = svgOutlineGeometry(opened);
    // Assert: the size still matches, so only the region count notices.
    expect(geometry.width).toBeCloseTo(expected.width, 2);
    expect(geometry.height).toBeCloseTo(expected.height, 2);
    expect(geometry.regions).toBe(outlineRectangles.keycaps.regions - 1);
  });

  it.each(Object.keys(outlineRectangles))(
    'writes the same %s geometry to DXF and SVG',
    (name) => {
      // Act
      const svg = svgOutlineGeometry(outlineOf(results(), name).svg);
      const dxf = dxfLineSegments(outlineOf(results(), name).dxf);
      // Assert
      expect(
        segmentDifferences(dxf, svg.segments),
        `${name} DXF segments compared with SVG`
      ).toEqual({ missing: [], unexpected: [] });
    }
  );

  it('places one switch and one custom probe pad on every key', () => {
    // Act
    const footprints = pcbFootprints(results().pcbs.board);
    // Assert: KiCad y points down, Ergogen y points up.
    for (const [library, designator] of [
      ['ceoloide:switch_mx', 'S'],
      ['corpus:probe_pad', 'P'],
    ]) {
      const placed = footprints.filter((fp) => fp.library === library);
      expect(placed.map((fp) => fp.reference)).toEqual(
        expectedKeys.map((_, index) => `${designator}${index + 1}`)
      );
      placed.forEach((footprint, index) => {
        const key = expectedKeys[index];
        assert(key, `${footprint.reference} has an expected key`);
        const label = `${footprint.reference} on ${key.name}`;
        expect(footprint.x, `${label} x`).toBeCloseTo(key.x, 3);
        expect(footprint.y, `${label} y`).toBeCloseTo(-key.y, 3);
        expect(footprint.rotation, `${label} rotation`).toBeCloseTo(key.r, 3);
      });
    }
    expect(footprints).toHaveLength(expectedKeys.length * 2);
  });

  it('connects each footprint to its declared parametric nets', () => {
    // Act
    const footprints = pcbFootprints(results().pcbs.board);
    const declared = pcbDeclaredNets(results().pcbs.board);
    // Assert
    const switches = footprints.filter(
      (fp) => fp.library === 'ceoloide:switch_mx'
    );
    const probes = footprints.filter((fp) => fp.library === 'corpus:probe_pad');
    expect(switches.map((fp) => fp.nets)).toEqual(
      expectedKeys.map((key) => [key.colrow, 'GND'].sort())
    );
    expect(probes.map((fp) => fp.nets)).toEqual(
      expectedKeys.map((key) => [key.zoneColumn])
    );
    for (const net of footprints.flatMap((fp) => fp.nets)) {
      expect(declared, `net ${net} is declared`).toContain(net);
    }
  });

  it('cuts the PCB edge to the board outline', () => {
    // Act
    const edge = pcbEdgeCutsSize(results().pcbs.board);
    const board = svgOutlineGeometry(outlineOf(results(), 'board').svg);
    // Assert
    expect(edge.segments).toBe(board.segments.length);
    expect(edge.width).toBeCloseTo(board.width, 2);
    expect(edge.height).toBeCloseTo(board.height, 2);
  });

  it('repeats identical output apart from the documented PCB date', async () => {
    // Act
    const again = successfulResults(
      await generate(staggeredThumbsConfig, [probePadInjection])
    );
    // Assert
    expect(again.points).toEqual(results().points);
    expect(again.outlines).toEqual(results().outlines);
    expect(results().pcbs.board).toMatch(/\(date "\d{4}-\d{2}-\d{2}"\)/);
    expect(withoutPcbGenerationDate(again.pcbs.board)).toBe(
      withoutPcbGenerationDate(results().pcbs.board)
    );
  });
});

describe('community footprints through the app worker', () => {
  const placing = (...names: string[]) =>
    JSON.stringify({
      points: { zones: { matrix: {} } },
      pcbs: {
        board: {
          footprints: Object.fromEntries(
            names.map((what, index) => [
              `placed_${index}`,
              { what, where: true },
            ])
          ),
        },
      },
    });
  const boardOf = (response: WorkerResponse) =>
    successfulResults(response).pcbs.board;

  it('give way to a footprint of the user with the same name, in each generation', async () => {
    // Arrange
    const replaced = 'ceoloide/utility_text';
    const kept = 'ceoloide/mounting_hole_npth';
    const config = placing(replaced, kept);
    const injections = [
      [
        'footprint',
        replaced,
        'module.exports = { params: {}, body: () => \'(footprint "user:text")\' };',
      ],
    ];
    const bundled = boardOf(await generate(config));

    // Act
    const first = boardOf(await generate(config, injections));
    const second = boardOf(await generate(config, injections));

    // Assert
    expect(bundled).not.toContain('user:text');
    for (const board of [first, second]) {
      expect(board.match(/user:text/g)).toHaveLength(1);
      expect(board).toContain('ceoloide:mounting_hole_npth');
    }
  });
});

describe('SVG outlines through the app worker', () => {
  // A flag with no mirror symmetry, so a flipped copy and a copy as drawn
  // differ.
  const flagPath = 'M 0 0 L 0 -2.5 L -2.5 -2.5 L -2.5 5 Z';
  // In model coordinates (y up) the flag's corners are (0, 0), (0, 2.5),
  // (-2.5, 2.5) and (-2.5, -5) on a key at x. dxfLineSegments moves the lowest
  // x and y to 0, so every corner also moves by (2.5, 5).
  type Corner = [number, number];
  const flagAt = (x: number): [Corner, Corner][] => {
    const right: Corner = [x + 2.5, 5];
    const topRight: Corner = [x + 2.5, 7.5];
    const topLeft: Corner = [x, 7.5];
    const bottom: Corner = [x, 0];
    return [
      [right, topRight],
      [topRight, topLeft],
      [topLeft, bottom],
      [bottom, right],
    ];
  };

  it('keeps an SVG outline with resist as drawn on the mirrored key', async () => {
    // Arrange: one key at x 0 and its mirror at x 40.
    const config = `
points:
  zones:
    matrix:
  mirror:
    distance: 40
outlines:
  flag:
    - what: svg
      where: true
      resist: true
      paths: ${flagPath}
`;

    // Act
    const results = successfulResults(await generate(config));

    // Assert
    expect(
      segmentDifferences(dxfLineSegments(outlineOf(results, 'flag').dxf), [
        ...flagAt(0),
        ...flagAt(40),
      ])
    ).toEqual({ missing: [], unexpected: [] });
  });

  it.each([
    [
      'an SVG file uploaded in the settings',
      'corpus_uploaded_flag',
      `<svg><path d="${flagPath}" /></svg>`,
    ],
    [
      'the svg module of Ergogen 4.3.0',
      'corpus_svg_module_flag',
      `const svg = require('../svg');
module.exports = svg.outline(['${flagPath}']);`,
    ],
    [
      'the svg_paths_to_outline helper of earlier engines',
      'corpus_legacy_flag',
      `const u = require('../utils');
module.exports = (config, name, points, outlines, units) => {
    const paths = ['${flagPath}'];
    return u.svg_paths_to_outline(paths, config, name, points, outlines, units);
};`,
    ],
  ])(
    'draws a custom outline made from %s',
    async (_, outlineName, outlineCode) => {
      // Arrange
      const config = `
points:
  zones:
    matrix:
outlines:
  flag:
    - what: ${outlineName}
      where: true
`;

      // Act
      const results = successfulResults(
        await generate(config, [['outline', outlineName, outlineCode]])
      );

      // Assert
      expect(
        segmentDifferences(
          dxfLineSegments(outlineOf(results, 'flag').dxf),
          flagAt(0)
        )
      ).toEqual({ missing: [], unexpected: [] });
    }
  );
});

describe('invalid corpus inputs through the app worker', () => {
  it.each([
    [
      'invalid YAML syntax',
      invalidSyntaxConfig,
      [],
      'Input is not valid YAML, JSON, or JS Code!',
      'CONFIG_INVALID',
    ],
    [
      'a reference to a missing outline',
      unknownOutlineConfig,
      [],
      'Field "outlines.board.0.name" does not name an existing outline!',
      'CONFIG_INVALID',
    ],
    [
      'a custom footprint that throws while loading',
      staggeredThumbsConfig,
      [['footprint', 'corpus/broken', "throw new Error('broken footprint');"]],
      'broken footprint',
      'INJECTION_INVALID',
    ],
  ])(
    'reports %s instead of returning output',
    async (_, config, injections, message, code) => {
      // Act
      const response = await generate(config, injections as string[][]);
      // Assert
      expect(response).toEqual({
        type: 'error',
        error: expect.stringContaining(message),
        code,
        requestId: 'corpus',
      });
    }
  );
});
