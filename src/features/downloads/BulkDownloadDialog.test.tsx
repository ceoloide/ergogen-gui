import * as routedStorage from '../autorouting/routedStorage';
import type { Mock } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import BulkDownloadDialog from './BulkDownloadDialog';
import { exportConfigsProgressively } from './bulkExport';
import { trackError, trackEvent } from '../../shared/analytics/analytics';
import { DiagnosticError } from '../../shared/diagnostics/diagnostic';
import type { RoutedEntry } from '../autorouting/autorouting';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';

vi.mock('./bulkExport', () => ({
  exportConfigsProgressively: vi.fn(),
}));

vi.mock('../../shared/analytics/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
}));

describe('BulkDownloadDialog', () => {
  const mockOnClose = vi.fn();
  const mockConfigs = [
    { id: '1', name: 'Keyboard Alpha', config: 'points: {}' },
    { id: '2', name: 'Ergonomic Board', config: 'points: { ergonomic: true }' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when isOpen is false', () => {
    const { container } = render(
      <BulkDownloadDialog
        isOpen={false}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders dialog elements when isOpen is true', () => {
    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByText('Download Configurations')).toBeInTheDocument();
    expect(screen.getByLabelText('Keyboard Alpha')).toBeInTheDocument();
    expect(screen.getByLabelText('Ergonomic Board')).toBeInTheDocument();
    expect(screen.getByText('Only download configs')).toBeInTheDocument();
  });

  it('toggles select all and deselect all configurations', () => {
    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    const check1 = screen.getByLabelText('Keyboard Alpha') as HTMLInputElement;
    const check2 = screen.getByLabelText('Ergonomic Board') as HTMLInputElement;

    // Both should be default checked
    expect(check1.checked).toBe(true);
    expect(check2.checked).toBe(true);

    // Click Deselect All
    fireEvent.click(screen.getByText('Deselect All'));
    expect(check1.checked).toBe(false);
    expect(check2.checked).toBe(false);

    // Click Select All
    fireEvent.click(screen.getByText('Select All'));
    expect(check1.checked).toBe(true);
    expect(check2.checked).toBe(true);
  });

  it('shows warning when "Only download configs" switch is turned off', () => {
    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    // Warning should not be visible by default
    expect(
      screen.queryByText(/Warning: Exporting generated outputs/)
    ).not.toBeInTheDocument();

    // Toggle switch
    const toggleInput = screen.getByLabelText('', {
      selector: 'input[type="checkbox"]#only-configs-switch',
    });
    fireEvent.click(toggleInput);

    // Warning should now be visible
    expect(
      screen.getByText(/Warning: Exporting generated outputs/)
    ).toBeInTheDocument();
  });

  it('triggers progressive export process on click proceed', async () => {
    (exportConfigsProgressively as Mock).mockResolvedValue(undefined);

    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    const downloadBtn = screen.getByRole('button', { name: /Download \(2\)/i });

    await act(async () => {
      fireEvent.click(downloadBtn);
    });

    expect(exportConfigsProgressively).toHaveBeenCalledWith(
      mockConfigs,
      [],
      false,
      false,
      true, // onlyConfigs
      expect.any(Function),
      expect.any(Function),
      expect.objectContaining({ autorouteUnrouted: false })
    );
  });

  it('shows progress bar and ratio during generation', async () => {
    let progressCallback: any = null;
    (exportConfigsProgressively as Mock).mockImplementation(
      (configs, injections, debug, stlPreview, onlyConfigs, onProgress) => {
        progressCallback = onProgress;
        return new Promise(() => {}); // never resolves to keep it in generating state
      }
    );

    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    const downloadBtn = screen.getByRole('button', { name: /Download \(2\)/i });
    fireEvent.click(downloadBtn);

    expect(screen.getByText('Preparing...')).toBeInTheDocument();

    // Trigger progress update
    act(() => {
      progressCallback(1, 2, 'Keyboard Alpha');
    });

    expect(screen.getByText('Generating Keyboard Alpha')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    // Trigger concurrent progress update
    act(() => {
      progressCallback(1, 2, 'Keyboard Alpha, Keyboard Beta');
    });

    expect(screen.getByText('Keyboard Alpha')).toBeInTheDocument();
    expect(screen.getByText('Keyboard Beta')).toBeInTheDocument();
  });

  it('tracks bulk_download_completed when progressive export succeeds', async () => {
    (exportConfigsProgressively as Mock).mockResolvedValueOnce(undefined);

    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    const downloadBtn = screen.getByRole('button', { name: /Download \(2\)/i });
    await act(async () => {
      fireEvent.click(downloadBtn);
    });

    expect(trackEvent).toHaveBeenCalledWith('bulk_download_started', {
      selected_configs_count: 2,
      only_configs: true,
    });
    expect(trackEvent).toHaveBeenCalledWith('bulk_download_completed', {
      selected_configs_count: 2,
      only_configs: true,
    });
  });

  it.each([
    [
      'an error without a code',
      new Error("Can't read the data of 'Keyboard Alpha.yaml'."),
      {},
    ],
    [
      'the code of a DiagnosticError',
      new DiagnosticError('UNCLASSIFIED'),
      { error_code: 'UNCLASSIFIED' },
    ],
  ])(
    'tracks bulk_download_failed with a fixed reason and %s when progressive export rejects',
    async (_, error, code) => {
      // Arrange
      (exportConfigsProgressively as Mock).mockRejectedValueOnce(error);

      render(
        <BulkDownloadDialog
          isOpen={true}
          configs={mockConfigs}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
        />
      );

      // Act
      const downloadBtn = screen.getByRole('button', {
        name: /Download \(2\)/i,
      });
      await act(async () => {
        fireEvent.click(downloadBtn);
      });

      // Assert
      expect(trackEvent).toHaveBeenCalledWith('bulk_download_failed', {
        selected_configs_count: 2,
        only_configs: true,
        failure_reason: 'export_threw',
        ...code,
      });
      expect(trackError).toHaveBeenCalledWith(
        error,
        false,
        'bulk_download',
        'BULK_DOWNLOAD_FAILED'
      );
    }
  );

  it('tracks bulk_download_failed instead of false completion when every config compilation fails', async () => {
    // Arrange
    (exportConfigsProgressively as Mock).mockResolvedValueOnce({
      succeededCount: 0,
      failedCount: 2,
    });

    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    // Act
    const downloadBtn = screen.getByRole('button', { name: /Download \(2\)/i });
    await act(async () => {
      fireEvent.click(downloadBtn);
    });

    // Assert
    expect(trackEvent).not.toHaveBeenCalledWith(
      'bulk_download_completed',
      expect.anything()
    );
    expect(trackEvent).toHaveBeenCalledWith('bulk_download_failed', {
      selected_configs_count: 2,
      failed_configs_count: 2,
      only_configs: true,
      failure_reason: 'all_configs_failed',
    });
  });

  it('tracks bulk_download_partial, not a completed key event, when some configs fail', async () => {
    // Arrange
    (exportConfigsProgressively as Mock).mockResolvedValueOnce({
      succeededCount: 1,
      failedCount: 1,
    });

    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    // Act
    const downloadBtn = screen.getByRole('button', { name: /Download \(2\)/i });
    await act(async () => {
      fireEvent.click(downloadBtn);
    });

    // Assert
    expect(trackEvent).not.toHaveBeenCalledWith(
      'bulk_download_completed',
      expect.anything()
    );
    expect(trackEvent).toHaveBeenCalledWith('bulk_download_partial', {
      selected_configs_count: 2,
      failed_configs_count: 1,
      only_configs: true,
    });
  });

  it('tracks bulk_download_cancelled with progress when a running export is cancelled', async () => {
    // Arrange: an export that reports progress and never finishes on its own
    let progressCallback: any = null;
    (exportConfigsProgressively as Mock).mockImplementation(
      (_configs, _injections, _debug, _stl, _only, onProgress) => {
        progressCallback = onProgress;
        return new Promise(() => {});
      }
    );
    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: /Download \(2\)/i }));
    act(() => {
      progressCallback(1, 2, 'Keyboard Beta');
    });

    // Act
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

    // Assert
    expect(trackEvent).toHaveBeenCalledWith('bulk_download_cancelled', {
      selected_configs_count: 2,
      completed_configs_count: 1,
      only_configs: true,
    });
  });

  it('does not track bulk_download_cancelled when closing before an export starts', () => {
    (trackEvent as Mock).mockClear();
    render(
      <BulkDownloadDialog
        isOpen={true}
        configs={mockConfigs}
        injections={[]}
        debug={false}
        stlPreview={false}
        onClose={mockOnClose}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

    expect(trackEvent).not.toHaveBeenCalledWith(
      'bulk_download_cancelled',
      expect.anything()
    );
  });

  describe('with Autorouting on', () => {
    const routedPcbs = {
      board_routed: {
        sourceName: 'board',
        routedName: 'board_routed',
        pcb: '(kicad_pcb (segment))',
        dsn: '(pcb board)',
        ses: '(session board)',
        sourcePcb: '(kicad_pcb)',
        settingsKey: '{}',
        status: 'complete',
        unrouted: 0,
        stoppedBy: 'converged',
        durationMs: 1000,
      },
    } satisfies Record<string, RoutedEntry>;

    const renderDialog = (autorouting: boolean, { isPreview = false } = {}) =>
      render(
        <BulkDownloadDialog
          isOpen={true}
          configs={mockConfigs}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
          autorouting={autorouting}
          isPreview={isPreview}
          activeConfigId="2"
          routedPcbs={routedPcbs}
          autoroutingSettings={DEFAULT_AUTOROUTING_SETTINGS}
        />
      );

    const turnOffOnlyConfigs = () =>
      fireEvent.click(
        screen.getByLabelText('', {
          selector: 'input[type="checkbox"]#only-configs-switch',
        })
      );

    it('shows an Autoroute PCBs switch, off, only while outputs are downloaded', () => {
      // Arrange
      renderDialog(true);
      expect(
        screen.queryByRole('switch', { name: 'Autoroute PCBs' })
      ).not.toBeInTheDocument();

      // Act
      turnOffOnlyConfigs();

      // Assert
      expect(
        screen.getByRole('switch', { name: 'Autoroute PCBs' })
      ).not.toBeChecked();
    });

    it('shows no Autoroute PCBs switch while Autorouting is off', () => {
      // Arrange
      renderDialog(false);

      // Act
      turnOffOnlyConfigs();

      // Assert
      expect(
        screen.queryByRole('switch', { name: 'Autoroute PCBs' })
      ).not.toBeInTheDocument();
    });

    const loadStored = () =>
      vi.spyOn(routedStorage, 'loadRoutedPcbsForConfigs').mockResolvedValue({
        '1': routedPcbs,
        '2': { board_routed: { ...routedPcbs.board_routed, pcb: 'older' } },
      });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('loads every selected config and prefers the live board of the active config', async () => {
      const load = loadStored();
      // Arrange
      (exportConfigsProgressively as Mock).mockResolvedValue(undefined);
      renderDialog(true);
      turnOffOnlyConfigs();

      // Act
      fireEvent.click(screen.getByRole('switch', { name: 'Autoroute PCBs' }));
      expect(
        screen.getByText(/Autorouting can take several minutes per board/)
      ).toBeInTheDocument();
      await act(async () => {
        fireEvent.click(
          screen.getByRole('button', { name: /Download \(2\)/i })
        );
      });

      // Assert
      expect(load).toHaveBeenCalledWith(['1', '2']);
      expect(exportConfigsProgressively).toHaveBeenCalledWith(
        mockConfigs,
        [],
        false,
        false,
        false,
        expect.any(Function),
        expect.any(Function),
        {
          existingRoutedByConfigId: { '1': routedPcbs, '2': routedPcbs },
          autorouteUnrouted: true,
          settings: DEFAULT_AUTOROUTING_SETTINGS,
          signal: expect.any(AbortSignal),
        }
      );
    });

    it('passes no routed boards while a shared configuration is open, because they belong to no stored config', async () => {
      // Arrange
      (exportConfigsProgressively as Mock).mockResolvedValue(undefined);
      const load = loadStored();
      renderDialog(true, { isPreview: true });
      turnOffOnlyConfigs();

      // Act
      await act(async () => {
        fireEvent.click(
          screen.getByRole('button', { name: /Download \(2\)/i })
        );
      });

      // Assert
      expect(exportConfigsProgressively).toHaveBeenCalledWith(
        mockConfigs,
        [],
        false,
        false,
        false,
        expect.any(Function),
        expect.any(Function),
        expect.objectContaining({ existingRoutedByConfigId: undefined })
      );
      expect(load).not.toHaveBeenCalled();
    });

    it('does not start an export cancelled while loading saved boards', async () => {
      let finish!: () => void;
      const load = vi
        .spyOn(routedStorage, 'loadRoutedPcbsForConfigs')
        .mockReturnValueOnce(
          new Promise((resolve) => {
            finish = () => resolve({});
          })
        );
      renderDialog(true);
      turnOffOnlyConfigs();
      fireEvent.click(screen.getByRole('button', { name: /Download \(2\)/i }));

      fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
      await act(async () => finish());

      expect(load).toHaveBeenCalledWith(['1', '2']);
      expect(exportConfigsProgressively).not.toHaveBeenCalled();
    });

    it('aborts the routing of a running export when the user cancels', async () => {
      // Arrange
      let signal: AbortSignal | undefined;
      (exportConfigsProgressively as Mock).mockImplementation(
        (...args: unknown[]) => {
          signal = (args[7] as { signal: AbortSignal }).signal;
          return new Promise(() => {});
        }
      );
      renderDialog(true);
      turnOffOnlyConfigs();
      fireEvent.click(screen.getByRole('switch', { name: 'Autoroute PCBs' }));
      fireEvent.click(screen.getByRole('button', { name: /Download \(2\)/i }));
      await vi.waitFor(() => expect(signal?.aborted).toBe(false));

      // Act
      fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

      // Assert
      expect(signal?.aborted).toBe(true);
    });

    it('preserves user selection and in-flight export state when configs update while open, and aborts on unmount', async () => {
      // Arrange
      let signal: AbortSignal | undefined;
      (exportConfigsProgressively as Mock).mockImplementation(
        (...args: unknown[]) => {
          signal = (args[7] as { signal: AbortSignal }).signal;
          return new Promise(() => {});
        }
      );
      const { rerender, unmount } = render(
        <BulkDownloadDialog
          isOpen={true}
          configs={mockConfigs}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
        />
      );

      // Uncheck one config, then simulate a background preview updating configs
      fireEvent.click(screen.getByLabelText('Ergonomic Board'));
      expect(
        (screen.getByLabelText('Ergonomic Board') as HTMLInputElement).checked
      ).toBe(false);

      const updatedConfigs = mockConfigs.map((c) => ({ ...c }));
      rerender(
        <BulkDownloadDialog
          isOpen={true}
          configs={updatedConfigs}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
        />
      );
      expect(
        (screen.getByLabelText('Ergonomic Board') as HTMLInputElement).checked
      ).toBe(false);

      // Start exporting and update configs again mid-export
      fireEvent.click(screen.getByRole('button', { name: /Download \(1\)/i }));
      expect(screen.getByText('Preparing...')).toBeInTheDocument();

      rerender(
        <BulkDownloadDialog
          isOpen={true}
          configs={updatedConfigs.map((c) => ({ ...c }))}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
        />
      );

      // Assert: still exporting (did not reset back to selection form)
      expect(screen.getByText('Preparing...')).toBeInTheDocument();
      expect(signal?.aborted).toBe(false);

      // Act: unmount dialog while exporting
      unmount();

      // Assert: in-flight export signal is aborted on unmount
      expect(signal?.aborted).toBe(true);
    });

    it('does not track bulk_download_failed when an aborted export rejects', async () => {
      // Arrange
      let rejectExport!: (err: Error) => void;
      (exportConfigsProgressively as Mock).mockImplementation(
        () =>
          new Promise((_, reject) => {
            rejectExport = reject;
          })
      );
      render(
        <BulkDownloadDialog
          isOpen={true}
          configs={mockConfigs}
          injections={[]}
          debug={false}
          stlPreview={false}
          onClose={mockOnClose}
        />
      );
      fireEvent.click(screen.getByRole('button', { name: /Download \(2\)/i }));

      // Act: cancel, then export promise rejects
      fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
      await act(async () => {
        rejectExport(new Error('Aborted'));
      });

      // Assert: only bulk_download_cancelled is tracked, not bulk_download_failed
      expect(trackEvent).toHaveBeenCalledWith(
        'bulk_download_cancelled',
        expect.any(Object)
      );
      expect(trackEvent).not.toHaveBeenCalledWith(
        'bulk_download_failed',
        expect.anything()
      );
    });
  });
});
