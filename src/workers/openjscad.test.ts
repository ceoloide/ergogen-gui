// @vitest-environment node
import { readFileSync } from 'node:fs';
import { runInThisContext } from 'node:vm';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getConvertFunction } from './openjscad';

const bundle = readFileSync('public/dependencies/openjscad.js', 'utf8');

describe('getConvertFunction', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('converts a JSCAD script to binary STL with the vendored bundle', () => {
    // Vitest gives each module a CommonJS `module`, to which the bundle would
    // export. Run as a script, it sets the global, as it does in the worker.
    vi.stubGlobal('JscadConvert', undefined);
    runInThisContext(bundle);

    const { data, mimeType } = getConvertFunction()({
      source: 'function main() { return cube({ size: 10 }); }',
      format: 'stlb',
    });

    // An 80-byte header, the triangle count, and 50 bytes for each triangle.
    const [header, count, triangles] = data as ArrayBuffer[];
    expect(mimeType).toBe('application/sla');
    expect(header?.byteLength).toBe(80);
    expect(new Uint8Array(count ?? [])).toEqual(new Uint8Array([12, 0, 0, 0]));
    expect(triangles?.byteLength).toBe(12 * 50);
  });

  it.each([
    ['no global', undefined],
    ['a global without a convert function', { evaluateJscad: () => [] }],
  ])('throws when the bundle set %s', (_case, value) => {
    vi.stubGlobal('JscadConvert', value);

    expect(() => getConvertFunction()).toThrow(
      'openjscad.js did not expose a convert function.'
    );
  });
});
