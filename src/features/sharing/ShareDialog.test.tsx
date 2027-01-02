import type { Mock } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import ShareDialog from './ShareDialog';
import { createShareableUri } from './share';
import { createErgogenWorker } from '../generation/workerFactory';

vi.mock('./share', async () => {
  const original = await vi.importActual<typeof import('./share')>('./share');
  return {
    ...original,
    createShareableUri: vi.fn(),
  };
});

// Mock the worker factory
vi.mock('../generation/workerFactory', () => ({
  createErgogenWorker: vi.fn(),
}));

import { trackError, trackEvent } from '../../shared/analytics/analytics';
vi.mock('../../shared/analytics/analytics', () => ({
  trackEvent: vi.fn(),
  trackError: vi.fn(),
}));

describe('ShareDialog', () => {
  const mockClose = vi.fn();
  const mockConfig = 'points:\n  key: 1';
  const mockInjections = [
    ['footprint', 'mx', 'module.exports = {}'],
    ['footprint', 'choc', 'module.exports = {}'],
    ['template', 'kicad8', 'template_content'],
    ['outline', 'my_svg', 'outline_content'],
  ];

  let mockWorker: any;

  beforeEach(() => {
    vi.clearAllMocks();
    (createShareableUri as Mock).mockReturnValue('https://share.link/test');

    mockWorker = {
      postMessage: vi.fn(),
      terminate: vi.fn(),
      onmessage: null,
      onerror: null,
    };
    (createErgogenWorker as Mock).mockReturnValue(mockWorker);
  });

  /** Answers the latest request, as the worker does, with its request ID. */
  const replyFromWorker = (response: object) => {
    const [{ requestId }] = mockWorker.postMessage.mock.lastCall;
    mockWorker.onmessage({ data: { ...response, requestId } });
  };

  it('renders Step 1 with Include custom libraries switched ON by default', () => {
    // Arrange & Act
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Assert
    expect(screen.getByText('Share Configuration')).toBeInTheDocument();
    const toggle = screen.getByLabelText('Include custom libraries');
    expect(toggle).toBeInTheDocument();
    expect(toggle).toBeChecked();
  });

  it('displays no custom libraries message and proceeds directly when injections array is empty', () => {
    // Arrange & Act
    render(
      <ShareDialog
        config={mockConfig}
        injections={[]}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Assert
    expect(screen.getByText(/No custom libraries loaded/i)).toBeInTheDocument();
    expect(createErgogenWorker).not.toHaveBeenCalled();

    // Act - Proceed to Step 2
    const shareBtn = screen.getByRole('button', { name: /share/i });
    fireEvent.click(shareBtn);

    // Assert Step 2
    expect(
      screen.getByText('Shareable Configuration Link')
    ).toBeInTheDocument();
    expect(createShareableUri).toHaveBeenCalledWith({
      config: mockConfig,
      injections: undefined,
    });
  });

  it('starts worker analysis when opened with injections and include custom ON', () => {
    // Arrange & Act
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Assert
    expect(screen.getByText(/Analyzing configuration/i)).toBeInTheDocument();
    expect(mockWorker.postMessage).toHaveBeenCalled();
  });

  it('populates and filters the checklist based on used footprints from worker canonical output', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - trigger success message from worker with canonical that includes the used
    // footprint, the template, and an outline injection
    await act(async () => {
      replyFromWorker({
        type: 'success',
        results: {
          canonical: {
            pcbs: {
              board: {
                template: 'kicad8',
                footprints: {
                  sw1: { what: 'mx' }, // 'mx' is used, 'choc' is not
                },
              },
            },
            outlines: {
              board: {
                base: { what: 'my_svg' }, // 'my_svg' outline injection is used
              },
            },
          },
        },
      });
    });

    // Assert
    expect(
      screen.queryByText(/Analyzing configuration/i)
    ).not.toBeInTheDocument();

    // 'mx' footprint should be listed because it is used
    expect(screen.getByLabelText('mx')).toBeInTheDocument();
    expect(screen.getByLabelText('mx')).toBeChecked();

    // 'kicad8' template should be listed because it is used in the pcbs section
    expect(screen.getByLabelText('kicad8')).toBeInTheDocument();
    expect(screen.getByLabelText('kicad8')).toBeChecked();

    // 'my_svg' outline should be listed because it is used in the outlines section
    expect(screen.getByLabelText('my_svg')).toBeInTheDocument();
    expect(screen.getByLabelText('my_svg')).toBeChecked();

    // 'choc' footprint should NOT be listed because it is not used in the PCB
    expect(screen.queryByLabelText('choc')).not.toBeInTheDocument();
  });

  it('allows unchecking libraries and sharing only the checked ones', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - mock successful worker run
    await act(async () => {
      replyFromWorker({
        type: 'success',
        results: {
          canonical: {
            pcbs: {
              board: {
                template: 'kicad8',
                footprints: {
                  sw1: { what: 'mx' },
                },
              },
            },
            outlines: {
              board: { base: { what: 'my_svg' } },
            },
          },
        },
      });
    });

    // Act - uncheck the 'kicad8' template
    const templateCheckbox = screen.getByLabelText('kicad8');
    fireEvent.click(templateCheckbox);
    expect(templateCheckbox).not.toBeChecked();

    // Act - click Share button
    const shareBtn = screen.getByRole('button', { name: /share/i });
    fireEvent.click(shareBtn);

    // Assert
    expect(
      screen.getByText('Shareable Configuration Link')
    ).toBeInTheDocument();
    expect(createShareableUri).toHaveBeenCalledWith({
      config: mockConfig,
      injections: [
        ['footprint', 'mx', 'module.exports = {}'],
        ['outline', 'my_svg', 'outline_content'],
      ],
    });
  });

  it('filters templates not used in the canonical pcbs section', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - worker returns canonical where the pcb uses kicad5 (not kicad8)
    await act(async () => {
      replyFromWorker({
        type: 'success',
        results: {
          canonical: {
            pcbs: {
              board: {
                template: 'kicad5', // 'kicad8' is NOT used
                footprints: { sw1: { what: 'mx' } },
              },
            },
          },
        },
      });
    });

    // Assert: 'kicad8' template injection should NOT appear
    expect(screen.queryByLabelText('kicad8')).not.toBeInTheDocument();
    // 'mx' footprint should still appear
    expect(screen.getByLabelText('mx')).toBeInTheDocument();
  });

  it('filters outline injections not used in the canonical outlines section', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - worker returns canonical where no outline uses 'my_svg'
    await act(async () => {
      replyFromWorker({
        type: 'success',
        results: {
          canonical: {
            pcbs: {
              board: {
                template: 'kicad8',
                footprints: { sw1: { what: 'mx' } },
              },
            },
            outlines: {
              board: { base: { what: 'rectangle' } }, // only built-in, no 'my_svg'
            },
          },
        },
      });
    });

    // Assert: 'my_svg' outline injection should NOT appear
    expect(screen.queryByLabelText('my_svg')).not.toBeInTheDocument();
    // 'mx' and 'kicad8' should still appear
    expect(screen.getByLabelText('mx')).toBeInTheDocument();
    expect(screen.getByLabelText('kicad8')).toBeInTheDocument();
  });

  it('ignores injections when Include custom libraries is toggled OFF', () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - Toggle OFF
    const toggle = screen.getByLabelText('Include custom libraries');
    fireEvent.click(toggle);

    // Assert
    expect(toggle).not.toBeChecked();
    expect(
      screen.queryByText(/Analyzing configuration/i)
    ).not.toBeInTheDocument();

    // Act - Click Share button
    const shareBtn = screen.getByRole('button', { name: /share/i });
    fireEvent.click(shareBtn);

    // Assert
    expect(createShareableUri).toHaveBeenCalledWith({
      config: mockConfig,
      injections: undefined,
    });
  });

  it('shows error message if worker analysis fails', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - Trigger worker error
    await act(async () => {
      replyFromWorker({
        type: 'error',
        error: 'YamL parsing error',
        code: 'CONFIG_INVALID',
      });
    });

    // Assert
    expect(screen.getByText(/YamL parsing error/i)).toBeInTheDocument();
    expect(trackError).toHaveBeenCalledWith(
      'YamL parsing error',
      false,
      'share_dialog',
      'CONFIG_INVALID'
    );
  });

  it('reports a worker crash and stops the worker', async () => {
    // Arrange
    render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
      />
    );

    // Act
    await act(async () => {
      mockWorker.onerror({ message: '' });
    });

    // Assert
    expect(
      screen.getByText('Worker encountered an error during analysis.')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Analyzing configuration/i)
    ).not.toBeInTheDocument();
    expect(trackError).toHaveBeenCalledExactlyOnceWith(
      'Worker crash',
      false,
      'share_dialog',
      'GENERATION_WORKER_FAILED'
    );
    expect(mockWorker.terminate).toHaveBeenCalled();
  });

  it('keeps analyzing the new configuration when the old analysis is cancelled', async () => {
    // Arrange
    const { rerender, unmount } = render(
      <ShareDialog
        config={mockConfig}
        injections={mockInjections}
        onClose={mockClose}
      />
    );
    const nextWorker = { ...mockWorker, terminate: vi.fn() };
    (createErgogenWorker as Mock).mockReturnValue(nextWorker);

    // Act
    await act(async () => {
      rerender(
        <ShareDialog
          config="points:\n  key: 2"
          injections={mockInjections}
          onClose={mockClose}
        />
      );
    });

    // Assert
    expect(mockWorker.terminate).toHaveBeenCalled();
    expect(nextWorker.terminate).not.toHaveBeenCalled();
    expect(screen.getByText(/Analyzing configuration/i)).toBeInTheDocument();

    // Act
    await act(async () => {
      unmount();
    });

    // Assert
    expect(nextWorker.terminate).toHaveBeenCalled();
    expect(trackError).not.toHaveBeenCalled();
  });

  it('tracks share_link_copied when link is copied', async () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockImplementation(() => Promise.resolve()),
      },
    });

    render(
      <ShareDialog
        config={mockConfig}
        injections={[]}
        onClose={mockClose}
        data-testid="share-dialog"
      />
    );

    // Act - Proceed to Step 2
    const shareBtn = screen.getByRole('button', { name: /share/i });
    fireEvent.click(shareBtn);

    // Wait for auto-copy
    await act(async () => {
      await Promise.resolve();
    });

    expect(trackEvent).toHaveBeenCalledWith(
      'share_link_copied',
      expect.objectContaining({
        has_injections: false,
        injections_count: 0,
        source: 'auto',
      })
    );

    // Click copy button manually
    const copyBtn = screen.getByTestId('share-dialog-copy');
    await act(async () => {
      fireEvent.click(copyBtn);
    });

    expect(trackEvent).toHaveBeenCalledWith(
      'share_link_copied',
      expect.objectContaining({
        has_injections: false,
        injections_count: 0,
        source: 'button',
      })
    );
  });

  it('confirms a copy for 2.5 seconds', async () => {
    // Arrange
    vi.useFakeTimers();
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    try {
      render(
        <ShareDialog config={mockConfig} injections={[]} onClose={mockClose} />
      );

      // Act
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Share' }));
      });

      // Assert
      expect(
        screen.getByRole('button', { name: 'Link copied' })
      ).toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(2500);
      });
      expect(
        screen.getByRole('button', { name: 'Copy link' })
      ).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  describe('when the Clipboard API rejects', () => {
    const originalExecCommand = document.execCommand;

    beforeEach(() => {
      Object.assign(navigator, {
        clipboard: {
          writeText: vi.fn().mockRejectedValue(new Error('Not allowed')),
        },
      });
    });

    afterEach(() => {
      document.execCommand = originalExecCommand;
    });

    const openAndShare = async () => {
      render(
        <ShareDialog
          config={mockConfig}
          injections={[]}
          onClose={mockClose}
          data-testid="share-dialog"
        />
      );
      fireEvent.click(screen.getByRole('button', { name: /share/i }));
      await act(async () => {
        await Promise.resolve();
        await Promise.resolve();
      });
    };

    it('does not track share_link_copied when the fallback copy also fails', async () => {
      // Arrange
      (trackEvent as Mock).mockClear();
      document.execCommand = vi.fn(() => false);

      // Act
      await openAndShare();

      // Assert
      expect(document.execCommand).toHaveBeenCalledWith('copy');
      expect(trackEvent).not.toHaveBeenCalledWith(
        'share_link_copied',
        expect.anything()
      );
      expect(trackError).toHaveBeenCalledWith(
        'The browser rejected the copy command',
        false,
        'share_dialog',
        'SHARE_LINK_COPY_FAILED'
      );
    });

    it('tracks share_link_copied when the fallback copy succeeds', async () => {
      // Arrange
      (trackEvent as Mock).mockClear();
      document.execCommand = vi.fn(() => true);

      // Act
      await openAndShare();

      // Assert
      expect(trackEvent).toHaveBeenCalledWith(
        'share_link_copied',
        expect.objectContaining({ source: 'auto' })
      );
    });
  });
});
