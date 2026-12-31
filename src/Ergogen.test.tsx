import { assert, type Mock } from 'vitest';
import React from 'react';
import { act, render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Ergogen from './Ergogen';
import { useConfigContext } from './context/ConfigContext';
import { setPanels } from './panels/panelStore';
import { useHotkeys } from 'react-hotkeys-hook';
import { DEFAULT_AUTOROUTING_SETTINGS } from './utils/jlcpcbRules';

vi.mock('./context/ConfigContext', () => ({
  useConfigContext: vi.fn(),
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: '/' }),
}));

vi.mock('react-hotkeys-hook', () => ({
  useHotkeys: vi.fn(),
}));

// Mock sub-components
vi.mock('./molecules/ConfigEditor', () => {
  const MockConfigEditor = () => <div data-testid="mock-config-editor" />;
  MockConfigEditor.displayName = 'MockConfigEditor';
  return { default: MockConfigEditor };
});
vi.mock('./molecules/InjectionEditor', () => {
  const MockInjectionEditor = () => <div data-testid="mock-injection-editor" />;
  MockInjectionEditor.displayName = 'MockInjectionEditor';
  return { default: MockInjectionEditor };
});
vi.mock('./molecules/Downloads', () => {
  const MockDownloads = ({ previewKey, setPreview }: any) => (
    <div data-testid="mock-downloads" data-preview-key={previewKey}>
      <button
        type="button"
        data-testid="select-custom-preview"
        onClick={() =>
          setPreview?.({
            key: 'outlines.removed.svg',
            extension: 'svg',
            content: '',
          })
        }
      >
        Select Custom Preview
      </button>
      <button
        type="button"
        onClick={() =>
          setPreview?.({
            key: 'pcbs.board_routed',
            extension: 'kicad_pcb',
            content: '',
          })
        }
      >
        Select Routed Board Preview
      </button>
      <button
        type="button"
        onClick={() =>
          setPreview?.({
            key: 'pcbDsns.board',
            extension: 'dsn',
            content: '',
          })
        }
      >
        Select DSN Preview
      </button>
    </div>
  );
  MockDownloads.displayName = 'MockDownloads';
  return { default: MockDownloads };
});
vi.mock('./molecules/Injections', () => {
  const MockInjections = () => <div data-testid="mock-injections" />;
  MockInjections.displayName = 'MockInjections';
  return { default: MockInjections };
});
vi.mock('./molecules/FilePreview', () => {
  const MockFilePreview = ({
    previewExtension,
    previewKey,
    previewContent,
  }: any) => (
    <div
      role="img"
      aria-label={`Preview of ${previewExtension}`}
      data-testid="mock-file-preview"
      data-preview-key={previewKey}
      data-preview-extension={previewExtension}
    >
      {String(previewContent)}
    </div>
  );
  MockFilePreview.displayName = 'MockFilePreview';
  return { default: MockFilePreview };
});
vi.mock('./molecules/ResizablePanel', () => {
  const MockResizablePanel = ({ children }: any) => <div>{children}</div>;
  MockResizablePanel.displayName = 'MockResizablePanel';
  return { default: MockResizablePanel };
});

// Mock zip, share, and analytics utils
const mockCreateZip = vi.fn().mockResolvedValue(undefined);
vi.mock('./utils/zip', () => ({
  createZip: (...args: any[]) => mockCreateZip(...args),
}));

const mockCreateShareableUri = vi.fn().mockReturnValue('https://share.link');
vi.mock('./utils/share', () => ({
  createShareableUri: (...args: any[]) => mockCreateShareableUri(...args),
}));

const mockTrackEvent = vi.fn();
vi.mock('./utils/analytics', () => ({
  trackEvent: (...args: any[]) => mockTrackEvent(...args),
  trackError: vi.fn(),
}));

describe('Ergogen Subheader Buttons', () => {
  const mockContextValue = {
    configs: [],
    activeConfigId: '1',
    activeConfigName: 'My Awesome Board',
    isPreview: false,
    results: null,
    configInput: 'points: {}',
    injectionInput: [],
    debug: false,
    stlPreview: false,
    isGenerating: false,
    isJscadConverting: false,
    generateNow: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useConfigContext as Mock).mockReturnValue(mockContextValue);
  });

  it('renders mobile share button and triggers share logic on click when showConfig is true', () => {
    render(<Ergogen />);
    const shareBtn = screen.getByTestId('mobile-share-button');
    expect(shareBtn).toBeInTheDocument();

    fireEvent.click(shareBtn);
    expect(screen.getByText('Share Configuration')).toBeInTheDocument();

    const innerShareBtn = screen.getByRole('button', { name: 'Share' });
    fireEvent.click(innerShareBtn);

    expect(mockCreateShareableUri).toHaveBeenCalledWith({
      config: 'points: {}',
      injections: undefined,
    });
    expect(
      screen.getByText('Shareable Configuration Link')
    ).toBeInTheDocument();
  });

  it('renders mobile archive button and triggers download archive logic on click when showConfig is false', () => {
    setPanels({ showConfig: false });
    (useConfigContext as Mock).mockReturnValue({
      ...mockContextValue,
      results: { canonical: 'canonical_yaml' },
    });
    render(<Ergogen />);
    const archiveBtn = screen.getByTestId('mobile-download-outputs-button');
    expect(archiveBtn).toBeInTheDocument();

    fireEvent.click(archiveBtn);
    expect(mockCreateZip).toHaveBeenCalledWith(
      { canonical: 'canonical_yaml' },
      'points: {}',
      [],
      false,
      false
    );
  });
});

describe('Ergogen panels', () => {
  beforeEach(() => {
    (useConfigContext as Mock).mockReturnValue({ results: null });
  });

  it('gives a chosen output the room of the downloads when the outputs replace the configuration', () => {
    // Arrange
    render(<Ergogen />);
    // Only the phone layout shows this button, so CSS hides it here.
    fireEvent.click(screen.getByLabelText('Show outputs panel'));

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Select Custom Preview' })
    );

    // Assert
    expect(screen.getByLabelText('Show downloads panel')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Select Custom Preview' })
    ).not.toBeInTheDocument();
  });

  it('keeps the downloads beside a chosen output while the configuration shows', () => {
    // Arrange
    render(<Ergogen />);

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Select Custom Preview' })
    );

    // Assert
    expect(
      screen.getByRole('button', { name: 'Select Custom Preview' })
    ).toBeInTheDocument();
  });
});

describe('Ergogen failures of work that a button starts', () => {
  const setError = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows an error when the archive cannot be created', async () => {
    // Arrange
    mockCreateZip.mockRejectedValueOnce(new Error('Out of memory'));
    setPanels({ showConfig: false });
    (useConfigContext as Mock).mockReturnValue({
      configInput: 'points: {}',
      injectionInput: [],
      results: { canonical: 'canonical_yaml' },
      setError,
    });
    render(<Ergogen />);

    // Act
    fireEvent.click(
      screen.getByLabelText('Download archive of all generated files')
    );

    // Assert
    await vi.waitFor(() =>
      expect(setError).toHaveBeenCalledWith(
        'Failed to create the archive: Out of memory'
      )
    );
  });

  it('shows an error when a generation cannot start', async () => {
    // Arrange
    (useConfigContext as Mock).mockReturnValue({
      configInput: 'points: {}',
      injectionInput: [],
      results: null,
      generateNow: vi.fn().mockRejectedValue(new Error('Invalid request')),
      setError,
    });
    render(<Ergogen />);
    const [generateButton] = screen.getAllByRole('button', {
      name: 'Generate configuration',
    });
    assert(generateButton);

    // Act
    fireEvent.click(generateButton);

    // Assert
    await vi.waitFor(() =>
      expect(setError).toHaveBeenCalledWith(
        'Failed to generate: Invalid request'
      )
    );
  });
});

describe('Ergogen preview_loaded tracking', () => {
  const baseContext = {
    configs: [],
    activeConfigId: '1',
    activeConfigName: 'My Awesome Board',
    isPreview: false,
    results: null as Record<string, unknown> | null,
    configInput: 'points: {}',
    injectionInput: [],
    debug: false,
    stlPreview: false,
    isGenerating: false,
    isJscadConverting: false,
    generateNow: vi.fn().mockResolvedValue(undefined),
  };

  const countPreviewLoadedCalls = () =>
    mockTrackEvent.mock.calls.filter(([name]) => name === 'preview_loaded')
      .length;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fires preview_loaded once when results first become available', () => {
    // Arrange
    (useConfigContext as Mock).mockReturnValue(baseContext);
    const { rerender } = render(<Ergogen />);

    // Act
    (useConfigContext as Mock).mockReturnValue({
      ...baseContext,
      results: { demo: { svg: '<svg />' } },
    });
    rerender(<Ergogen />);

    // Assert
    expect(countPreviewLoadedCalls()).toBe(1);
    expect(mockTrackEvent).toHaveBeenCalledWith('preview_loaded', {
      preview_type: 'svg',
      preview_kind: 'demo',
    });
  });

  it('does not re-fire preview_loaded when results regenerate for the same preview', () => {
    // Arrange
    (useConfigContext as Mock).mockReturnValue({
      ...baseContext,
      results: { demo: { svg: '<svg />' } },
    });
    const { rerender } = render(<Ergogen />);
    expect(countPreviewLoadedCalls()).toBe(1);

    // Act: simulate several auto-generation / STL completion cycles, each
    // producing a new results object for the unchanged preview.
    for (let i = 0; i < 3; i++) {
      (useConfigContext as Mock).mockReturnValue({
        ...baseContext,
        results: { demo: { svg: `<svg data-run="${i}" />` } },
      });
      rerender(<Ergogen />);
    }

    // Assert
    expect(countPreviewLoadedCalls()).toBe(1);
  });

  it('fires preview_loaded again after results are cleared, e.g. when switching configs', () => {
    // Arrange: a config is loaded and its preview has been tracked.
    (useConfigContext as Mock).mockReturnValue({
      ...baseContext,
      results: { demo: { svg: '<svg />' } },
    });
    const { rerender } = render(<Ergogen />);
    expect(countPreviewLoadedCalls()).toBe(1);

    // Act: selecting, creating or duplicating a config clears the results
    // before the new config generates, while Ergogen stays mounted.
    (useConfigContext as Mock).mockReturnValue({
      ...baseContext,
      activeConfigId: '2',
      results: null,
    });
    rerender(<Ergogen />);
    (useConfigContext as Mock).mockReturnValue({
      ...baseContext,
      activeConfigId: '2',
      results: { demo: { svg: '<svg data-config="2" />' } },
    });
    rerender(<Ergogen />);

    // Assert
    expect(countPreviewLoadedCalls()).toBe(2);
  });
});

describe('Ergogen Privacy settings', () => {
  const settingsContext = {
    configs: [],
    activeConfigId: '1',
    activeConfigName: 'My Awesome Board',
    isPreview: false,
    results: null,
    configInput: 'points: {}',
    injectionInput: [],
    debug: false,
    stlPreview: false,
    isGenerating: false,
    isJscadConverting: false,
    sendUsageMetrics: true,
    setSendUsageMetrics: vi.fn(),
    generateNow: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useConfigContext as Mock).mockReturnValue(settingsContext);
    setPanels({ showSettings: true });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('disables Send Usage Metrics and explains why when the build has no tag ID', async () => {
    // Arrange
    vi.stubEnv('VITE_GTAG_ID', '');

    // Act
    render(<Ergogen />);
    const metricsSwitch = screen.getByRole('checkbox', {
      name: 'Send usage metrics',
    });
    // user-event, unlike fireEvent, skips disabled controls as browsers do.
    await userEvent.setup().click(metricsSwitch);

    // Assert
    expect(metricsSwitch).toBeDisabled();
    expect(metricsSwitch).not.toBeChecked();
    expect(settingsContext.setSendUsageMetrics).not.toHaveBeenCalled();
    expect(
      screen.getByText(/built without an analytics tag ID/)
    ).toBeInTheDocument();
  });

  it('keeps Send Usage Metrics usable when the build has a tag ID', () => {
    // Arrange
    vi.stubEnv('VITE_GTAG_ID', 'G-TEST12345');

    // Act
    render(<Ergogen />);
    const metricsSwitch = screen.getByRole('checkbox', {
      name: 'Send usage metrics',
    });
    fireEvent.click(metricsSwitch);

    // Assert
    expect(metricsSwitch).toBeEnabled();
    expect(metricsSwitch).toBeChecked();
    expect(settingsContext.setSendUsageMetrics).toHaveBeenCalledWith(false);
    expect(
      screen.queryByText(/built without an analytics tag ID/)
    ).not.toBeInTheDocument();
  });

  it('describes Send Usage Metrics as telemetry without calling it anonymous', () => {
    // Arrange
    vi.stubEnv('VITE_GTAG_ID', 'G-TEST12345');

    // Act
    render(<Ergogen />);

    // Assert
    expect(
      screen.getByText(
        'Help improve Ergogen Web UI by sharing usage statistics and telemetry. Your configs are not sent.'
      )
    ).toBeInTheDocument();
    expect(screen.queryByText(/anonymous/i)).not.toBeInTheDocument();
  });
});

describe('Ergogen realtime editor input, shortcut gating, and pure preview resolution', () => {
  const realtimeContext = {
    configs: [],
    activeConfigId: '1',
    activeConfigName: 'Board',
    isPreview: false,
    results: { demo: { svg: '<svg>demo</svg>' } } as Record<string, unknown>,
    resultsVersion: 1,
    configInput: 'points: { debounced: {} }',
    getRealtimeConfigInput: () => 'points: { realtime: {} }',
    injectionInput: [],
    debug: false,
    stlPreview: false,
    isGenerating: false,
    isJscadConverting: false,
    generateNow: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useConfigContext as Mock).mockReturnValue(realtimeContext);
  });

  it('uses getRealtimeConfigInput for generate button, hotkey, archive download, and share', () => {
    render(<Ergogen />);

    fireEvent.click(screen.getByTestId('generate-button'));
    expect(realtimeContext.generateNow).toHaveBeenCalledWith(
      'points: { realtime: {} }',
      [],
      { pointsonly: false, isManual: true }
    );

    const hotkeyCall = (useHotkeys as Mock).mock.calls.at(-1);
    const [hotkeyCallback, hotkeyOptions] = [hotkeyCall?.[1], hotkeyCall?.[2]];
    expect(hotkeyOptions?.ignoreEventWhen).toEqual(expect.any(Function));

    const editorContainer = document.createElement('div');
    editorContainer.className = 'monaco-editor';
    const editorTextarea = document.createElement('textarea');
    editorContainer.appendChild(editorTextarea);
    expect(
      hotkeyOptions.ignoreEventWhen({
        target: editorTextarea,
      } as unknown as KeyboardEvent)
    ).toBe(true);
    expect(
      hotkeyOptions.ignoreEventWhen({
        target: document.body,
      } as unknown as KeyboardEvent)
    ).toBe(false);

    // Hotkey outside Monaco fires with realtime input
    realtimeContext.generateNow.mockClear();
    hotkeyCallback(
      { target: document.body } as unknown as KeyboardEvent,
      {} as never
    );
    expect(realtimeContext.generateNow).toHaveBeenCalledWith(
      'points: { realtime: {} }',
      [],
      { pointsonly: false, isManual: true }
    );

    // Hotkey inside Monaco does not double-fire
    realtimeContext.generateNow.mockClear();
    hotkeyCallback(
      { target: editorTextarea } as unknown as KeyboardEvent,
      {} as never
    );
    expect(realtimeContext.generateNow).not.toHaveBeenCalled();

    // Archive and Share both use realtime input
    act(() => setPanels({ showConfig: false }));
    render(<Ergogen />);
    const [downloadButton] = screen.getAllByTestId(
      'mobile-download-outputs-button'
    );
    assert(downloadButton);
    fireEvent.click(downloadButton);
    expect(mockCreateZip).toHaveBeenCalledWith(
      realtimeContext.results,
      'points: { realtime: {} }',
      [],
      false,
      false
    );

    act(() => setPanels({ showConfig: true }));
    render(<Ergogen />);
    const [shareButton] = screen.getAllByTestId('mobile-share-button');
    assert(shareButton);
    fireEvent.click(shareButton);
    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    expect(mockCreateShareableUri).toHaveBeenCalledWith({
      config: 'points: { realtime: {} }',
      injections: undefined,
    });
  });

  it('resolves missing preview keys back to demo.svg without mutating selected preview state across renders', () => {
    (useConfigContext as Mock).mockReturnValue({
      ...realtimeContext,
      results: {
        demo: { svg: '<svg>demo</svg>' },
        outlines: { removed: { svg: '<svg>custom</svg>' } },
      },
      resultsVersion: 1,
    });
    const { rerender } = render(<Ergogen />);

    fireEvent.click(screen.getByTestId('select-custom-preview'));
    expect(screen.getByTestId('mock-downloads')).toHaveAttribute(
      'data-preview-key',
      'outlines.removed.svg'
    );

    // Temporary edit removes the custom outline -> falls back to demo.svg
    (useConfigContext as Mock).mockReturnValue({
      ...realtimeContext,
      results: {
        demo: { svg: '<svg>demo</svg>' },
      },
      resultsVersion: 2,
    });
    rerender(<Ergogen />);
    expect(screen.getByTestId('mock-downloads')).toHaveAttribute(
      'data-preview-key',
      'demo.svg'
    );

    // Restoring the outline shows outlines.removed.svg again because state wasn't mutated
    (useConfigContext as Mock).mockReturnValue({
      ...realtimeContext,
      results: {
        demo: { svg: '<svg>demo</svg>' },
        outlines: { removed: { svg: '<svg>custom</svg>' } },
      },
      resultsVersion: 3,
    });
    rerender(<Ergogen />);
    expect(screen.getByTestId('mock-downloads')).toHaveAttribute(
      'data-preview-key',
      'outlines.removed.svg'
    );
  });
});

describe('Ergogen autorouting', () => {
  const ROUTED_BOARD = '(kicad_pcb (version 20240108) (segment))';
  const autoroutingContext = {
    configs: [],
    activeConfigId: '1',
    activeConfigName: 'My Awesome Board',
    isPreview: false,
    results: null as Record<string, unknown> | null,
    resultsVersion: 1,
    configInput: 'points: {}',
    injectionInput: [],
    debug: false,
    stlPreview: false,
    autoGen3D: true,
    isGenerating: false,
    isJscadConverting: false,
    isRouting: false,
    sendUsageMetrics: true,
    autorouting: false,
    autoroutingSettings: DEFAULT_AUTOROUTING_SETTINGS,
    setAutorouting: vi.fn(),
    setAutoroutingSettings: vi.fn(),
    resetAutoroutingSettings: vi.fn(),
    setSendUsageMetrics: vi.fn(),
    generateNow: vi.fn().mockResolvedValue(undefined),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('offers autorouting as an experimental setting, off, without its rules', () => {
    // Arrange
    (useConfigContext as Mock).mockReturnValue(autoroutingContext);
    setPanels({ showSettings: true });
    render(<Ergogen />);

    // Act
    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Enable autorouting (experimental)',
      })
    );

    // Assert
    expect(
      screen.getByRole('heading', { name: 'Experimental' })
    ).toBeInTheDocument();
    expect(autoroutingContext.setAutorouting).toHaveBeenCalledWith(true);
    expect(
      screen.queryByRole('button', { name: 'Reset to JLCPCB Defaults' })
    ).not.toBeInTheDocument();
  });

  it('shows the autorouting rules while autorouting is on, and resets them', () => {
    // Arrange
    (useConfigContext as Mock).mockReturnValue({
      ...autoroutingContext,
      autorouting: true,
    });
    setPanels({ showSettings: true });
    render(<Ergogen />);

    // Act
    fireEvent.click(
      screen.getByRole('button', { name: 'Reset to JLCPCB Defaults' })
    );

    // Assert
    expect(
      screen.getByRole('checkbox', {
        name: 'Enable autorouting (experimental)',
      })
    ).toBeChecked();
    expect(screen.getByLabelText('Track width')).toHaveDisplayValue('0.15');
    expect(autoroutingContext.resetAutoroutingSettings).toHaveBeenCalled();
    expect(
      screen.queryByText(/PCBs to route come only from Generate/)
    ).not.toBeInTheDocument();
  });

  it('says where PCBs come from while Auto-generate PCB & 3D is off', () => {
    // Act
    (useConfigContext as Mock).mockReturnValue({
      ...autoroutingContext,
      autorouting: true,
      autoGen3D: false,
    });
    setPanels({ showSettings: true });
    render(<Ergogen />);

    // Assert
    expect(
      screen.getByText(/PCBs to route come only from Generate/)
    ).toBeInTheDocument();
  });

  it('keeps the archive available while a board routes, with the routed boards in it', () => {
    // Arrange
    const results = { pcbs: { board: 'pcb', board_routed: ROUTED_BOARD } };
    (useConfigContext as Mock).mockReturnValue({
      ...autoroutingContext,
      autorouting: true,
      isRouting: true,
      results,
    });
    setPanels({ showConfig: false });
    render(<Ergogen />);
    // Only the phone layout shows this button, so CSS hides it here.
    const archive = screen.getByLabelText(
      'Download archive of all generated files'
    );

    // Act
    fireEvent.click(archive);

    // Assert
    expect(archive).toBeEnabled();
    expect(mockCreateZip).toHaveBeenCalledWith(
      results,
      'points: {}',
      [],
      false,
      false
    );
  });

  it.each([
    [
      'Select Routed Board Preview',
      'kicad_pcb',
      { pcbs: { board_routed: ROUTED_BOARD } },
    ],
    ['Select DSN Preview', 'dsn', { pcbDsns: { board: '(pcb board.dsn)' } }],
  ])(
    'falls back to demo.svg when the previewed routed file is deleted (%s)',
    (button, extension, routedResults) => {
      // Arrange
      const context = {
        ...autoroutingContext,
        autorouting: true,
      };
      (useConfigContext as Mock).mockReturnValue({
        ...context,
        results: { demo: { svg: '<svg>demo</svg>' }, ...routedResults },
      });
      const { rerender } = render(<Ergogen />);
      fireEvent.click(screen.getByRole('button', { name: button }));
      const previewed = screen.getByRole('img', {
        name: `Preview of ${extension}`,
      });
      expect(previewed).not.toHaveTextContent('demo');

      // Act
      (useConfigContext as Mock).mockReturnValue({
        ...context,
        results: { demo: { svg: '<svg>demo</svg>' }, pcbs: {} },
        resultsVersion: 2,
      });
      rerender(<Ergogen />);

      // Assert
      expect(
        screen.getByRole('img', { name: 'Preview of svg' })
      ).toHaveTextContent('<svg>demo</svg>');
    }
  );

  it('shows the new routed board in an open preview after it routes again', () => {
    // Arrange
    const context = {
      ...autoroutingContext,
      autorouting: true,
    };
    (useConfigContext as Mock).mockReturnValue({
      ...context,
      results: { pcbs: { board_routed: ROUTED_BOARD } },
    });
    const { rerender } = render(<Ergogen />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Select Routed Board Preview' })
    );

    // Act
    (useConfigContext as Mock).mockReturnValue({
      ...context,
      results: { pcbs: { board_routed: '(kicad_pcb (rerouted))' } },
    });
    rerender(<Ergogen />);

    // Assert
    expect(
      screen.getByRole('img', { name: 'Preview of kicad_pcb' })
    ).toHaveTextContent('(kicad_pcb (rerouted))');
  });
});
