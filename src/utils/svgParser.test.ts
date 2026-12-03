import { createInjectionModule } from './injectionEvaluator';
import { parseSvgToMakerJsOutline } from './svgParser';

type Extents = { low: number[]; high: number[] };
type Outline = (
  config: object,
  name: string,
  points: object,
  outlines: object,
  units: object
) => [(point: object) => [object, Extents], object];

/** Evaluates the generated outline and draws it on one unmirrored key. */
const drawOutline = (svgContent: string): Extents => {
  const outline = createInjectionModule(
    parseSvgToMakerJsOutline(svgContent)
  ) as Outline;
  const [shapeAt] = outline({}, 'outlines.custom', {}, {}, {});
  const [, extents] = shapeAt({ meta: { mirrored: false } });
  return extents;
};

describe('svgParser', () => {
  it('should draw the path of an SVG with a single path element', () => {
    // Arrange
    const svgContent = `
      <svg viewBox="0 0 100 100">
        <path d="M 10 10 L 90 10 L 90 90 Z" />
      </svg>
    `;

    // Act
    const extents = drawOutline(svgContent);

    // Assert: SVG y points down, outline y points up.
    expect(extents).toEqual({ low: [10, -90], high: [90, -10] });
  });

  it('should draw every path of an SVG with multiple path elements', () => {
    // Arrange
    const svgContent = `
      <svg viewBox="0 0 100 100">
        <path d="M 0 0 L 10 0 L 10 10 Z" />
        <path d="M 20 0 L 30 0 L 30 10 Z" />
      </svg>
    `;

    // Act
    const extents = drawOutline(svgContent);

    // Assert
    expect(extents).toEqual({ low: [0, -10], high: [30, 0] });
  });

  it('should pass quotes in path data to the engine as path data', () => {
    // Arrange
    const svgContent = `
      <svg viewBox="0 0 100 100">
        <path d="M 50 50 &quot;test&quot;" />
      </svg>
    `;

    // Act & Assert: the generated code runs, and the engine reads the quote.
    expect(() => drawOutline(svgContent)).toThrow('unexpected """ at offset 8');
  });

  it('should give an outline without paths if no paths are present', () => {
    // Arrange
    const svgContent = `
      <svg viewBox="0 0 100 100">
        <rect x="10" y="10" width="80" height="80" />
      </svg>
    `;

    // Act & Assert
    expect(() => drawOutline(svgContent)).toThrow(
      'SVG outline "outlines.custom" must have at least one path!'
    );
  });

  it('should ignore empty paths or paths without d attribute', () => {
    // Arrange
    const svgContent = `
      <svg viewBox="0 0 100 100">
        <path />
        <path d="" />
        <path d="M 10 10 L 20 10 L 20 20 Z" />
      </svg>
    `;

    // Act
    const extents = drawOutline(svgContent);

    // Assert
    expect(extents).toEqual({ low: [10, -20], high: [20, -10] });
  });
});
