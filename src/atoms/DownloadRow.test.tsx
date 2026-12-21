import { render, screen, fireEvent } from '@testing-library/react';
import DownloadRow from './DownloadRow';

vi.mock('../utils/analytics', () => ({
  trackEvent: vi.fn(),
}));

describe('DownloadRow', () => {
  it('removes the temporary anchor element and revokes the Blob URL after downloading', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:http://localhost/download-1');
    const revokeObjectURL = vi
      .spyOn(URL, 'revokeObjectURL')
      .mockImplementation(() => {});
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});

    try {
      render(
        <DownloadRow
          fileName="demo"
          extension="svg"
          content="<svg />"
          setPreview={vi.fn()}
          previewKey=""
          data-testid="row"
        />
      );

      fireEvent.click(screen.getByTestId('row-svg-download'));

      expect(clickSpy).toHaveBeenCalledTimes(1);
      expect(revokeObjectURL).toHaveBeenCalledWith(
        'blob:http://localhost/download-1'
      );
      expect(document.body.querySelector('a[download="demo.svg"]')).toBeNull();
    } finally {
      createObjectURL.mockRestore();
      revokeObjectURL.mockRestore();
      clickSpy.mockRestore();
    }
  });

  it('cleans up anchor and Blob URL even if anchor click throws', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:http://localhost/download-err');
    const revokeObjectURL = vi
      .spyOn(URL, 'revokeObjectURL')
      .mockImplementation(() => {});
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {
        throw new Error('blocked download');
      });

    const onError = (e: ErrorEvent) => {
      if (e.message.includes('blocked download')) {
        e.preventDefault();
      }
    };
    window.addEventListener('error', onError);

    try {
      render(
        <DownloadRow
          fileName="broken"
          extension="stl"
          content="solid empty"
          setPreview={vi.fn()}
          previewKey=""
          data-testid="row"
        />
      );

      try {
        fireEvent.click(screen.getByTestId('row-stl-download'));
      } catch {
        // Expected click failure; cleanup must still run
      }
      expect(revokeObjectURL).toHaveBeenCalledWith(
        'blob:http://localhost/download-err'
      );
      expect(
        document.body.querySelector('a[download="broken.stl"]')
      ).toBeNull();
    } finally {
      window.removeEventListener('error', onError);
      createObjectURL.mockRestore();
      revokeObjectURL.mockRestore();
      clickSpy.mockRestore();
    }
  });

  describe('routing controls', () => {
    const PCB_PREVIEW = {
      key: 'pcbs.board',
      extension: 'kicad_pcb',
      content: '(kicad_pcb)',
    };

    it('shows no routing control on a plain row', () => {
      // Act
      render(
        <DownloadRow
          fileName="board"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          preview={PCB_PREVIEW}
          setPreview={vi.fn()}
          previewKey=""
        />
      );

      // Assert
      expect(screen.queryAllByRole('button')).toEqual([]);
      expect(screen.getByLabelText('Download board.kicad_pcb')).toBeVisible();
    });

    it('routes the board from its Autoroute button', () => {
      // Arrange
      const onAutoroute = vi.fn();
      render(
        <DownloadRow
          fileName="board"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          preview={PCB_PREVIEW}
          setPreview={vi.fn()}
          previewKey=""
          onAutoroute={onAutoroute}
        />
      );

      // Act
      fireEvent.click(
        screen.getByRole('button', { name: 'Autoroute board.kicad_pcb' })
      );

      // Assert
      expect(onAutoroute).toHaveBeenCalledTimes(1);
    });

    it('disables the Autoroute button of a board older than KiCad 8 and says why', () => {
      // Act
      render(
        <DownloadRow
          fileName="board"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          setPreview={vi.fn()}
          previewKey=""
          onAutoroute={vi.fn()}
          autorouteDisabled="unsupported"
        />
      );

      // Assert
      const button = screen.getByRole('button', {
        name: 'Autoroute board.kicad_pcb',
      });
      expect(button).toBeDisabled();
      expect(button).toHaveAccessibleDescription(
        'Requires the kicad8 template'
      );
    });

    it('disables the Autoroute button and shows it busy while the board routes', () => {
      // Act
      render(
        <DownloadRow
          fileName="board"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          preview={PCB_PREVIEW}
          setPreview={vi.fn()}
          previewKey=""
          onAutoroute={vi.fn()}
          autorouteDisabled="busy"
        />
      );

      // Assert
      const button = screen.getByRole('button', {
        name: 'Autoroute board.kicad_pcb',
      });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute('aria-busy', 'true');
    });

    it('shows a pending board with its progress, a spinner and Cancel, but no download', () => {
      // Arrange
      const onCancel = vi.fn();
      const setPreview = vi.fn();
      render(
        <DownloadRow
          fileName="board_routed"
          extension="kicad_pcb"
          content=""
          setPreview={setPreview}
          previewKey=""
          pending
          progressLabel="1/2 nets"
          onCancel={onCancel}
        />
      );

      // Act
      fireEvent.click(
        screen.getByRole('button', {
          name: 'Cancel autorouting board_routed.kicad_pcb',
        })
      );
      fireEvent.click(screen.getByText('board_routed.kicad_pcb'));

      // Assert
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(screen.getByText('1/2 nets')).toBeVisible();
      expect(
        screen.getByLabelText('Routing board_routed.kicad_pcb')
      ).toBeVisible();
      expect(
        screen.queryByLabelText('Download board_routed.kicad_pcb')
      ).not.toBeInTheDocument();
      expect(setPreview).not.toHaveBeenCalled();
    });

    it('marks a stale board, explains it, and routes it again from Refresh', () => {
      // Arrange
      const onRefresh = vi.fn();
      const setPreview = vi.fn();
      render(
        <DownloadRow
          fileName="board_routed"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          preview={PCB_PREVIEW}
          setPreview={setPreview}
          previewKey=""
          freshness="stale"
          onRefresh={onRefresh}
        />
      );

      // Act
      fireEvent.click(
        screen.getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
      );
      fireEvent.click(screen.getByText('board_routed.kicad_pcb'));

      // Assert
      expect(onRefresh).toHaveBeenCalledTimes(1);
      expect(setPreview).toHaveBeenCalledWith(PCB_PREVIEW);
      expect(
        screen.getByRole('button', {
          name: 'Why board_routed.kicad_pcb is out of date',
        })
      ).toHaveAccessibleDescription(
        'This file was generated from a previous version of the output or autorouting settings. Refresh it to route the current board.'
      );
      expect(screen.getByText('board_routed.kicad_pcb')).toHaveStyle({
        opacity: '1',
      });
      expect(
        screen.getByLabelText('Download board_routed.kicad_pcb')
      ).toBeVisible();
    });

    it('marks an orphaned board, explains it, and deletes it from Delete', () => {
      // Arrange
      const onDelete = vi.fn();
      render(
        <DownloadRow
          fileName="board_routed"
          extension="kicad_pcb"
          content="(kicad_pcb)"
          preview={PCB_PREVIEW}
          setPreview={vi.fn()}
          previewKey=""
          freshness="orphaned"
          onDelete={onDelete}
        />
      );

      // Act
      fireEvent.click(
        screen.getByRole('button', { name: 'Delete board_routed.kicad_pcb' })
      );

      // Assert
      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(
        screen.queryByRole('button', { name: /^Refresh/ })
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', {
          name: 'Why board_routed.kicad_pcb is out of date',
        })
      ).toHaveAccessibleDescription(
        /its source board is no longer in the output/
      );
    });
  });
});
