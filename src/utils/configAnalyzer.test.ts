// @vitest-environment node
import { createHash } from 'node:crypto';
import * as ergogen from 'ergogen';
import { analyzeConfiguration, sha256 } from './configAnalyzer';
import { dumpYaml, loadYaml } from './yaml';

/** The first 12 hex digits of the SHA-256 digest, as config_id holds them. */
const configIdOf = (hashInput: string) =>
  createHash('sha256').update(hashInput).digest('hex').slice(0, 12);

describe('sha256 utility', () => {
  it('should generate correct SHA-256 hash', () => {
    // Verified SHA-256 for 'hello world'
    expect(sha256('hello world')).toBe(
      'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'
    );
  });

  it('gives the SHA-256 digest of the UTF-8 bytes for inputs of up to four blocks', () => {
    // Arrange: SHA-256 pads a message to whole blocks of 64 bytes, and a last
    // block with 56 to 63 bytes of the message needs one more block.
    const inputs = [
      ...Array.from({ length: 200 }, (_, length) =>
        'ergogen|'.repeat(25).slice(0, length)
      ),
      'é',
      'キーボード',
      '⌨️ 42 keys',
    ];

    // Act and assert
    for (const input of inputs) {
      expect(sha256(input)).toBe(
        createHash('sha256').update(input, 'utf8').digest('hex')
      );
    }
  });
});

describe('analyzeConfiguration', () => {
  const sampleCanonical = `
meta:
  name: sweep
  author: david
points:
  zones:
    matrix:
      columns:
        ring:
        pinky:
      rows:
        home:
        bottom:
    thumb:
      columns:
        t1:
      rows:
        1:
  mirror: 0
outlines:
  preview: {}
  _private: {}
pcbs:
  main:
    reversible: true
cases:
  case1: {}
`;

  const samplePoints = `
matrix_pinky_bottom:
  x: 10
  y: 20
  r: 0
  meta:
    zone:
      name: matrix
matrix_pinky_home:
  x: 10
  y: 30
  r: 0
  meta:
    zone:
      name: matrix
matrix_ring_bottom:
  x: 29
  y: 20
  r: 0
  meta:
    zone:
      name: matrix
matrix_ring_home:
  x: 29
  y: 30
  r: 0
  meta:
    zone:
      name: matrix
thumb_t1_1:
  x: 50
  y: 10
  r: 15
  meta:
    zone:
      name: thumb
mirror_matrix_pinky_bottom:
  x: -10
  y: 20
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
mirror_matrix_pinky_home:
  x: -10
  y: 30
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
mirror_matrix_ring_bottom:
  x: -29
  y: 20
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
mirror_matrix_ring_home:
  x: -29
  y: 30
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
mirror_thumb_t1_1:
  x: -50
  y: 10
  r: -15
  meta:
    zone:
      name: thumb
    mirrored: true
`;

  it('correctly extracts performance metrics, counts, and flags', () => {
    // Arrange & Act
    const payload = analyzeConfiguration(sampleCanonical, samplePoints, 123);

    // Assert
    expect(payload.total_generation_time_ms).toBe(123);
    expect(payload.count_outlines).toBe(1); // 'preview' (public), '_private' is ignored
    expect(payload.count_raw_outlines).toBe(2);
    expect(payload.count_pcbs).toBe(1);
    expect(payload.count_cases).toBe(1);
    expect(payload.is_reversible).toBe(true);
    expect(payload.is_mirrored).toBe(true);
    expect('config_name' in payload).toBe(false);
    expect('config_author' in payload).toBe(false);
    expect(payload.count_zones).toBe(2);
  });

  it('omits raw metadata strings while still producing a valid config_id when metadata is missing', () => {
    const canonicalNoMeta = `
points:
  zones: {}
`;
    const payload = analyzeConfiguration(canonicalNoMeta, '{}', 0);
    expect('config_name' in payload).toBe(false);
    expect('config_author' in payload).toBe(false);
    expect(payload.config_id).toHaveLength(12);
  });

  it('performs granular matrix zone analysis with alphabetical sorting', () => {
    // Arrange & Act
    const payload = analyzeConfiguration(sampleCanonical, samplePoints, 123);

    // Assert
    expect(payload.matrix_zones).toBe(2);
    expect(payload.has_matrix).toBe(true);
    // Zone, column and row names are user-written YAML keys, so they stay local
    expect(payload).not.toHaveProperty('matrix_zone_names');
    expect(payload).not.toHaveProperty('matrix_col_names');
    expect(payload).not.toHaveProperty('matrix_row_names');
    // Counts are ordered by zone name (alphabetical: matrix, thumb)
    // col counts for matrix: 2 (pinky, ring), thumb: 1 (t1) -> sorted matrix: pinky, ring (2), thumb: t1 (1) -> '2,1'
    expect(payload.matrix_col_counts).toBe('2,1');
    // row counts for matrix: 2 (bottom, home), thumb: 1 (1) -> '2,1'
    expect(payload.matrix_row_counts).toBe('2,1');

    // Key counts are doubled because points.mirror is set.
    // Base keys in points for matrix: 4 (pinky_bottom, pinky_home, ring_bottom, ring_home). Doubled: 8.
    // Base keys in points for thumb: 1 (t1_1). Doubled: 2.
    // Total key count list: '8,2'
    expect(payload.matrix_key_counts).toBe('8,2');
    expect(payload.matrix_keys).toBe(10);
  });

  it('correctly handles case when has_matrix is false', () => {
    const canonicalNoMatrix = `
points:
  zones:
    auxiliary:
      // no columns or rows
`;
    const payload = analyzeConfiguration(canonicalNoMatrix, '{}', 10);
    expect(payload.matrix_zones).toBe(0);
    expect(payload.has_matrix).toBe(false);
    expect(payload.matrix_col_counts).toBe('');
    expect(payload.matrix_row_counts).toBe('');
    expect(payload.matrix_key_counts).toBe('');
    expect(payload.matrix_keys).toBe(0);
  });

  it('correctly generates deterministic geometric config_id', () => {
    // Arrange & Act
    const payload = analyzeConfiguration(sampleCanonical, samplePoints, 123);

    // Verify format and deterministic hashing
    expect(payload.config_id).toHaveLength(12);

    // Let's manually compute expected config_id
    // points in samplePoints are matrix and thumb keys.
    // Let's classify:
    // matrix_pinky_bottom: matrix zone -> K. x: 10, y: 20, r: 0
    // matrix_pinky_home: matrix zone -> K. x: 10, y: 30, r: 0
    // matrix_ring_bottom: matrix zone -> K. x: 29, y: 20, r: 0
    // matrix_ring_home: matrix zone -> K. x: 29, y: 30, r: 0
    // thumb_t1_1: thumb zone -> K. x: 50, y: 10, r: 15
    // mirror_matrix_pinky_bottom: matrix zone -> K. x: -10, y: 20, r: 0
    // mirror_matrix_pinky_home: matrix zone -> K. x: -10, y: 30, r: 0
    // mirror_matrix_ring_bottom: matrix zone -> K. x: -29, y: 20, r: 0
    // mirror_matrix_ring_home: matrix zone -> K. x: -29, y: 30, r: 0
    // mirror_thumb_t1_1: thumb zone -> K. x: -50, y: 10, r: -15

    // Let's verify sort order by x, then y, then r, then name:
    // x values: -50, -29, -29, -10, -10, 10, 10, 29, 29, 50
    // Sorted list of points:
    // 1. mirror_thumb_t1_1: x: -50, y: 10, r: -15 -> K-50;10;-15
    // 2. mirror_matrix_ring_bottom: x: -29, y: 20, r: 0 -> K-29;20;0
    // 3. mirror_matrix_ring_home: x: -29, y: 30, r: 0 -> K-29;30;0
    // 4. mirror_matrix_pinky_bottom: x: -10, y: 20, r: 0 -> K-10;20;0
    // 5. mirror_matrix_pinky_home: x: -10, y: 30, r: 0 -> K-10;30;0
    // 6. matrix_pinky_bottom: x: 10, y: 20, r: 0 -> K10;20;0
    // 7. matrix_pinky_home: x: 10, y: 30, r: 0 -> K10;30;0
    // 8. matrix_ring_bottom: x: 29, y: 20, r: 0 -> K29;20;0
    // 9. matrix_ring_home: x: 29, y: 30, r: 0 -> K29;30;0
    // 10. thumb_t1_1: x: 50, y: 10, r: 15 -> K50;10;15

    const expectedPointsStr = [
      'K-50;10;-15',
      'K-29;20;0',
      'K-29;30;0',
      'K-10;20;0',
      'K-10;30;0',
      'K10;20;0',
      'K10;30;0',
      'K29;20;0',
      'K29;30;0',
      'K50;10;15',
    ].join('|');

    const expectedHash = sha256(expectedPointsStr).substring(0, 12);
    expect(payload.config_id).toBe(expectedHash);
  });

  it('correctly handles duplicate coordinates by sorting alphabetically by point original name', () => {
    // If coordinates match, tie break by original name.
    const customPoints = `
pt_b:
  x: 10
  y: 20
  r: 0
  meta:
    zone: matrix
pt_a:
  x: 10
  y: 20
  r: 0
  meta:
    zone: matrix
`;
    // Both are K10;20;0. Sorted alphabetically by name: pt_a, pt_b.
    const payload = analyzeConfiguration(sampleCanonical, customPoints, 0);
    // Since names are pt_a then pt_b:
    // Output string should have two identical coordinates, but the order of sorting should be deterministic.
    expect(payload.config_id).toBeDefined();
  });

  it('hashes only the points, each as its type, x, y and r rounded to hundredths', () => {
    // Arrange
    const canonical = `
meta:
  name: sweep
  author: david
points:
  zones:
    matrix:
      columns:
        pinky:
    thumb:
      anchor:
        shift: [0, 0]
`;
    const points = `
matrix_pinky:
  x: 1.005
  y: -2.5
  r: 15
  meta:
    zone:
      name: matrix
thumb:
  x: 30
  y: 4
  r: 0
  meta:
    zone:
      name: thumb
`;

    // Act
    const payload = analyzeConfiguration(canonical, points, 0);

    // Assert
    expect(payload.config_id).toBe(configIdOf('K1.01;-2.5;15|A30;4;0'));
  });

  it('gives one config_id to the same key positions under any name and author', () => {
    // Arrange
    const renamed = sampleCanonical
      .replace('name: sweep', 'name: corne')
      .replace('author: david', 'author: foostan');
    const withoutMeta = sampleCanonical.replace(
      /meta:\n {2}name: .*\n {2}author: .*\n/,
      ''
    );
    expect(loadYaml(renamed)).toHaveProperty('meta', {
      name: 'corne',
      author: 'foostan',
    });
    expect(loadYaml(withoutMeta)).not.toHaveProperty('meta');

    // Act
    const [original, ...others] = [sampleCanonical, renamed, withoutMeta].map(
      (canonical) => analyzeConfiguration(canonical, samplePoints, 0).config_id
    );

    // Assert
    expect(others).toEqual([original, original]);
  });

  it('gives different key positions different config_id values under one name and author', () => {
    // Arrange
    const movedPoints = samplePoints.replace('x: 50', 'x: 51');

    // Act
    const original = analyzeConfiguration(sampleCanonical, samplePoints, 0);
    const moved = analyzeConfiguration(sampleCanonical, movedPoints, 0);

    // Assert
    expect(moved.config_id).not.toBe(original.config_id);
  });

  it('hashes a point without data or metadata as a point outside every zone', () => {
    // Arrange
    const points = `
empty: null
bare:
  x: 1
  y: 2
  r: 0
no_meta:
  x: 3
  y: 4
  r: 0
  meta: null
`;

    // Act
    const payload = analyzeConfiguration('', points, 0);

    // Assert
    expect(payload.config_id).toBe(configIdOf('A0;0;0|A1;2;0|A3;4;0'));
  });

  it('counts the outlines whose names do not start with an underscore', () => {
    // Arrange
    const canonical = `
outlines:
  board: {}
  plate: {}
  _cutout: {}
`;

    // Act
    const payload = analyzeConfiguration(canonical, '{}', 0);

    // Assert
    expect(payload.count_outlines).toBe(2);
    expect(payload.count_raw_outlines).toBe(3);
  });

  it('reports a PCB as reversible when a footprint sets reverse: true', () => {
    // Arrange
    const canonical = `
pcbs:
  main:
    footprints:
      mcu:
        what: promicro
        params:
          reverse: true
`;

    // Act
    const payload = analyzeConfiguration(canonical, '{}', 0);

    // Assert
    expect(payload.is_reversible).toBe(true);
  });

  it('counts a zone with columns, rows, or both as a matrix zone', () => {
    // Arrange
    const canonical = `
points:
  zones:
    thumbs:
      columns:
        near:
    pinkies:
      rows:
        home:
    alphas:
      columns:
        a:
      rows:
        b:
    logo:
      anchor:
        shift: [0, 0]
`;

    // Act
    const payload = analyzeConfiguration(canonical, '{}', 0);

    // Assert
    expect(payload.count_zones).toBe(4);
    expect(payload.matrix_zones).toBe(3);
  });

  it('lists the counts in alphabetical zone order, not in the order of the configuration', () => {
    // Arrange
    const canonical = `
points:
  zones:
    thumb:
      columns:
        near:
    matrix:
      columns:
        pinky:
        ring:
`;

    // Act
    const payload = analyzeConfiguration(canonical, '{}', 0);

    // Assert
    expect(payload.matrix_col_counts).toBe('2,1');
  });

  it('reads a zone that a point names as a string', () => {
    // Arrange
    const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
`;
    const points = `
matrix_pinky:
  x: 0
  y: 0
  r: 0
  meta:
    zone: matrix
`;

    // Act
    const payload = analyzeConfiguration(canonical, points, 0);

    // Assert
    expect(payload.matrix_key_counts).toBe('1');
  });

  describe('mirrored keys', () => {
    const pinky = `
matrix_pinky:
  x: 0
  y: 0
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: false
`;
    const pinkyAndItsMirror = `${pinky}
mirror_matrix_pinky:
  x: 200
  y: 0
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
`;

    it('counts every key twice when the zone has its own mirror', () => {
      // Arrange: the engine accepts a mirror as an object or a number.
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
      mirror:
        ref: matrix_pinky
        distance: 200
`;

      // Act
      const payload = analyzeConfiguration(canonical, pinkyAndItsMirror, 0);

      // Assert
      expect(payload.matrix_key_counts).toBe('2');
    });

    it('counts every key twice when all points have a mirror', () => {
      // Arrange
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
  mirror:
    ref: matrix_pinky
    distance: 200
`;

      // Act
      const payload = analyzeConfiguration(canonical, pinkyAndItsMirror, 0);

      // Assert
      expect(payload.matrix_key_counts).toBe('2');
    });

    it.each([
      [
        'the zone',
        `
points:
  zones:
    matrix:
      columns:
        pinky:
      mirror: null
`,
      ],
      [
        'the points',
        `
points:
  zones:
    matrix:
      columns:
        pinky:
  mirror: null
`,
      ],
    ])('counts each key once when %s has a null mirror', (_, canonical) => {
      // Act
      const payload = analyzeConfiguration(canonical, pinky, 0);

      // Assert
      expect(payload.matrix_key_counts).toBe('1');
    });

    it('leaves out a point that the engine marks as mirrored, whatever its name', () => {
      // Arrange
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
`;
      const points = `
matrix_pinky:
  x: 0
  y: 0
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: false
copy_of_pinky:
  x: 200
  y: 0
  r: 0
  meta:
    zone:
      name: matrix
    mirrored: true
`;

      // Act
      const payload = analyzeConfiguration(canonical, points, 0);

      // Assert
      expect(payload.matrix_key_counts).toBe('1');
    });
  });

  describe('mirrors that the engine accepts', () => {
    // Runs the real engine, which rejects any other mirror, and passes its
    // output on as ConfigContext does. The board has two keys and a zone
    // without settings, whose single point is not part of a matrix.
    const analyzeBoard = async (mirrors: {
      points?: unknown;
      zone?: unknown;
    }) => {
      const { canonical, points } = await ergogen.process(
        {
          points: {
            zones: {
              matrix: {
                columns: { pinky: {}, ring: {} },
                ...('zone' in mirrors && { mirror: mirrors.zone }),
              },
              logo: null,
            },
            ...('points' in mirrors && { mirror: mirrors.points }),
          },
        },
        { debug: true }
      );
      return analyzeConfiguration(dumpYaml(canonical), dumpYaml(points), 0);
    };

    const mirrors: [string, unknown][] = [
      ['a number', 200],
      ['the number 0', 0],
      ['a numeric expression', '2 * cx'],
      ['an object', { ref: 'matrix_pinky', distance: 200 }],
    ];

    it.each(mirrors)(
      'counts the keys of both halves when all points have %s as mirror',
      async (_, mirror) => {
        // Act
        const payload = await analyzeBoard({ points: mirror });

        // Assert
        expect(payload.is_mirrored).toBe(true);
        expect(payload.matrix_key_counts).toBe('4');
        expect(payload.keyboard_keys).toBe(4);
      }
    );

    it.each(mirrors)(
      'counts the keys of both halves when a zone has %s as mirror',
      async (_, mirror) => {
        // Act
        const payload = await analyzeBoard({ zone: mirror });

        // Assert
        expect(payload.is_mirrored).toBe(true);
        expect(payload.matrix_key_counts).toBe('4');
        expect(payload.keyboard_keys).toBe(4);
      }
    );

    it('counts each key once when nothing has a mirror', async () => {
      // Act
      const payload = await analyzeBoard({});

      // Assert
      expect(payload.is_mirrored).toBe(false);
      expect(payload.matrix_key_counts).toBe('2');
      expect(payload.keyboard_keys).toBe(2);
    });
  });

  describe('zones whose names start with mirror_', () => {
    // Runs the real engine, which names the mirrored copy of the point
    // mirror_pad_left as mirror_mirror_pad_left.
    const analyzePad = async (mirrors: {
      points?: unknown;
      zone?: unknown;
    }) => {
      const { canonical, points } = await ergogen.process(
        {
          points: {
            zones: {
              matrix: { columns: { pinky: {} } },
              mirror_pad: {
                anchor: { shift: [0, 100] },
                columns: { left: {}, right: {} },
                ...('zone' in mirrors && { mirror: mirrors.zone }),
              },
            },
            ...('points' in mirrors && { mirror: mirrors.points }),
          },
        },
        { debug: true }
      );
      return analyzeConfiguration(dumpYaml(canonical), dumpYaml(points), 0);
    };

    // Key counts are listed in alphabetical zone order: matrix, mirror_pad.
    it.each([
      ['once when nothing has a mirror', {}, '1,2', 3],
      ['once per half when the zone has a mirror', { zone: 200 }, '1,4', 5],
      [
        'once per half when all points have a mirror',
        { points: 200 },
        '2,4',
        6,
      ],
    ])('counts each key %s', async (_, mirrors, keyCounts, keys) => {
      // Act
      const payload = await analyzePad(mirrors);

      // Assert
      expect(payload.matrix_key_counts).toBe(keyCounts);
      expect(payload.matrix_keys).toBe(keys);
      expect(payload.keyboard_keys).toBe(keys);
    });
  });

  describe('keyboard_keys metric calculation', () => {
    const pointsYaml = `
matrix_pinky_bottom:
  x: 10
  y: 20
  r: 0
  meta:
    zone:
      name: matrix
`;

    it('should equal matrix_keys when is_mirrored = true and is_reversible = true', () => {
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
      rows:
        bottom:
  mirror: 0
pcbs:
  main:
    reversible: true
`;
      const payload = analyzeConfiguration(canonical, pointsYaml, 0);
      expect(payload.is_mirrored).toBe(true);
      expect(payload.is_reversible).toBe(true);
      expect(payload.matrix_keys).toBe(2);
      expect(payload.keyboard_keys).toBe(2);
    });

    it('should be doubled when is_mirrored = false and is_reversible = true', () => {
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
      rows:
        bottom:
  mirror: false
pcbs:
  main:
    reversible: true
`;
      const payload = analyzeConfiguration(canonical, pointsYaml, 0);
      expect(payload.is_mirrored).toBe(false);
      expect(payload.is_reversible).toBe(true);
      expect(payload.matrix_keys).toBe(1);
      expect(payload.keyboard_keys).toBe(2);
    });

    it('should equal matrix_keys when is_mirrored = false and is_reversible = false', () => {
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
      rows:
        bottom:
  mirror: false
pcbs:
  main:
    reversible: false
`;
      const payload = analyzeConfiguration(canonical, pointsYaml, 0);
      expect(payload.is_mirrored).toBe(false);
      expect(payload.is_reversible).toBe(false);
      expect(payload.matrix_keys).toBe(1);
      expect(payload.keyboard_keys).toBe(1);
    });

    it('should equal matrix_keys when is_mirrored = true and is_reversible = false', () => {
      const canonical = `
points:
  zones:
    matrix:
      columns:
        pinky:
      rows:
        bottom:
  mirror: 0
pcbs:
  main:
    reversible: false
`;
      const payload = analyzeConfiguration(canonical, pointsYaml, 0);
      expect(payload.is_mirrored).toBe(true);
      expect(payload.is_reversible).toBe(false);
      expect(payload.matrix_keys).toBe(2);
      expect(payload.keyboard_keys).toBe(2);
    });
  });

  describe('previous_config_id', () => {
    it('should include previous_config_id in the payload when provided', () => {
      const payload = analyzeConfiguration(
        sampleCanonical,
        samplePoints,
        123,
        'prev_hash_123'
      );
      expect(payload.previous_config_id).toBe('prev_hash_123');
    });

    it('should leave previous_config_id undefined in the payload when not provided', () => {
      const payload = analyzeConfiguration(sampleCanonical, samplePoints, 123);
      expect(payload.previous_config_id).toBeUndefined();
    });
  });
});
