import { act, fireEvent, render, screen, within } from '@testing-library/react';
import type { ComponentProps } from 'react';
import {
  mergeRoutedPcbs,
  type RoutedEntry,
  type RoutingJob,
} from '../utils/autorouting';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  serializeAutoroutingSettings,
} from '../utils/jlcpcbRules';
import { dispatchConfigs } from '../configs/configsStore';
import { initialRoutingState } from '../routing/routingReducer';
import * as routingStore from '../routing/routingStore';
import { setSetting } from '../settings/settingsStore';

// Mock the worker factory to prevent worker creation in tests
vi.mock('../workers/workerFactory', () => ({
  createErgogenWorker: () => ({
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: (_e: any) => {},
  }),
  createJscadWorker: () => ({
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: (_e: any) => {},
  }),
  createAutorouterWorker: () => null,
}));

// Wrap each DownloadRow in an element that names its file and extension
vi.mock('../atoms/DownloadRow', async (importOriginal) => {
  const { default: DownloadRow } =
    await importOriginal<typeof import('../atoms/DownloadRow')>();
  return {
    default: function MockDownloadRow(
      props: ComponentProps<typeof DownloadRow>
    ) {
      const { 'data-testid': dataTestId, ...rowProps } = props;
      return (
        <div
          role="listitem"
          aria-label={`${props.fileName}.${props.extension}`}
          data-testid={dataTestId}
          data-extension={props.extension}
        >
          <DownloadRow {...rowProps} />
        </div>
      );
    },
  };
});

// Mock useConfigContext
const mockState = vi.hoisted(() => ({ mockContext: null as any }));
vi.mock('../context/ConfigContext', async () => {
  const original = await vi.importActual<
    typeof import('../context/ConfigContext')
  >('../context/ConfigContext');
  return {
    ...original,
    useConfigContext: () => mockState.mockContext,
  };
});

import Downloads from './Downloads';

describe('Downloads', () => {
  const mockSetPreview = vi.fn();
  const mockResults = {
    demo: undefined,
    canonical: {},
    points: {},
    units: {},
    outlines: {},
    cases: {
      testCase: {
        jscad: 'mock jscad code',
        stl: 'mock stl content',
      },
    },
    pcbs: {},
  };

  afterEach(() => localStorage.clear());

  /** A context with `results`. Also changes the settings to the ones given. */
  const createMockContext = (
    debug: boolean,
    stlPreview: boolean,
    results: any = mockResults,
    { kicanvasPreview = false, autorouting = false } = {}
  ) => {
    act(() => {
      setSetting('debug', debug);
      setSetting('stlPreview', stlPreview);
      setSetting('kicanvasPreview', kicanvasPreview);
      setSetting('autorouting', autorouting);
    });
    return {
      setConfigInput: vi.fn(),
      injectionInput: undefined,
      setInjectionInput: vi.fn(),
      processInput: vi.fn(),
      generateNow: vi.fn(),
      error: null,
      setError: vi.fn(),
      clearError: vi.fn(),
      deprecationWarning: null,
      clearWarning: vi.fn(),
      results,
      hasRawResults: true,
      resultsVersion: 1,
      setResultsVersion: vi.fn(),
      isGenerating: false,
      routedExposedNames: {},
    };
  };

  describe('JSCAD filtering based on stlPreview and debug', () => {
    beforeEach(() => {
      mockSetPreview.mockClear();
    });

    it('should hide JSCAD files when stlPreview is true and debug is false', () => {
      // Arrange
      mockState.mockContext = createMockContext(false, true);

      // Act
      render(
        <Downloads
          setPreview={mockSetPreview}
          previewKey=""
          data-testid="downloads"
        />
      );

      // Assert
      const allElements = screen.queryAllByTestId('downloads-testCase');

      // Only STL should be present, JSCAD should be filtered out
      expect(allElements).toHaveLength(1);
      expect(allElements[0]?.getAttribute('data-extension')).toBe('stl');
    });

    it('should show JSCAD files when stlPreview is false and debug is false', () => {
      // Arrange
      mockState.mockContext = createMockContext(false, false);

      // Act
      render(
        <Downloads
          setPreview={mockSetPreview}
          previewKey=""
          data-testid="downloads"
        />
      );

      // Assert
      const jscadElement = screen.getByTestId('downloads-testCase');

      // JSCAD should be present
      expect(jscadElement).toBeInTheDocument();
      expect(jscadElement?.getAttribute('data-extension')).toBe('jscad');

      // STL should not be present (stlPreview is false)
      const allElements = screen.queryAllByTestId('downloads-testCase');
      expect(allElements).toHaveLength(1);
    });

    it('should show JSCAD files when stlPreview is true and debug is true', () => {
      // Arrange
      mockState.mockContext = createMockContext(true, true);

      // Act
      render(
        <Downloads
          setPreview={mockSetPreview}
          previewKey=""
          data-testid="downloads"
        />
      );

      // Assert
      const allElements = screen.getAllByTestId('downloads-testCase');

      // Both JSCAD and STL should be present
      expect(allElements).toHaveLength(2);
      expect(allElements[0]?.getAttribute('data-extension')).toBe('jscad');
      expect(allElements[1]?.getAttribute('data-extension')).toBe('stl');
    });

    it('should show JSCAD files when stlPreview is false and debug is true', () => {
      // Arrange
      mockState.mockContext = createMockContext(true, false);

      // Act
      render(
        <Downloads
          setPreview={mockSetPreview}
          previewKey=""
          data-testid="downloads"
        />
      );

      // Assert
      const jscadElement = screen.getByTestId('downloads-testCase');

      // JSCAD should be present
      expect(jscadElement).toBeInTheDocument();
      expect(jscadElement?.getAttribute('data-extension')).toBe('jscad');

      // STL should not be present (stlPreview is false)
      const allElements = screen.queryAllByTestId('downloads-testCase');
      expect(allElements).toHaveLength(1);
    });
    it('should render No outputs placeholder when results is null/empty', () => {
      // Arrange
      mockState.mockContext = createMockContext(false, false, null);

      // Act
      render(
        <Downloads
          setPreview={mockSetPreview}
          previewKey=""
          data-testid="downloads"
        />
      );

      // Assert
      expect(screen.getByText('No outputs')).toBeInTheDocument();
    });
  });

  describe('autorouting', () => {
    const BOARD = '(kicad_pcb (version 20240108) (net 1 "GND"))';
    const CHANGED_BOARD = '(kicad_pcb (version 20240108) (net 1 "VCC"))';
    const KICAD5_BOARD = '(kicad_pcb (version 20171130))';
    const ROUTED_BOARD = '(kicad_pcb (version 20240108) (segment))';
    const SETTINGS_KEY = serializeAutoroutingSettings(
      DEFAULT_AUTOROUTING_SETTINGS
    );

    const entry = (overrides: Partial<RoutedEntry> = {}): RoutedEntry => ({
      sourceName: 'board',
      routedName: 'board_routed',
      pcb: ROUTED_BOARD,
      dsn: '(pcb board.dsn)',
      ses: '(session board.ses)',
      sourcePcb: BOARD,
      settingsKey: SETTINGS_KEY,
      status: 'complete',
      unrouted: 0,
      stoppedBy: 'converged',
      durationMs: 1000,
      ...overrides,
    });

    const job = (overrides: Partial<RoutingJob> = {}): RoutingJob => ({
      sourceName: 'board',
      routedName: 'board_routed',
      sourcePcb: BOARD,
      settings: DEFAULT_AUTOROUTING_SETTINGS,
      settingsKey: SETTINGS_KEY,
      state: 'queued',
      ...overrides,
    });

    beforeEach(() => {
      vi.spyOn(routingStore, 'startAutoroute').mockReturnValue();
      vi.spyOn(routingStore, 'cancelAutoroute').mockReturnValue();
      vi.spyOn(routingStore, 'deleteRoutedPcb').mockReturnValue();
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    /**
     * A context with autorouting on, whose results merge `routedPcbs` like the
     * real one. Also gives the routing store the boards and the jobs.
     */
    const routingContext = ({
      pcbs,
      routedPcbs = {},
      routingJobs = {},
      debug = false,
      autorouting = true,
    }: {
      pcbs: Record<string, string>;
      routedPcbs?: Record<string, RoutedEntry>;
      routingJobs?: Record<string, RoutingJob>;
      debug?: boolean;
      autorouting?: boolean;
    }) => {
      const { results, routedExposedNames } = mergeRoutedPcbs(
        { pcbs },
        routedPcbs
      );
      vi.spyOn(routingStore, 'getRouting').mockReturnValue({
        ...initialRoutingState,
        routedPcbs,
        routingJobs,
      });
      return {
        ...createMockContext(debug, false, results, {
          kicanvasPreview: true,
          autorouting,
        }),
        routedExposedNames,
      };
    };

    const renderDownloads = () =>
      render(<Downloads setPreview={mockSetPreview} previewKey="" />);

    const rowNames = () =>
      screen
        .getAllByRole('listitem')
        .map((row) => row.getAttribute('aria-label'));

    const row = (name: string) =>
      within(screen.getByRole('listitem', { name }));

    it('shows the PCB rows of today, with no Autoroute button, while autorouting is off', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: BOARD },
        autorouting: false,
      });

      // Act
      renderDownloads();

      // Assert
      expect(rowNames()).toEqual(['board.kicad_pcb']);
      expect(screen.queryAllByRole('button')).toEqual([]);
    });

    it('keeps the points demo and an outline named demo as two rows while Debug turns on and off, with autorouting off', () => {
      // Arrange
      const drawing = (name: string) => ({
        dxf: `${name} dxf`,
        svg: `<svg>${name}</svg>`,
      });
      const results = {
        demo: drawing('points demo'),
        canonical: {},
        points: {},
        units: {},
        outlines: { demo: drawing('demo outline'), board: drawing('board') },
      };
      mockState.mockContext = createMockContext(false, false, results);
      const { rerender } = renderDownloads();
      const withDebug = (debug: boolean) => {
        mockState.mockContext = createMockContext(debug, false, results);
        rerender(<Downloads setPreview={mockSetPreview} previewKey="" />);
        return rowNames();
      };
      mockSetPreview.mockClear();

      // Act
      const debugOn = withDebug(true);
      const debugOff = withDebug(false);
      for (const demoRow of screen.getAllByRole('listitem', {
        name: 'demo.dxf',
      })) {
        fireEvent.click(within(demoRow).getByText('demo.dxf'));
      }

      // Assert
      expect(debugOn).toEqual([
        'raw.txt',
        'canonical.yaml',
        'demo.dxf',
        'points.yaml',
        'units.yaml',
        'demo.dxf',
        'board.dxf',
      ]);
      expect(debugOff).toEqual(['demo.dxf', 'demo.dxf', 'board.dxf']);
      expect(mockSetPreview.mock.calls).toEqual([
        [
          {
            key: 'demo.svg',
            extension: 'svg',
            content: '<svg>points demo</svg>',
          },
        ],
        [
          {
            key: 'outlines.demo.svg',
            extension: 'svg',
            content: '<svg>demo outline</svg>',
          },
        ],
      ]);
    });

    it('routes a KiCad 8 board from its Autoroute button', () => {
      // Arrange
      mockState.mockContext = routingContext({ pcbs: { board: BOARD } });
      renderDownloads();

      // Act
      fireEvent.click(
        screen.getByRole('button', { name: 'Autoroute board.kicad_pcb' })
      );

      // Assert
      expect(routingStore.startAutoroute).toHaveBeenCalledWith('board', {
        board: BOARD,
      });
    });

    it('gives no Autoroute button to debug boards or boards named _routed, and disables it for KiCad 5', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { _debug: BOARD, old: KICAD5_BOARD, copy_routed: BOARD },
        debug: true,
      });

      // Act
      renderDownloads();

      // Assert
      expect(row('_debug.kicad_pcb').queryAllByRole('button')).toEqual([]);
      expect(row('copy_routed.kicad_pcb').queryAllByRole('button')).toEqual([]);
      const old = row('old.kicad_pcb').getByRole('button', {
        name: 'Autoroute old.kicad_pcb',
      });
      expect(old).toBeDisabled();
      expect(old).toHaveAccessibleDescription('Requires the kicad8 template');
    });

    it('shows a pending row right after its source at once, which Cancel cancels', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: BOARD, other: CHANGED_BOARD },
        routingJobs: { board_routed: job() },
      });
      renderDownloads();

      // Act
      fireEvent.click(
        screen.getByRole('button', {
          name: 'Cancel autorouting board_routed.kicad_pcb',
        })
      );

      // Assert
      expect(rowNames()).toEqual([
        'board.kicad_pcb',
        'board_routed.kicad_pcb',
        'other.kicad_pcb',
      ]);
      expect(row('board_routed.kicad_pcb').getByText('Queued')).toBeVisible();
      expect(
        row('board_routed.kicad_pcb').getByLabelText(
          'Routing board_routed.kicad_pcb'
        )
      ).toBeVisible();
      expect(routingStore.cancelAutoroute).toHaveBeenCalledWith('board_routed');
      const autoroute = screen.getByRole('button', {
        name: 'Autoroute board.kicad_pcb',
      });
      expect(autoroute).toBeDisabled();
      expect(autoroute).toHaveAttribute('aria-busy', 'true');
    });

    it('shows how many nets are routed, and puts a job whose source is gone last', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { other: CHANGED_BOARD },
        routingJobs: {
          board_routed: job({ state: 'routing', netsRouted: 1, netsTotal: 2 }),
        },
      });

      // Act
      renderDownloads();

      // Assert
      expect(rowNames()).toEqual(['other.kicad_pcb', 'board_routed.kicad_pcb']);
      expect(row('board_routed.kicad_pcb').getByText('1/2 nets')).toBeVisible();
    });

    it.each<[string, Partial<RoutingJob>, string]>([
      ['a queued job', { state: 'queued' }, 'Queued'],
      ['a job before its first progress', { state: 'routing' }, 'Routing'],
      [
        'the preparation',
        { phase: 'prepare', pass: 0, conflicts: 0, netsRouted: 0 },
        'Preparing',
      ],
      [
        'the first pass',
        { phase: 'route', pass: 1, conflicts: 0, netsRouted: 12 },
        '12/65 nets',
      ],
      [
        'a later pass with conflicts',
        { phase: 'route', pass: 3, conflicts: 4, netsRouted: 65 },
        'Pass 3 · 4 conflicts',
      ],
      [
        'a later pass with one conflict',
        { phase: 'route', pass: 4, conflicts: 1, netsRouted: 65 },
        'Pass 4 · 1 conflict',
      ],
      [
        'a later pass without conflicts',
        { phase: 'route', pass: 5, conflicts: 0, netsRouted: 65 },
        'Pass 5 · no conflicts',
      ],
      [
        'a later pass with nets still unrouted',
        { phase: 'route', pass: 2, conflicts: 7, netsRouted: 63 },
        'Pass 2 · 7 conflicts · 63/65 nets',
      ],
      [
        'the finalization',
        { phase: 'finalize', pass: 6, conflicts: 0, netsRouted: 65 },
        'Finalizing',
      ],
    ])('labels %s', (_case, progress, label) => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: BOARD },
        routingJobs: {
          board_routed: job({
            state: 'routing',
            ...(progress.phase && { netsTotal: 65 }),
            ...progress,
          }),
        },
      });

      // Act
      renderDownloads();

      // Assert
      expect(row('board_routed.kicad_pcb').getByText(label)).toBeVisible();
    });

    it('shows a fresh routed board after its source, and still lets the source route again', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: BOARD },
        routedPcbs: { board_routed: entry() },
      });

      // Act
      renderDownloads();

      // Assert
      expect(rowNames()).toEqual(['board.kicad_pcb', 'board_routed.kicad_pcb']);
      expect(
        screen.getByRole('button', { name: 'Autoroute board.kicad_pcb' })
      ).toBeEnabled();
      expect(
        screen.getByRole('button', { name: 'Delete board_routed.kicad_pcb' })
      ).toBeEnabled();
      expect(screen.queryByRole('button', { name: /out of date/ })).toBeNull();
      expect(
        screen.getByLabelText('Download board_routed.kicad_pcb')
      ).toBeVisible();
    });

    it.each<[string, string, string]>([
      ['its source board changed', CHANGED_BOARD, SETTINGS_KEY],
      ['the settings changed', BOARD, 'older settings'],
    ])(
      'marks a routed board stale when %s, and routes it again from Refresh',
      (_why, board, settingsKey) => {
        // Arrange
        mockState.mockContext = routingContext({
          pcbs: { board },
          routedPcbs: { board_routed: entry({ settingsKey }) },
        });
        renderDownloads();

        // Act
        fireEvent.click(
          screen.getByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
        );

        // Assert
        expect(
          screen.getByRole('button', { name: 'Delete board_routed.kicad_pcb' })
        ).toBeEnabled();
        expect(routingStore.startAutoroute).toHaveBeenCalledWith('board', {
          board,
        });
        expect(
          screen.getByRole('button', {
            name: 'Why board_routed.kicad_pcb is out of date',
          })
        ).toHaveAccessibleDescription(/Refresh it to route the current board/);
      }
    );

    it('keeps a board current after a comment edit until the generated PCB changes', () => {
      const context = (board: string) =>
        routingContext({
          pcbs: { board },
          routedPcbs: { board_routed: entry() },
        });
      mockState.mockContext = context(BOARD);
      const view = renderDownloads();
      const warning = () =>
        screen.queryByRole('button', { name: /out of date/ });

      act(() => {
        dispatchConfigs({
          type: 'setConfigInput',
          config: '# another comment',
        });
      });
      expect(warning()).toBeNull();

      mockState.mockContext = context(CHANGED_BOARD);
      view.rerender(<Downloads setPreview={mockSetPreview} previewKey="" />);
      expect(warning()).toBeVisible();
      expect(warning()).toHaveTextContent('warning');
    });

    it('waits for PCB generation before offering Refresh or declaring an orphan', () => {
      mockState.mockContext = {
        ...routingContext({ pcbs: {}, routedPcbs: { board_routed: entry() } }),
        hasRawResults: false,
      };
      renderDownloads();
      expect(screen.queryByRole('button', { name: /out of date/ })).toBeNull();

      act(() =>
        setSetting('autoroutingSettings', {
          ...DEFAULT_AUTOROUTING_SETTINGS,
          seed: 123,
        })
      );

      expect(screen.getByRole('button', { name: /out of date/ })).toBeVisible();
      expect(screen.queryByRole('button', { name: /Refresh/ })).toBeNull();
      expect(screen.getByRole('button', { name: /Delete/ })).toBeEnabled();
    });

    it('marks a routed board whose source is gone orphaned, which only Delete removes', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { other: CHANGED_BOARD },
        routedPcbs: { board_routed: entry() },
      });
      renderDownloads();

      // Act
      fireEvent.click(
        screen.getByRole('button', { name: 'Delete board_routed.kicad_pcb' })
      );

      // Assert
      expect(routingStore.deleteRoutedPcb).toHaveBeenCalledWith('board_routed');
      expect(
        screen.queryByRole('button', { name: 'Refresh board_routed.kicad_pcb' })
      ).not.toBeInTheDocument();
      expect(rowNames()).toEqual(['other.kicad_pcb', 'board_routed.kicad_pcb']);
    });

    it('shows a routed board that routes again as pending, with no second row', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: BOARD },
        routedPcbs: { board_routed: entry() },
        routingJobs: { board_routed: job({ state: 'routing' }) },
      });

      // Act
      renderDownloads();

      // Assert
      expect(rowNames()).toEqual(['board.kicad_pcb', 'board_routed.kicad_pcb']);
      expect(row('board_routed.kicad_pcb').getByText('Routing')).toBeVisible();
      expect(
        screen.getByRole('button', {
          name: 'Cancel autorouting board_routed.kicad_pcb',
        })
      ).toBeEnabled();
    });

    it('shows the DSN and the SES after the routed board only with Debug on, subdued with it', () => {
      // Arrange
      const context = {
        pcbs: { board: CHANGED_BOARD },
        routedPcbs: { board_routed: entry() },
      };
      mockState.mockContext = routingContext({ ...context, debug: false });
      const { unmount } = renderDownloads();
      const withoutDebug = rowNames();
      unmount();
      mockState.mockContext = routingContext({ ...context, debug: true });

      // Act
      renderDownloads();
      fireEvent.click(row('board.dsn').getByText('board.dsn'));

      // Assert
      expect(withoutDebug).toEqual([
        'board.kicad_pcb',
        'board_routed.kicad_pcb',
      ]);
      expect(rowNames()).toEqual([
        'board.kicad_pcb',
        'board_routed.kicad_pcb',
        'board.dsn',
        'board.ses',
      ]);
      expect(mockSetPreview).toHaveBeenCalledWith({
        key: 'pcbDsns.board',
        extension: 'dsn',
        content: '(pcb board.dsn)',
      });
      expect(
        row('board.ses').getByRole('button', {
          name: 'Why board.ses is out of date',
        })
      ).toBeVisible();
    });

    it('names a routed board after the name it shows under, and acts on its routed name', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { board: CHANGED_BOARD, board_routed: BOARD },
        routedPcbs: { board_routed: entry() },
      });
      renderDownloads();

      // Act
      fireEvent.click(
        screen.getByRole('button', {
          name: 'Refresh board_routed_2.kicad_pcb',
        })
      );

      // Assert
      expect(rowNames()).toEqual([
        'board.kicad_pcb',
        'board_routed_2.kicad_pcb',
        'board_routed.kicad_pcb',
      ]);
      expect(routingStore.startAutoroute).toHaveBeenCalledWith('board', {
        board: CHANGED_BOARD,
        board_routed: BOARD,
      });
    });

    it('keeps a pending board apart from a generated board of the same name, and turns it into the routed board in place', () => {
      // Arrange
      const pcbs = { board: BOARD, board_routed: CHANGED_BOARD };
      mockState.mockContext = routingContext({
        pcbs,
        routingJobs: { board_routed: job({ state: 'routing' }) },
      });
      const { rerender } = renderDownloads();
      const whileRouting = rowNames();
      const sameNameRows = screen.getAllByRole('listitem', {
        name: 'board_routed.kicad_pcb',
      });
      const [pendingRow, generatedRow] = sameNameRows;
      const routingWhileRouting = sameNameRows.map(
        (sameNameRow) => within(sameNameRow).queryByText('Routing') !== null
      );

      // Act
      mockState.mockContext = routingContext({
        pcbs,
        routedPcbs: { board_routed: entry() },
      });
      rerender(<Downloads setPreview={mockSetPreview} previewKey="" />);

      // Assert
      expect(whileRouting).toEqual([
        'board.kicad_pcb',
        'board_routed.kicad_pcb',
        'board_routed.kicad_pcb',
      ]);
      expect(routingWhileRouting).toEqual([true, false]);
      expect(rowNames()).toEqual([
        'board.kicad_pcb',
        'board_routed_2.kicad_pcb',
        'board_routed.kicad_pcb',
      ]);
      expect(
        screen.getByRole('listitem', { name: 'board_routed_2.kicad_pcb' })
      ).toBe(pendingRow);
      expect(
        screen.getByRole('listitem', { name: 'board_routed.kicad_pcb' })
      ).toBe(generatedRow);
      expect(screen.queryByText('Routing')).toBeNull();
    });

    it('keeps a row for each job even if two jobs ever name the same routed board', () => {
      // Arrange
      mockState.mockContext = routingContext({
        pcbs: { other: CHANGED_BOARD },
        routingJobs: {
          first: job({ state: 'routing' }),
          second: job({ state: 'queued' }),
        },
      });
      const { rerender } = renderDownloads();
      const withBothJobs = rowNames();

      // Act
      mockState.mockContext = routingContext({
        pcbs: {},
        routingJobs: { second: job({ state: 'queued' }) },
      });
      rerender(<Downloads setPreview={mockSetPreview} previewKey="" />);

      // Assert
      expect(withBothJobs).toEqual([
        'other.kicad_pcb',
        'board_routed.kicad_pcb',
        'board_routed.kicad_pcb',
      ]);
      expect(rowNames()).toEqual(['board_routed.kicad_pcb']);
      expect(screen.getByText('Queued')).toBeVisible();
      expect(screen.queryByText('Routing')).toBeNull();
    });
  });
});
