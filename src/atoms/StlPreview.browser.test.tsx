import { StrictMode, type ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import * as THREE from 'three';
import StlPreview from './StlPreview';

/** The size of the element that holds the preview, in pixels. */
const width = 300;
const height = 200;

/** A triangle that faces the camera, in the ASCII format. */
const asciiStl = (size = 2) => `solid test
  facet normal 0 0 1
    outer loop
      vertex 0 0 0
      vertex ${size} 0 0
      vertex 0 ${size} 0
    endloop
  endfacet
endsolid test`;

/** The same triangle in the binary format. Every byte is below 128. */
const binaryStl = () => {
  const buffer = new ArrayBuffer(84 + 50);
  new Uint8Array(buffer).fill(0x41, 0, 80);
  const view = new DataView(buffer);
  view.setUint32(80, 1, true); // 1 triangle
  const normalAndVertices = [0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0];
  normalAndVertices.forEach((value, index) =>
    view.setFloat32(84 + index * 4, value, true)
  );
  return buffer;
};

const renderPreview = (preview: ReactElement) =>
  render(preview, {
    wrapper: ({ children }) => <div style={{ width, height }}>{children}</div>,
  });

/**
 * Counts the pixels that the canvas shows. Its background is transparent, so
 * only the model has any without ?debug. A canvas keeps a frame only until the
 * browser shows it, so this copies the frame right after the preview drew it.
 */
const countDrawnPixels = () =>
  new Promise<number>((resolve) => {
    requestAnimationFrame(() => {
      const copy = new OffscreenCanvas(width, height).getContext('2d')!;
      copy.drawImage(document.querySelector('canvas')!, 0, 0, width, height);
      const { data } = copy.getImageData(0, 0, width, height);
      resolve(data.filter((alpha, i) => i % 4 === 3 && alpha > 0).length);
    });
  });
/** More pixels than an edge or a point of the model has. */
const modelPixels = 1000;

describe('StlPreview', () => {
  const originalUrl = window.location.href;

  afterEach(() => {
    window.history.replaceState(null, '', originalUrl);
  });

  it('renders the STL preview container', async () => {
    // Act
    renderPreview(<StlPreview stl={asciiStl()} aria-label="Preview" />);

    // Assert
    const { width: shownWidth, height: shownHeight } = screen
      .getByLabelText('Preview')
      .getBoundingClientRect();
    expect([shownWidth, shownHeight]).toEqual([width, height]);
    await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);
  });

  it('prints the diagnostic of an STL file that it cannot parse', async () => {
    // Arrange: a binary STL has at least 84 bytes
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    onTestFinished(() => consoleError.mockRestore());

    // Act
    renderPreview(<StlPreview stl={new ArrayBuffer(10)} />);

    // Assert
    await expect
      .poll(() => consoleError.mock.calls.map(([text]) => String(text)))
      .toContainEqual(
        expect.stringMatching(/^STL_PREVIEW_FAILED: .*\nError: Binary STL/)
      );
  });

  it('shows the camera orientation with ?debug', async () => {
    // Arrange
    window.history.replaceState(null, '', '?debug');

    // Act
    renderPreview(<StlPreview stl={asciiStl()} />);

    // Assert
    expect(
      await screen.findByText(/^Pitch: \S+, Yaw: \S+, Roll: \S+$/)
    ).toBeVisible();
  });

  it('mounts no empty debug overlay before the camera has controls', async () => {
    // Arrange: an overlay that mounts with the scene stays empty in Strict Mode
    window.history.replaceState(null, '', '?debug');

    // Act
    renderPreview(
      <StrictMode>
        <StlPreview stl={asciiStl()} />
      </StrictMode>
    );

    // Assert
    expect(
      await screen.findByText(/^Pitch: \S+, Yaw: \S+, Roll: \S+$/)
    ).toBeVisible();
  });

  it('renders with correct aria-label', () => {
    // Act
    renderPreview(
      <StlPreview stl={asciiStl()} aria-label="Test STL preview" />
    );

    // Assert
    expect(screen.getByLabelText('Test STL preview')).toBeVisible();
  });

  it('renders the Canvas component', async () => {
    // Act
    const { container } = renderPreview(<StlPreview stl={asciiStl()} />);

    // Assert
    const canvas = container.querySelector('canvas')!;
    expect(canvas).toBeVisible();
    await expect
      .poll(() => [canvas.width, canvas.height])
      .toEqual([width, height]);
  });

  it.each([
    ['', () => new TextDecoder().decode(binaryStl())],
    [' using ArrayBuffer directly', binaryStl],
    [' using Uint8Array directly', () => new Uint8Array(binaryStl())],
  ])('renders a binary STL preview%s', async (_, stl) => {
    // Act
    renderPreview(<StlPreview stl={stl()} />);

    // Assert
    await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);
  });

  it('disposes previous BufferGeometry on stl change and unmount, and clears stale mesh on empty stl', async () => {
    const disposed = vi.spyOn(THREE.BufferGeometry.prototype, 'dispose');
    onTestFinished(() => disposed.mockRestore());

    // Act and assert: a model stays while it is shown
    const { rerender, unmount } = renderPreview(
      <StlPreview stl={asciiStl()} />
    );
    await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);
    expect(disposed).not.toHaveBeenCalled();

    // Updating stl disposes previous geometry
    rerender(<StlPreview stl={asciiStl(4)} />);
    await expect.poll(() => disposed).toHaveBeenCalledTimes(1);
    await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);

    // Empty stl clears the rendered mesh instead of keeping stale geometry
    rerender(<StlPreview stl="" />);
    await expect.poll(countDrawnPixels).toBe(0);
    expect(disposed).toHaveBeenCalledTimes(2);

    // Restore valid geometry and verify unmount disposes it
    rerender(<StlPreview stl={asciiStl()} />);
    await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);
    unmount();
    await expect.poll(() => disposed).toHaveBeenCalledTimes(3);
  });
});
