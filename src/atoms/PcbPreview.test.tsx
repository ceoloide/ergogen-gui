import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import PcbPreview from './PcbPreview';

/**
 * Stands in for the KiCanvas board viewer: a viewer element in a shadow root
 * of `<kicanvas-embed>`, which holds a viewer whose Edge.Cuts outline has the
 * given size, and dispatches `kicanvas:load` as KiCanvas does. Without an
 * outline, the board has no Edge.Cuts layer, and KiCanvas finds none.
 */
const loadBoard = (embed: HTMLElement, outline?: { w: number; h: number }) => {
  const viewer = {
    layers: { by_name: () => (outline ? { bbox: outline } : undefined) },
    zoom_to_board: vi.fn(),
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
  it('frames the board when KiCanvas loads it', () => {
    // Arrange
    render(
      <PcbPreview pcb="(kicad_pcb)" previewKey="board" aria-label="PCB" />
    );
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 120, h: 80 });

    // Assert
    expect(viewer.zoom_to_board).toHaveBeenCalledTimes(1);
    expect(viewer.draw).toHaveBeenCalledTimes(1);
  });

  it('keeps the page view of a board without an outline', () => {
    // Arrange
    render(
      <PcbPreview pcb="(kicad_pcb)" previewKey="board" aria-label="PCB" />
    );
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 0, h: 0 });

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });

  it('keeps the page view of a board without an Edge.Cuts layer', () => {
    // Arrange
    render(
      <PcbPreview pcb="(kicad_pcb)" previewKey="board" aria-label="PCB" />
    );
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

  it('frames the board of a preview that remounts for a new generation', () => {
    // Arrange
    const { rerender } = render(
      <PcbPreview pcb="(kicad_pcb)" previewKey="first" aria-label="PCB" />
    );
    rerender(
      <PcbPreview pcb="(kicad_pcb)" previewKey="second" aria-label="PCB" />
    );
    const embed = screen.getByLabelText('PCB');

    // Act
    const viewer = loadBoard(embed, { w: 120, h: 80 });

    // Assert
    expect(viewer.zoom_to_board).toHaveBeenCalledTimes(1);
    expect(viewer.draw).toHaveBeenCalledTimes(1);
  });

  it('keeps the page view of an outline larger than a KiCad board', () => {
    // Arrange
    render(
      <PcbPreview pcb="(kicad_pcb)" previewKey="board" aria-label="PCB" />
    );
    const embed = screen.getByLabelText('PCB');

    // Act: KiCanvas bounds the outline of A. dux by an arc about 13.9 km wide.
    const viewer = loadBoard(embed, { w: 13_890_576, h: 13_890_576 });

    // Assert
    expect(viewer.zoom_to_board).not.toHaveBeenCalled();
  });
});
