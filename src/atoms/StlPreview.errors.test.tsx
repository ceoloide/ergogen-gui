// The errors of the STL preview on the real React Three Fiber canvas, which
// StlPreview.test.tsx mocks. jsdom has no GPU and no layout, so only those two
// are fake here.
import { render, screen } from '@testing-library/react';
import * as THREE from 'three';
import StlPreview from './StlPreview';
import {
  removeGlobalErrorTracking,
  setupGlobalErrorTracking,
} from '../utils/analytics';

const stl = `solid test
  facet normal 0 0 1
    outer loop
      vertex 0 0 0
      vertex 1 0 0
      vertex 0 1 0
    endloop
  endfacet
endsolid test`;

/** A WebGL context that accepts every call and draws nothing. */
const fakeWebGlContext = () => {
  const answers: Record<string, unknown> = {
    VERSION: 'WebGL 2.0',
    SCISSOR_BOX: [0, 0, 1, 1],
    VIEWPORT: [0, 0, 1, 1],
  };
  const calls: Record<string, (name: string) => unknown> = {
    getParameter: (name) => answers[name] ?? 16,
    getShaderPrecisionFormat: () => ({ precision: 1 }),
    getContextAttributes: () => ({}),
    getExtension: () => null,
    getShaderInfoLog: () => '',
    getProgramInfoLog: () => '',
    getProgramParameter: () => 0,
  };

  return new Proxy(
    {},
    {
      // A constant such as VERSION is its own name. Any other member is a call.
      get: (_target, key: string) =>
        /^[A-Z0-9_]+$/.test(key) ? key : (calls[key] ?? (() => ({}))),
    }
  ) as WebGL2RenderingContext;
};

describe('StlPreview errors', () => {
  const originalGtag = window.gtag;
  const gtag = vi.fn<(...args: unknown[]) => void>();

  /** The description of each `exception` event that analytics got. */
  const recordedExceptions = () =>
    gtag.mock.calls
      .filter(([, name]) => name === 'exception')
      .map(([, , params]) => (params as { description: string }).description);

  beforeEach(() => {
    vi.stubEnv('VITE_GTAG_ID', 'G-TEST12345');
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(private readonly callback: () => void) {}
        observe() {
          this.callback();
        }
        unobserve() {}
        disconnect() {}
      }
    );
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 300, 200)
    );
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    gtag.mockClear();
    window.gtag = gtag;
    setupGlobalErrorTracking();
  });

  afterEach(() => {
    removeGlobalErrorTracking();
    window.gtag = originalGtag;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('records one exception for an error inside the canvas', async () => {
    // Arrange: the effect that fits the camera to the model throws
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      fakeWebGlContext
    );
    vi.spyOn(THREE.Box3.prototype, 'getSize').mockImplementation(() => {
      throw new Error('broken scene');
    });

    // Act
    render(<StlPreview stl={stl} />);

    // Assert
    expect(
      await screen.findByText('Error loading 3D preview: broken scene')
    ).toBeInTheDocument();
    expect(recordedExceptions()).toEqual([
      '[canvas_renderer] STL_PREVIEW_FAILED',
    ]);
  });

  it('shows the fallback and records one exception without WebGL', async () => {
    // Arrange
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    // Act
    render(<StlPreview stl={stl} />);

    // Assert
    expect(
      await screen.findByText(/^Error loading 3D preview: .*WebGL/)
    ).toBeInTheDocument();
    expect(recordedExceptions()).toEqual([
      '[canvas_renderer] STL_PREVIEW_FAILED',
    ]);
  });
});
