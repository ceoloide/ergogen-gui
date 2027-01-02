import { assert, type Mock } from 'vitest';
import React from 'react';
import { act, render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Ergogen from './Ergogen';
import { updateRealtimeConfigInput } from '../features/configurations/configsStore';
import * as generationStore from '../features/generation/generationStore';
import { setInjections } from '../features/injections/injectionStore';
import { getNotifications } from '../shared/notifications/notificationStore';
import { saveStoredConfigs } from '../features/configurations/configStorage';
import { INJECTIONS_STORAGE_KEY } from '../shared/storage/keys';
import { setPanels } from '../shared/panels/panelStore';
import {
  connectRouting,
  getRouting,
  startAutoroute,
} from '../features/autorouting/routingStore';
import { getSetting, setSetting } from '../features/settings/settingsStore';
import { useHotkeys } from 'react-hotkeys-hook';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../shared/lib/jlcpcbRules';
import { BOARD, createFakeAutorouter } from '../../tests/fakeAutorouter';
import { showGeneration } from '../../tests/fakeGeneration';

vi.mock('react-router-dom', async (importOriginal) => ({
  // The stores load SideNavigation, which styles Link, through the entry of the
  // configurations feature.
  ...(await importOriginal<typeof import('react-router-dom')>()),
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: '/' }),
}));

vi.mock('react-hotkeys-hook', () => ({
  useHotkeys: vi.fn(),
}));

// Mock sub-components
vi.mock('../features/editor/ConfigEditor', () => {
  const MockConfigEditor = () => <div data-testid="mock-config-editor" />;
  MockConfigEditor.displayName = 'MockConfigEditor';
  return { default: MockConfigEditor };
});
vi.mock('../features/injections/InjectionEditor', () => {
  const MockInjectionEditor = () => <div data-testid="mock-injection-editor" />;
  MockInjectionEditor.displayName = 'MockInjectionEditor';
  return { default: MockInjectionEditor };
});
vi.mock('../features/downloads/Downloads', () => {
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
vi.mock('../features/injections/Injections', () => {
  const MockInjections = ({ setInjectionToEdit }: any) => (
    <div data-testid="mock-injections">
      <button
        type="button"
        onClick={() =>
          setInjectionToEdit({
            key: 0,
            type: 'footprint',
            name: 'custom_footprint_1',
            content: 'module.exports = {}',
          })
        }
      >
        New Footprint
      </button>
    </div>
  );
  MockInjections.displayName = 'MockInjections';
  return { default: MockInjections };
});
vi.mock('../features/preview/FilePreview', () => {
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
vi.mock('../shared/ui/ResizablePanel', () => {
  const MockResizablePanel = ({ children }: any) => <div>{children}</div>;
  MockResizablePanel.displayName = 'MockResizablePanel';
  return { default: MockResizablePanel };
});

// Mock zip, share, and analytics utils
const mockCreateZip = vi.fn().mockResolvedValue(undefined);
vi.mock('../features/downloads/zip', () => ({
  createZip: (...args: any[]) => mockCreateZip(...args),
}));

const mockCreateShareableUri = vi.fn().mockReturnValue('https://share.link');
vi.mock('../features/sharing/share', () => ({
  createShareableUri: (...args: any[]) => mockCreateShareableUri(...args),
}));

const mockTrackEvent = vi.fn();
vi.mock('../shared/analytics/analytics', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../shared/analytics/analytics')>()),
  trackEvent: (...args: any[]) => mockTrackEvent(...args),
  trackError: vi.fn(),
}));

/** Stores a configuration, which the app opens. */
const saveConfig = () =>
  saveStoredConfigs({
    version: 2,
    activeConfigId: '1',
    configs: [
      {
        id: '1',
        name: 'My Awesome Board',
        config: 'points: {}',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      },
    ],
  });

// The configurations, the injections and the settings are real, and a test can
// store them.
beforeEach(() => {
  saveConfig();
  setInjections([]);
});
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('Ergogen Subheader Buttons', () => {
  beforeEach(() => {
    vi.clearAllMocks();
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
    showGeneration({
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
      true
    );
  });
});

describe('Ergogen panels', () => {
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

describe('Ergogen custom injections', () => {
  it('tries to store a new injection only once when the browser refuses to', () => {
    // Arrange
    setPanels({ showSettings: true });
    render(<Ergogen />);
    let attempts = 0;
    const setItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (
      this: Storage,
      key,
      value
    ) {
      // Storage accepts the 11th write, so that a retry loop fails this test
      // instead of hanging it.
      if (key === INJECTIONS_STORAGE_KEY && ++attempts <= 10) {
        throw new DOMException('full', 'QuotaExceededError');
      }
      setItem.call(this, key, value);
    });

    // Act
    fireEvent.click(screen.getByRole('button', { name: 'New Footprint' }));

    // Assert
    expect(attempts).toBe(1);
  });
});

describe('Ergogen failures of work that a button starts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows an error when the archive cannot be created', async () => {
    // Arrange
    mockCreateZip.mockRejectedValueOnce(new Error('Out of memory'));
    setPanels({ showConfig: false });
    showGeneration({ results: { canonical: 'canonical_yaml' } });
    render(<Ergogen />);

    // Act
    fireEvent.click(
      screen.getByLabelText('Download archive of all generated files')
    );

    // Assert
    await vi.waitFor(() =>
      expect(getNotifications()).toMatchObject([
        {
          source: 'error',
          message: 'Failed to create the archive: Out of memory',
        },
      ])
    );
  });

  it('shows an error when a generation cannot start', async () => {
    // Arrange
    vi.spyOn(generationStore, 'generateNow').mockRejectedValue(
      new Error('Invalid request')
    );
    render(<Ergogen />);
    const [generateButton] = screen.getAllByRole('button', {
      name: 'Generate configuration',
    });
    assert(generateButton);

    // Act
    fireEvent.click(generateButton);

    // Assert
    await vi.waitFor(() =>
      expect(getNotifications()).toMatchObject([
        { source: 'error', message: 'Failed to generate: Invalid request' },
      ])
    );
  });
});

describe('Ergogen preview_loaded tracking', () => {
  const countPreviewLoadedCalls = () =>
    mockTrackEvent.mock.calls.filter(([name]) => name === 'preview_loaded')
      .length;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fires preview_loaded once when results first become available', () => {
    // Arrange
    const { rerender } = render(<Ergogen />);

    // Act
    showGeneration({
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
    showGeneration({
      results: { demo: { svg: '<svg />' } },
    });
    const { rerender } = render(<Ergogen />);
    expect(countPreviewLoadedCalls()).toBe(1);

    // Act: simulate several auto-generation / STL completion cycles, each
    // producing a new results object for the unchanged preview.
    for (let i = 0; i < 3; i++) {
      showGeneration({
        results: { demo: { svg: `<svg data-run="${i}" />` } },
      });
      rerender(<Ergogen />);
    }

    // Assert
    expect(countPreviewLoadedCalls()).toBe(1);
  });

  it('fires preview_loaded again after results are cleared, e.g. when switching configs', () => {
    // Arrange: a config is loaded and its preview has been tracked.
    showGeneration({
      results: { demo: { svg: '<svg />' } },
    });
    const { rerender } = render(<Ergogen />);
    expect(countPreviewLoadedCalls()).toBe(1);

    // Act: selecting, creating or duplicating a config clears the results
    // before the new config generates, while Ergogen stays mounted.
    showGeneration({
      results: null,
    });
    rerender(<Ergogen />);
    showGeneration({
      results: { demo: { svg: '<svg data-config="2" />' } },
    });
    rerender(<Ergogen />);

    // Assert
    expect(countPreviewLoadedCalls()).toBe(2);
  });
});

describe('Ergogen Privacy settings', () => {
  beforeEach(() => {
    vi.clearAllMocks();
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
    expect(getSetting('sendUsageMetrics')).toBe(true);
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
    expect(metricsSwitch).toBeChecked();
    fireEvent.click(metricsSwitch);

    // Assert
    expect(metricsSwitch).toBeEnabled();
    expect(metricsSwitch).not.toBeChecked();
    expect(getSetting('sendUsageMetrics')).toBe(false);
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
  const demoResults = { demo: { svg: '<svg>demo</svg>' } };

  beforeEach(() => {
    vi.clearAllMocks();
    showGeneration({ results: demoResults });
  });

  it('uses the text in the editor for generate button, hotkey, archive download, and share', () => {
    const generateNow = vi
      .spyOn(generationStore, 'generateNow')
      .mockResolvedValue();
    updateRealtimeConfigInput('points: { realtime: {} }');
    render(<Ergogen />);

    fireEvent.click(screen.getByTestId('generate-button'));
    expect(generateNow).toHaveBeenCalledWith('points: { realtime: {} }', [], {
      pointsonly: false,
      isManual: true,
    });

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
    generateNow.mockClear();
    hotkeyCallback(
      { target: document.body } as unknown as KeyboardEvent,
      {} as never
    );
    expect(generateNow).toHaveBeenCalledWith('points: { realtime: {} }', [], {
      pointsonly: false,
      isManual: true,
    });

    // Hotkey inside Monaco does not double-fire
    generateNow.mockClear();
    hotkeyCallback(
      { target: editorTextarea } as unknown as KeyboardEvent,
      {} as never
    );
    expect(generateNow).not.toHaveBeenCalled();

    // Archive and Share both use realtime input
    act(() => setPanels({ showConfig: false }));
    render(<Ergogen />);
    const [downloadButton] = screen.getAllByTestId(
      'mobile-download-outputs-button'
    );
    assert(downloadButton);
    fireEvent.click(downloadButton);
    expect(mockCreateZip).toHaveBeenCalledWith(
      demoResults,
      'points: { realtime: {} }',
      [],
      false,
      true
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
    showGeneration({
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
    showGeneration({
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
    showGeneration({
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

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('offers autorouting as an experimental setting, off, without its rules', () => {
    // Arrange
    setPanels({ showSettings: true });
    render(<Ergogen />);
    const checkbox = screen.getByRole('checkbox', {
      name: 'Enable autorouting (experimental)',
    });
    expect(
      screen.getByRole('heading', { name: 'Experimental' })
    ).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
    expect(
      screen.queryByRole('button', { name: 'Reset to JLCPCB Defaults' })
    ).not.toBeInTheDocument();

    // Act
    fireEvent.click(checkbox);

    // Assert
    expect(checkbox).toBeChecked();
    expect(getSetting('autorouting')).toBe(true);
  });

  it('shows the autorouting rules while autorouting is on, and resets them', () => {
    // Arrange
    setSetting('autorouting', true);
    setSetting('autoroutingSettings', {
      ...DEFAULT_AUTOROUTING_SETTINGS,
      trackWidthMm: 0.25,
    });
    setPanels({ showSettings: true });
    render(<Ergogen />);
    expect(screen.getByLabelText('Track width')).toHaveDisplayValue('0.25');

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
    expect(getSetting('autoroutingSettings')).toEqual(
      DEFAULT_AUTOROUTING_SETTINGS
    );
    expect(
      screen.queryByText(/PCBs to route come only from Generate/)
    ).not.toBeInTheDocument();
  });

  it('says where PCBs come from while Auto-generate PCB & 3D is off', () => {
    // Act
    setSetting('autorouting', true);
    setSetting('autoGen3D', false);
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
    showGeneration({
      results,
    });
    setSetting('autorouting', true);
    connectRouting(createFakeAutorouter().factory);
    startAutoroute('board', { board: BOARD });
    setPanels({ showConfig: false });
    render(<Ergogen />);
    // Only the phone layout shows this button, so CSS hides it here.
    const archive = screen.getByLabelText(
      'Download archive of all generated files'
    );

    // Act
    fireEvent.click(archive);

    // Assert
    expect(getRouting().routingJobs.board_routed?.state).toBe('routing');
    expect(archive).toBeEnabled();
    expect(mockCreateZip).toHaveBeenCalledWith(
      results,
      'points: {}',
      [],
      false,
      true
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
      setSetting('autorouting', true);
      showGeneration({
        results: { demo: { svg: '<svg>demo</svg>' }, ...routedResults },
      });
      const { rerender } = render(<Ergogen />);
      fireEvent.click(screen.getByRole('button', { name: button }));
      const previewed = screen.getByRole('img', {
        name: `Preview of ${extension}`,
      });
      expect(previewed).not.toHaveTextContent('demo');

      // Act
      showGeneration({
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
    setSetting('autorouting', true);
    showGeneration({
      results: { pcbs: { board_routed: ROUTED_BOARD } },
    });
    const { rerender } = render(<Ergogen />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Select Routed Board Preview' })
    );

    // Act
    showGeneration({
      results: { pcbs: { board_routed: '(kicad_pcb (rerouted))' } },
    });
    rerender(<Ergogen />);

    // Assert
    expect(
      screen.getByRole('img', { name: 'Preview of kicad_pcb' })
    ).toHaveTextContent('(kicad_pcb (rerouted))');
  });
});
