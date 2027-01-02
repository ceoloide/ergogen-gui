import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import PcbPreview from './PcbPreview';

/** The observers that still observe, each with its callback and its target. */
const observers = new Map<ResizeObserver, [() => void, Element]>();

class ResizeObserverStub implements ResizeObserver {
  readonly #callback: () => void;
  constructor(callback: () => void) {
    this.#callback = callback;
  }
  observe(target: Element) {
    observers.set(this, [this.#callback, target]);
  }
  unobserve() {}
  disconnect() {
    observers.delete(this);
  }
}

/** Reports a new size of an element to each observer that observes it. */
const resize = (element: Element) => {
  for (const [callback, target] of observers.values())
    if (target === element) callback();
};

/**
 * Stands in for the KiCanvas board viewer: a viewer element in a shadow root
 * of `<kicanvas-embed>`, which holds a viewer whose Edge.Cuts outline has the
 * given size, and dispatches `kicanvas:load` as KiCanvas does. Without an
 * outline, the board has no Edge.Cuts layer, and KiCanvas finds none. Each
 * zoom moves the camera to another view, as it does in a canvas of a new size.
 */
const loadBoard = (embed: HTMLElement, outline?: { w: number; h: number }) => {
  const camera = { center: { x: 0, y: 0 }, zoom: 1 };
  const moveCamera = () => {
    camera.center.x += 1;
    camera.zoom += 1;
  };
  const viewer = {
    canvas: document.createElement('canvas'),
    viewport: { camera },
    layers: { by_name: () => (outline ? { bbox: outline } : undefined) },
    zoom_to_board: vi.fn(moveCamera),
    zoom_to_page: vi.fn(moveCamera),
    draw: vi.fn(),
  };
  const viewerElement = Object.assign(document.createElement('kc-viewer'), {
    viewer,
  });
  embed.attachShadow({ mode: 'open' }).append(viewerElement);
  viewerElement.dispatchEvent(
    new CustomEvent('kicanvas:load', { composed: true, bubbles: false })
  );
  return viewer;
};

describe('PcbPreview', () => {
  beforeEach(() => {
    observers.clear();
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('frames the board when KiCanvas loads it', () => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 120, h: 80 });

    // Assert
    expect(viewer.zoom_to_board).toHaveBeenCalledTimes(1);
    expect(viewer.draw).toHaveBeenCalledTimes(1);
  });

  it('keeps the page view of a board without an outline', () => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 0, h: 0 });

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });

  it('keeps the page view of a board without an Edge.Cuts layer', () => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const embed = screen.getByLabelText('PCB');
    const errors: unknown[] = [];
    const recordError = (event: ErrorEvent) => errors.push(event.error);
    window.addEventListener('error', recordError);

    // Act
    const viewer = loadBoard(embed);
    window.removeEventListener('error', recordError);

    // Assert
    expect(errors).toEqual([]);
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });

  it('frames a new board that replaces the board of the preview', () => {
    // Arrange
    const { rerender } = render(
      <PcbPreview pcb="(kicad_pcb (version 1))" aria-label="PCB" />
    );
    rerender(<PcbPreview pcb="(kicad_pcb (version 2))" aria-label="PCB" />);
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 120, h: 80 });

    // Assert
    expect(viewer.zoom_to_board).toHaveBeenCalledTimes(1);
    expect(viewer.draw).toHaveBeenCalledTimes(1);
  });

  it('keeps the page view of an outline larger than a KiCad board', () => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const embed = screen.getByLabelText('PCB');

    // Act: KiCanvas bounds the outline of A. dux by an arc about 13.9 km wide.
    const viewer = loadBoard(embed, { w: 13_890_576, h: 13_890_576 });

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });

  it('frames the page again on each resize of a board without an outline', () => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const viewer = loadBoard(screen.getByLabelText('PCB'));
    viewer.zoom_to_page.mockClear();

    // Act
    resize(viewer.canvas);
    resize(viewer.canvas);

    // Assert
    expect(viewer.zoom_to_page).toHaveBeenCalledTimes(2);
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });

  it.each([
    ['pans sideways', { x: 5, y: 0, zoom: 0 }],
    ['pans up', { x: 0, y: 5, zoom: 0 }],
    ['zooms', { x: 0, y: 0, zoom: 5 }],
  ])('keeps the view on a resize after the user %s', (_, move) => {
    // Arrange
    render(<PcbPreview pcb="(kicad_pcb)" aria-label="PCB" />);
    const viewer = loadBoard(screen.getByLabelText('PCB'), { w: 120, h: 80 });
    viewer.zoom_to_board.mockClear();
    const { camera } = viewer.viewport;
    camera.center.x += move.x;
    camera.center.y += move.y;
    camera.zoom += move.zoom;

    // Act
    resize(viewer.canvas);

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
    expect(viewer.zoom_to_page).not.toHaveBeenCalled();
  });

  it('stops framing a board that a new board replaces', () => {
    // Arrange
    const { rerender } = render(
      <PcbPreview pcb="(kicad_pcb (version 1))" aria-label="PCB" />
    );
    const viewer = loadBoard(screen.getByLabelText('PCB'), { w: 120, h: 80 });
    viewer.zoom_to_board.mockClear();

    // Act
    rerender(<PcbPreview pcb="(kicad_pcb (version 2))" aria-label="PCB" />);
    resize(viewer.canvas);

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });
});
