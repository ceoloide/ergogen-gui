import { createInjectionModule } from './injectionEvaluator';

describe('injectionEvaluator', () => {
  it('should evaluate an injection with no require statement', () => {
    // Arrange
    const injectionCode = `
      module.exports = (a, b) => a + b;
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as (
      ...args: unknown[]
    ) => unknown;

    // Assert
    expect(typeof fn).toBe('function');
    expect(fn(2, 3)).toBe(5);
  });

  it('should evaluate an injection that requires makerjs', () => {
    // Arrange
    const injectionCode = `
      const m = require('makerjs');
      module.exports = () => {
        return new m.paths.Line([0, 0], [0, 10]);
      };
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as () => any;

    // Assert
    expect(typeof fn).toBe('function');
    const path = fn();
    expect(path.type).toBe('line');
    expect(path.origin).toEqual([0, 0]);
    expect(path.end).toEqual([0, 10]);
  });

  it('should evaluate an injection that requires utils', () => {
    // Arrange
    const injectionCode = `
      const u = require('../utils');
      module.exports = () => u.deepcopy({ size: [18, 18] });
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as () => unknown;

    // Assert
    expect(fn()).toEqual({ size: [18, 18] });
  });

  it.each([
    [
      'the svg module',
      `const svg = require('../svg');
       module.exports = svg.outline(['M 0 0 L 10 0 L 10 5 Z']);`,
    ],
    [
      'the svg_paths_to_outline helper of earlier engines',
      `const u = require('../utils');
       module.exports = (config, name, points, outlines, units) =>
         u.svg_paths_to_outline(['M 0 0 L 10 0 L 10 5 Z'], config, name, points, outlines, units);`,
    ],
  ])('should draw an SVG outline made with %s', (_, injectionCode) => {
    // Arrange
    type Outline = (
      config: object,
      name: string,
      points: object,
      outlines: object,
      units: object
    ) => [(point: object) => [object, { low: number[]; high: number[] }]];
    const outline = createInjectionModule(injectionCode) as Outline;

    // Act
    const [shapeAt] = outline({}, 'outlines.custom', {}, {}, {});
    const [, extents] = shapeAt({ meta: { mirrored: false } });

    // Assert: SVG y points down, outline y points up.
    expect(extents).toEqual({ low: [0, -5], high: [10, 0] });
  });

  it('should throw an error when requiring an unknown module', () => {
    // Arrange
    const injectionCode = `
      const fs = require('fs');
      module.exports = () => fs.readFileSync('test');
    `;

    // Act & Assert
    expect(() => {
      createInjectionModule(injectionCode);
    }).toThrow("Cannot find module 'fs' in worker context");
  });

  it('should resolve package.json in worker context', () => {
    // Arrange
    const injectionCode = `
      const pkg = require('../../package.json');
      module.exports = () => pkg.version;
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as () => string;

    // Assert
    expect(typeof fn).toBe('function');
    expect(typeof fn()).toBe('string');
  });

  it('should resolve packages.json in worker context', () => {
    // Arrange
    const injectionCode = `
      const pkg = require('../../packages.json');
      module.exports = () => pkg.version;
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as () => string;

    // Assert
    expect(typeof fn).toBe('function');
    expect(typeof fn()).toBe('string');
  });

  it('should resolve deeply nested relative package requirements', () => {
    // Arrange
    const injectionCode = `
      const pkg = require('../../../../../packages.json');
      module.exports = () => pkg.version;
    `;

    // Act
    const fn = createInjectionModule(injectionCode) as () => string;

    // Assert
    expect(typeof fn).toBe('function');
    expect(typeof fn()).toBe('string');
  });
});
