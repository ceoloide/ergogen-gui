// @vitest-environment node
import { createHash } from 'node:crypto';
import * as ergogen from 'ergogen';
import { loadAll } from 'js-yaml';
import { beforeAll, describe, expect, it } from 'vitest';
import Plank from '../src/examples/plank';
import { dumpYaml, loadYaml } from '../src/utils/yaml';
import { registerCommunityFootprints } from '../src/workers/communityFootprints';

// Characterizes js-yaml 4.1 where js-yaml 5 behaves differently. `loadYaml`
// keeps each behavior of `load`. Two expectations changed on purpose with
// js-yaml 5: `loadAll` finds no document in a text without content, and `dump`
// writes a large number with a dot, which js-yaml 4 and 5 read as the same
// number.
describe('js-yaml load behavior', () => {
  it.each([
    ['an empty string', ''],
    ['only spaces', '   '],
  ])('loads %s as undefined', (_name, input) => {
    // Act
    const document = loadYaml(input);

    // Assert
    expect(document).toBeUndefined();
  });

  it.each([
    ['whitespace with a line break and a tab', '   \n\t '],
    ['only a comment', '# just a comment\n'],
  ])('loads %s as null', (_name, input) => {
    // Act
    const document = loadYaml(input);

    // Assert
    expect(document).toBeNull();
  });

  it.each([
    ['an empty string', ''],
    ['only spaces', '   '],
    ['whitespace with a line break and a tab', '   \n\t '],
    ['only a comment', '# just a comment\n'],
  ])('finds no document in %s', (_name, input) => {
    // Act
    const documents = loadAll(input);

    // Assert
    expect(documents).toStrictEqual([]);
  });

  it('merges a `<<` key, and keeps the keys of the mapping itself', () => {
    // Arrange
    const input = 'base: &base {a: 1, b: 2}\nmerged:\n  <<: *base\n  b: 3\n';

    // Act
    const document = loadYaml(input);

    // Assert
    expect(document).toStrictEqual({
      base: { a: 1, b: 2 },
      merged: { a: 1, b: 3 },
    });
  });

  it('loads an ISO date as a Date', () => {
    // Act
    const document = loadYaml('d: 2001-12-14\n');

    // Assert
    expect(document).toStrictEqual({ d: new Date('2001-12-14T00:00:00Z') });
  });

  it('loads an integer with underscores as a number', () => {
    // Act
    const document = loadYaml('d: 1_000\n');

    // Assert
    expect(document).toStrictEqual({ d: 1000 });
  });

  it('loads `!!binary` as a Uint8Array', () => {
    // Act
    const document = loadYaml('d: !!binary aGVsbG8=\n');

    // Assert
    expect(document).toStrictEqual({
      d: new Uint8Array([104, 101, 108, 108, 111]),
    });
  });

  it('loads `!!set` as an object with null values', () => {
    // Act
    const document = loadYaml('d: !!set\n  ? a\n  ? b\n');

    // Assert
    expect(document).toStrictEqual({ d: { a: null, b: null } });
  });

  it('joins a sequence used as a mapping key into a string', () => {
    // Act
    const document = loadYaml('? [a, b]\n: val\n');

    // Assert
    expect(document).toStrictEqual({ 'a,b': 'val' });
  });
});

describe('js-yaml dump behavior', () => {
  it('dumps a large number in exponent notation', () => {
    // Act
    const text = dumpYaml(1e21);

    // Assert
    expect(text).toBe('1.e+21\n');
  });
});

// These bytes come from the canonical engine, so they follow the rule of the
// engine contract tests: not with an ERGOGEN_VERSION override (see
// DEVELOPMENT.md, "Engine contract tests"). A new canonical engine or a changed
// Plank example can change them without any change in js-yaml.
describe.runIf(!process.env.ERGOGEN_VERSION?.trim())(
  'js-yaml dump of the Plank example outputs',
  () => {
    let results: { canonical: unknown; points: unknown; units: unknown };

    beforeAll(async () => {
      // Arrange: parse and generate as the app does. The copy stands for the
      // message that carries the results out of the worker.
      registerCommunityFootprints(ergogen);
      results = structuredClone(
        await ergogen.process(loadYaml(Plank.value), {
          debug: true,
          svg: true,
        })
      );
    }, 20000);

    it('dumps the units byte for byte', () => {
      // Act
      const text = dumpYaml(results.units);

      // Assert
      expect(text).toBe(`U: 19.05
u: 19
cx: 18
cy: 17
$default_stagger: 0
$default_spread: 19
$default_splay: 0
$default_height: 18
$default_width: 18
$default_padding: 19
$default_autobind: 10
visual_x: 17.5
visual_y: 16.5
`);
    });

    it.each([
      [
        'canonical',
        4430,
        '6e94fa9eb83b09d529e5937feabd275c3c09b330a199c4ec7f13565a563dd7ef',
      ],
      [
        'points',
        27026,
        '480356fb5f14158249330a5c2de173668995e72f0e6efe6592fe6abbf7b8a5d0',
      ],
    ] as const)('dumps the %s byte for byte', (output, size, sha256) => {
      // Act
      const text = dumpYaml(results[output]);

      // Assert
      expect({
        size: Buffer.byteLength(text),
        sha256: createHash('sha256').update(text).digest('hex'),
      }).toStrictEqual({ size, sha256 });
    });
  }
);
