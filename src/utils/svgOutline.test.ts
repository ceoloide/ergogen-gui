// @vitest-environment node
import { injectionFileExtension, isSvgOutline } from './svgOutline';

describe('isSvgOutline', () => {
  it.each([
    ['an svg element', '<svg><path d="M 0 0 L 1 0 L 1 1 Z" /></svg>'],
    ['an XML declaration', '<?xml version="1.0"?>\n<svg></svg>'],
    ['a comment before the svg element', '<!-- Editor -->\n<svg></svg>'],
    ['a byte order mark and white space', '\uFEFF\n  <svg></svg>'],
  ])('reads an outline that starts with %s as SVG', (_start, text) => {
    // Act & Assert
    expect(isSvgOutline(text)).toBe(true);
  });

  it.each([
    ['a require', "const svg = require('../svg');"],
    ['a line comment', '// <svg> in a comment\nmodule.exports = () => {}'],
    ['a blank line', '\nmodule.exports = () => {}'],
    ['nothing', ''],
  ])('reads an outline that starts with %s as JavaScript', (_start, text) => {
    // Act & Assert
    expect(isSvgOutline(text)).toBe(false);
  });
});

describe('injectionFileExtension', () => {
  it.each([
    ['outline', '<svg></svg>', '.svg'],
    ['outline', 'module.exports = () => {}', '.js'],
    ['footprint', '<svg></svg>', '.js'],
    ['template', 'module.exports = {}', '.js'],
  ])(
    'gives a %s that holds %j the extension %s',
    (type, content, extension) => {
      // Act & Assert
      expect(injectionFileExtension(type, content)).toBe(extension);
    }
  );
});
