import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import PcbPreview from './PcbPreview';

/**
 * Stands in for the KiCanvas board viewer: a viewer element in a shadow root
 * of `<kicanvas-embed>`, which holds a viewer whose Edge.Cuts outline has the
 * given size, and dispatches `kicanvas:load` as KiCanvas does.
 */
const loadBoard = (embed: HTMLElement, outline: { w: number; h: number }) => {
  const viewer = {
    layers: { by_name: () => ({ bbox: outline }) },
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
