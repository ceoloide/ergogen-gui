/**
 * The typed entry to the vendored OpenJSCAD bundle, and the only module that
 * may import it. The bundle exports nothing to an ES module. When it loads, it
 * sets `JscadConvert` on the global object. `public/dependencies/SOURCES.json`
 * records where the bundle comes from.
 */

import '../../../public/dependencies/openjscad.js';

type ConvertOptions = {
  source: string;
  format?: string;
  parameters?: Record<string, unknown>;
  options?: Record<string, unknown>;
};

type ConvertResult = {
  data: unknown[];
  mimeType: string;
};

export type ConvertFunction = (options: ConvertOptions) => ConvertResult;

type OpenJscadGlobal = {
  JscadConvert?: { convert?: ConvertFunction };
};

/** Returns OpenJSCAD's convert function. Throws if the bundle set none. */
export function getConvertFunction(): ConvertFunction {
  const { JscadConvert } = globalThis as unknown as OpenJscadGlobal;
  if (typeof JscadConvert?.convert !== 'function') {
    throw new Error('openjscad.js did not expose a convert function.');
  }
  return JscadConvert.convert;
}
