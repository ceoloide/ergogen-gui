import { StrictMode, type ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import * as THREE from 'three';
import { userEvent } from 'vitest/browser';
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
 * Reads the pixels that the canvas shows. Its background is transparent, so
 * only the model has any without ?debug. A canvas keeps a frame only until the
 * browser shows it, so this copies the frame right after the preview drew it.
 */
const readFrame = () =>
  new Promise<ImageData>((resolve) => {
    requestAnimationFrame(() => {
      const canvas = document.querySelector('canvas')!;
      const size = [canvas.clientWidth, canvas.clientHeight] as const;
      const copy = new OffscreenCanvas(...size).getContext('2d')!;
      copy.drawImage(canvas, 0, 0, ...size);
      resolve(copy.getImageData(0, 0, ...size));
    });
  });

const countDrawnPixels = async () => {
  const { data } = await readFrame();
  return data.filter((alpha, i) => i % 4 === 3 && alpha > 0).length;
};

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

  describe('when the canvas changes size', () => {
    const narrow = 100;

    /** Changes the width of the preview, and waits for the canvas to follow. */
    const resizeTo = async (newWidth: number) => {
      const canvas = document.querySelector('canvas')!;
      canvas.closest<HTMLElement>('[data-resizable]')!.style.width =
        `${newWidth}px`;
      await expect.poll(() => canvas.width).toBe(newWidth);
    };

    /**
     * Measures the box around the model in pixels from the center of the
     * canvas. A canvas that only gets wider shows a camera that stays in place
     * with the same box.
     */
    const modelBox = async () => {
      const { data, width: columns, height: rows } = await readFrame();
      const xs: number[] = [];
      const ys: number[] = [];
      for (let i = 0; i < columns * rows; i++) {
        if (!data[i * 4 + 3]) continue;
        xs.push((i % columns) - columns / 2);
        ys.push(Math.floor(i / columns) - rows / 2);
      }
      return {
        left: Math.min(...xs),
        right: Math.max(...xs),
        top: Math.min(...ys),
        bottom: Math.max(...ys),
      };
    };

    /** Renders a model in a narrow preview, and waits until it is framed. */
    const renderNarrowPreview = async () => {
      const view = render(<StlPreview stl={asciiStl()} />, {
        wrapper: ({ children }) => (
          <div data-resizable style={{ width: narrow, height }}>
            {children}
          </div>
        ),
      });
      await expect.poll(countDrawnPixels).toBeGreaterThan(modelPixels);
      return { ...view, framed: await modelBox() };
    };

    /** Drags over the canvas with a mouse button. */
    const drag = async (button: 'MouseLeft' | 'MouseRight') => {
      const target = document.querySelector('canvas')!;
      await userEvent.pointer([
        { target, coords: { x: 50, y: 100 }, keys: `[${button}>]` },
        { target, coords: { x: 60, y: 120 }, keys: `[/${button}]` },
      ]);
    };

    const moves: [string, () => Promise<void>][] = [
      ['orbits', () => drag('MouseLeft')],
      ['pans', () => drag('MouseRight')],
      [
        'zooms',
        () =>
          userEvent.wheel(document.querySelector('canvas')!, {
            delta: { y: 100 },
          }),
      ],
    ];

    it('frames the model again until the user moves the camera', async () => {
      // Arrange
      const { framed } = await renderNarrowPreview();

      // Act and assert: the model grows with the canvas, and shrinks with it
      await resizeTo(width);
      await expect
        .poll(async () => (await modelBox()).right)
        .toBeGreaterThan(framed.right * 1.5);
      await resizeTo(narrow);
      await expect.poll(modelBox).toEqual(framed);
    });

    it.each(moves)('keeps the view after the user %s', async (_, move) => {
      // Arrange
      const { framed } = await renderNarrowPreview();
      await move();
      await expect.poll(modelBox).not.toEqual(framed);
      const chosen = await modelBox();

      // Act and assert
      for (const newWidth of [width, 200]) {
        await resizeTo(newWidth);
        expect(await modelBox()).toEqual(chosen);
      }
    });

    it.each(moves)(
      'frames a new model after the user %s, and again on a resize',
      async (_, move) => {
        // Arrange
        const { framed, rerender } = await renderNarrowPreview();
        await move();
        await expect.poll(modelBox).not.toEqual(framed);

        // Act and assert: framed, a model of twice the size looks the same
        rerender(<StlPreview stl={asciiStl(4)} />);
        await expect.poll(modelBox).toEqual(framed);
        await resizeTo(width);
        await expect
          .poll(async () => (await modelBox()).right)
          .toBeGreaterThan(framed.right * 1.5);
      }
    );
  });
});
