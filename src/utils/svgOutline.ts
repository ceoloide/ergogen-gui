/**
 * A custom outline is stored as the text of its file: JavaScript, or the
 * markup of an SVG file, which the generation worker converts with the svg
 * module of the engine (`loadOutline` in src/features/generation/injectionEvaluator.ts).
 * The text itself is the mark, so a reload, a share link, and an archive keep
 * it: SVG markup starts with `<`, after white space or a byte order mark, and
 * JavaScript does not, apart from the HTML-like comment `<!--`.
 */
export const isSvgOutline = (content: string): boolean => /^\s*</.test(content);

/**
 * The code that **Add new custom outline** starts with: JavaScript that gives
 * SVG path data to the svg module of the engine.
 */
export const newOutlineCode =
  'const svg = require(\'../svg\');\n\nmodule.exports = svg.outline([\n    ""  // Add your SVG path(s) here\n]);';

/** The extension of the file that holds an injection. */
export const injectionFileExtension = (
  type: string,
  content: string
): '.svg' | '.js' =>
  type === 'outline' && isSvgOutline(content) ? '.svg' : '.js';
