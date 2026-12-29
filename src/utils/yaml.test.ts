// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { dumpYaml, loadYaml } from './yaml';

// The expected values are those of js-yaml 4.1.
describe('loadYaml', () => {
  it.each([
    [
      'integers',
      '[0, +7, -7, 017, 1_000, 1__0, 0x1F, 0x1_F, 0o17, 0b1_1]',
      [0, 7, -7, 17, 1000, 10, 31, 31, 15, 3],
    ],
    [
      'signed integers',
      '[-0, +0, -0x1F, +0o17, -0b11, -1_000]',
      [0, 0, -31, 15, -3, -1000],
    ],
    [
      'decimals',
      '[1.5, 1., .5, -1.5, 1_0.5, 1.5_0, ._5, 0_1, 1e3, 1_0e-1]',
      [1.5, 1, 0.5, -1.5, 10.5, 1.5, 0.5, 1, 1000, 1],
    ],
    ['special numbers', '[.inf, -.INF, .nan]', [Infinity, -Infinity, NaN]],
    [
      'text like numbers',
      '[-.5, +.5, 1_, 0x1_, _1, 1e1_0, 0b12, 0o8, 1.2.3, 12:30]',
      [
        '-.5',
        '+.5',
        '1_',
        '0x1_',
        '_1',
        '1e1_0',
        '0b12',
        '0o8',
        '1.2.3',
        '12:30',
      ],
    ],
    [
      'numbers with a tag',
      '[!!int 0b1_1, !!int "7", !!float 1_0, !!float .5]',
      [3, 7, 10, 0.5],
    ],
    [
      'words',
      '[yes, no, on, True, false, Null, ~, "1"]',
      ['yes', 'no', 'on', true, false, null, null, '1'],
    ],
    [
      'timestamps',
      '[2001-12-14T01:02:03Z, 2001-12-14 1:02:03 +2]',
      [new Date('2001-12-14T01:02:03Z'), new Date('2001-12-13T23:02:03Z')],
    ],
    [
      'ordered maps and pairs',
      '[!!omap [a: 1, b: 2], !!pairs [a: 1, a: 2]]',
      [
        [{ a: 1 }, { b: 2 }],
        [
          ['a', 1],
          ['a', 2],
        ],
      ],
    ],
    ['an empty set', '!!set {}', {}],
    [
      'keys that are not text',
      '{1: a, 1.5: b, null: c, true: d}',
      { 1: 'a', 1.5: 'b', null: 'c', true: 'd' },
    ],
    [
      'a merged list of mappings',
      '{<<: [{a: 1}, {a: 2, b: 3}], c: 4}',
      { a: 1, b: 3, c: 4 },
    ],
    ['a document with markers', '---\na: 1\n...\n', { a: 1 }],
    ['an empty document', '---\n', null],
    ['a line break', '\n', undefined],
    ['spaces before a line break', '  \n', undefined],
    ['two line breaks', '\n\n', null],
  ])('loads %s', (_name, text, expected) => {
    // Act
    const document = loadYaml(text);

    // Assert
    expect(document).toStrictEqual(expected);
  });

  it.each([
    ['a closing bracket', 'a:\n  b: [\n    1\n  ]\n', { a: { b: [1] } }],
    ['a closing brace', 'a: {\n  b: 1\n}\n', { a: { b: 1 } }],
    ['lists in a list', '- - a: [\n1,\n[\n2\n]\n]\n', [[{ a: [1, [2]] }]]],
    ['a tab', 'a: [\n\t1\n]\n', { a: [1] }],
    ['a comment', 'a: [1, # one\n# two\n2]\n', { a: [1, 2] }],
    ['a quoted text', 'a:\n  b: "x\n  y"\n', { a: { b: 'x y' } }],
    ['Windows line breaks', 'a: [\r\n  1\r\n]\r\n', { a: [1] }],
  ])('loads %s that is not indented', (_name, text, expected) => {
    // Act
    const document = loadYaml(text);

    // Assert
    expect(document).toStrictEqual(expected);
  });

  it.each([
    ['two documents', 'a: 1\n---\nb: 2\n', 'expected a single document'],
    ['a duplicated key', 'a: 1\na: 2\n', 'duplicated mapping key'],
    ['a set with values', '!!set {a: 1}', 'cannot resolve'],
    ['a number tag on text', '!!int one', 'cannot resolve'],
    ['an unclosed list', '[1, 2', 'unexpected end of the stream'],
    ['an unclosed list of lines', 'a: [\n1,\n2\n', 'unexpected end'],
    ['a tab in a list below a text', '- a\n- [1,\t2]\n', 'deficient'],
    ['a tab in a list below a block', 'a: |\n  b\nc: [1,\t2]\n', 'deficient'],
  ])('throws on %s', (_name, text, message) => {
    // Act and assert
    expect(() => loadYaml(text)).toThrow(message);
  });
});

describe('dumpYaml', () => {
  it('quotes text that starts with an indicator, but no number', () => {
    // Arrange
    const value = { shift: ['-0.5cx', -0.5, '?a', ':a', '=a'], '-key': 'a-b' };

    // Act
    const text = dumpYaml(value);

    // Assert
    expect(text).toBe(`shift:
  - '-0.5cx'
  - -0.5
  - '?a'
  - ':a'
  - '=a'
'-key': a-b
`);
  });

  it('writes the fields of a class instance', () => {
    // Arrange
    class Point {
      x = 1;
      meta = { name: 'a' };
    }

    // Act
    const text = dumpYaml({ point: new Point() });

    // Assert
    expect(text).toBe('point:\n  x: 1\n  meta:\n    name: a\n');
  });

  it('writes spaces in single quotes', () => {
    // Act
    const text = dumpYaml({ label: ' ' });

    // Assert
    expect(text).toBe("label: ' '\n");
  });

  it('folds a long text that starts with an indicator', () => {
    // Arrange
    const value = [`-${'word '.repeat(20)}end`];

    // Act
    const text = dumpYaml(value);

    // Assert
    expect(text).toMatch(/^- >-\n {2}-word /);
  });
});
