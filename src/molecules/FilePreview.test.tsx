import { render, screen } from '@testing-library/react';
import FilePreview from './FilePreview';

const pcbPreview = () => screen.findByLabelText(/^PCB preview for tiny20/);

describe('FilePreview', () => {
  it('keeps the PCB preview, with its view, when a new generation gives the same board', async () => {
    // Arrange
    const { rerender } = render(
      <FilePreview
        previewExtension="kicad_pcb"
        previewKey="tiny20-1"
        previewContent="(kicad_pcb (version 1))"
      />
    );
    const first = await pcbPreview();

    // Act
    rerender(
      <FilePreview
        previewExtension="kicad_pcb"
        previewKey="tiny20-2"
        previewContent="(kicad_pcb (version 1))"
      />
    );

    // Assert
    expect(await pcbPreview()).toBe(first);
  });

  it('replaces the PCB preview when a new generation changes the board', async () => {
    // Arrange
    const { rerender } = render(
      <FilePreview
        previewExtension="kicad_pcb"
        previewKey="tiny20-1"
        previewContent="(kicad_pcb (version 1))"
      />
    );
    const first = await pcbPreview();

    // Act
    rerender(
      <FilePreview
        previewExtension="kicad_pcb"
        previewKey="tiny20-2"
        previewContent="(kicad_pcb (version 2))"
      />
    );

    // Assert
    const second = await pcbPreview();
    expect(second).not.toBe(first);
    expect(first.isConnected).toBe(false);
    expect(second).toHaveTextContent('(kicad_pcb (version 2))');
  });

  it.each(['dsn', 'ses'])(
    'shows a %s file of the autorouter as text',
    (extension) => {
      // Act
      render(
        <FilePreview
          previewExtension={extension}
          previewKey={`pcbDsns.board-1`}
          previewContent="(pcb board.dsn)"
        />
      );

      // Assert
      expect(
        screen.getByLabelText('Text preview for pcbDsns.board-1')
      ).toBeInTheDocument();
      expect(
        screen.queryByText('No preview available')
      ).not.toBeInTheDocument();
    }
  );
});
