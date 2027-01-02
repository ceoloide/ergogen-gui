// @vitest-environment node
import type { Mock } from 'vitest';
import JSZip from 'jszip';
import * as download from '../utils/download';
import { exportConfigsProgressively } from './bulkExport';
import type { RoutedEntry } from '../features/autorouting/autorouting';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  serializeAutoroutingSettings,
} from '../utils/jlcpcbRules';
import type {
  AutorouterWorkerRequest,
  AutorouterWorkerResponse,
} from '../features/autorouting/autorouter.worker.types';
import * as autorouterWorkerFactory from '../features/autorouting/autorouterWorkerFactory';
vi.mock('jszip', () => ({
  default: vi.fn(),
}));
// These tests run in Node.js, which has no page to click a download link in.
const downloadBlob = vi
  .spyOn(download, 'downloadBlob')
  .mockImplementation(() => {});
const mockCreateErgogenWorker = vi.fn<() => Worker | null>(() => null);
const mockCreateJscadWorker = vi.fn<() => Worker | null>(() => null);
const mockCreateAutorouterWorker = vi.spyOn(
  autorouterWorkerFactory,
  'createAutorouterWorker'
);
vi.mock('../features/generation/workerFactory', () => ({
  createErgogenWorker: () => mockCreateErgogenWorker(),
  createJscadWorker: () => mockCreateJscadWorker(),
}));

// Mock Blob since it might not be available in the test environment as expected
if (typeof Blob === 'undefined') {
  (global as any).Blob = class MockBlob {
    constructor(public parts: any[]) {}
  };
}

// bulkExport.browser.test.ts exports with the real workers. These tests decide
// when a worker answers, or need none.
describe('exportConfigsProgressively', () => {
  let mockZip: any;
  let mockFolders: Record<string, any>;

  const createMockFolder = () => {
    const folder: any = {
      file: vi.fn().mockReturnThis(),
      folder: vi.fn(),
    };
    folder.folder.mockImplementation((name: string) => {
      if (!mockFolders[name]) {
        mockFolders[name] = createMockFolder();
      }
      return mockFolders[name];
    });
    return folder;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockFolders = {};
    mockZip = {
      file: vi.fn().mockReturnThis(),
      folder: vi.fn().mockImplementation((name: string) => {
        if (!mockFolders[name]) {
          mockFolders[name] = createMockFolder();
        }
        return mockFolders[name];
      }),
      generateAsync: vi
        .fn()
        .mockResolvedValue(new Blob(['mock progressive zip'])),
    };
    (JSZip as unknown as Mock).mockImplementation(function () {
      return mockZip;
    });
    mockCreateErgogenWorker.mockReset().mockReturnValue(null);
    mockCreateJscadWorker.mockReset().mockReturnValue(null);
    mockCreateAutorouterWorker.mockReset().mockReturnValue(null);
  });

  it('returns failedCount when full-compilation configs fail and write error.txt', async () => {
    // Arrange: createErgogenWorker returns null, causing each config compilation to fail
    const configs = [
      { name: 'Broken One', config: 'invalid: [' },
      { name: 'Broken Two', config: 'invalid: {' },
    ];

    // Act
    const summary = await exportConfigsProgressively(
      configs,
      [],
      false,
      false,
      false, // onlyConfigs = false -> compiles each config
      vi.fn(),
      () => false
    );

    // Assert
    expect(summary).toEqual({ succeededCount: 0, failedCount: 2 });
    expect(mockFolders['Broken One'].file).toHaveBeenCalledWith(
      'error.txt',
      expect.stringContaining('Compilation failed:')
    );
  });

  it('includes configs in root and packages injections in configs-only mode', async () => {
    const configs = [
      { name: 'Ergonomic Board', config: 'points: {}' },
      { name: 'Keyboard/Alpha', config: 'points: { alpha: true }' },
    ];
    const injections = [
      ['footprint', 'deep/foot', 'foot-content'],
      ['outline', 'out-1', 'outline-content'],
      ['template', 'temp-1', 'template-content'],
    ];

    const summary = await exportConfigsProgressively(
      configs,
      injections,
      false,
      false,
      true,
      vi.fn(),
      () => false
    );

    expect(summary).toEqual({ succeededCount: 2, failedCount: 0 });
    expect(mockZip.file).toHaveBeenCalledWith(
      'Ergonomic Board.yaml',
      'points: {}'
    );
    expect(mockZip.file).toHaveBeenCalledWith(
      'Keyboard_Alpha.yaml',
      'points: { alpha: true }'
    );

    expect(mockZip.folder).toHaveBeenCalledWith('footprints');
    expect(mockFolders['footprints'].folder).toHaveBeenCalledWith('deep');
    expect(mockFolders['deep'].file).toHaveBeenCalledWith(
      'foot.js',
      'foot-content'
    );
    expect(mockFolders['outlines'].file).toHaveBeenCalledWith(
      'out-1.js',
      'outline-content'
    );
    expect(mockFolders['templates'].file).toHaveBeenCalledWith(
      'temp-1.js',
      'template-content'
    );
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringMatching(/^ergogen-config-all-\d{4}-\d{2}-\d{2}\.zip$/)
    );
  });

  describe('when a worker fails', () => {
    /** Stops each wait for a worker when the test aborts the controller. */
    const controlTimeout = () => {
      const timer = new AbortController();
      const timeout = vi
        .spyOn(AbortSignal, 'timeout')
        .mockReturnValue(timer.signal);
      onTestFinished(() => timeout.mockRestore());
      return { timer, timeout };
    };

    /** A worker that gets each request and does only what `act` does. */
    const fakeWorker = (act: (worker: any, request: any) => void) => {
      const worker: any = { onmessage: null, onerror: null };
      worker.terminate = vi.fn();
      worker.postMessage = vi.fn((request: any) =>
        queueMicrotask(() => act(worker, request))
      );
      return worker;
    };

    const silenceConsole = () => {
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      onTestFinished(() => consoleError.mockRestore());
      return consoleError;
    };

    const exportCase = (signal?: AbortSignal) =>
      exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        true, // stlPreview
        false,
        vi.fn(),
        () => false,
        signal ? { signal } : {}
      );

    it.each<{
      failure: string;
      act: (worker: any, timer: AbortController) => void;
      code: string;
      detail: string;
    }>([
      {
        failure: 'does not answer in time',
        act: (_worker, timer) => timer.abort(),
        code: 'GENERATION_WORKER_TIMEOUT',
        detail: 'Compilation timed out',
      },
      {
        failure: 'crashes',
        act: (worker) => worker.onerror({ message: 'Out of memory' }),
        code: 'GENERATION_WORKER_FAILED',
        detail: 'Out of memory',
      },
      {
        failure: 'fails outside of a request',
        act: (worker) =>
          worker.onmessage({
            data: {
              type: 'error',
              error: 'Bad start',
              code: 'GENERATION_WORKER_FAILED',
            },
          }),
        code: 'GENERATION_WORKER_FAILED',
        detail: 'Bad start',
      },
    ])(
      'reports $code when the Ergogen worker $failure',
      async ({ act, code, detail }) => {
        // Arrange
        const { timer, timeout } = controlTimeout();
        const consoleError = silenceConsole();
        const worker = fakeWorker((self) => act(self, timer));
        mockCreateErgogenWorker.mockReturnValue(worker);

        // Act
        const summary = await exportCase();

        // Assert
        expect(summary).toEqual({ succeededCount: 0, failedCount: 1 });
        expect(timeout).toHaveBeenCalledExactlyOnceWith(30000);
        expect(mockFolders['Board'].file).toHaveBeenCalledWith(
          'error.txt',
          `Compilation failed: ${detail}`
        );
        expect(consoleError).toHaveBeenCalledExactlyOnceWith(
          expect.stringMatching(new RegExp(`^${code}: `))
        );
        expect(worker.terminate).toHaveBeenCalled();
      }
    );

    /** An Ergogen worker that generates one case, which the export converts. */
    const generateCase = () => {
      const worker = fakeWorker((self, { requestId }) =>
        self.onmessage({
          data: {
            type: 'success',
            requestId,
            results: { cases: { left: { jscad: 'left case' } } },
            warnings: [],
          },
        })
      );
      mockCreateErgogenWorker.mockReturnValue(worker);
      return worker;
    };

    it.each<{
      failure: string;
      act: (worker: any, timer: AbortController, request: any) => void;
      code: string;
      detail: string;
    }>([
      {
        failure: 'does not answer in time',
        act: (_worker, timer) => timer.abort(),
        code: 'STL_CONVERSION_FAILED',
        detail: 'Conversion timed out',
      },
      {
        failure: 'answers with an error',
        act: (worker, _timer, { configVersion }) =>
          worker.onmessage({
            data: { type: 'error', error: 'Bad batch', configVersion },
          }),
        code: 'STL_CONVERSION_FAILED',
        detail: 'Bad batch',
      },
      {
        failure: 'fails outside of a batch',
        act: (worker) =>
          worker.onmessage({ data: { type: 'error', error: 'Bad start' } }),
        code: 'STL_CONVERSION_FAILED',
        detail: 'Bad start',
      },
      {
        failure: 'crashes',
        act: (worker) => worker.onerror({ message: 'Out of memory' }),
        code: 'STL_WORKER_FAILED',
        detail: 'Out of memory',
      },
    ])(
      'reports $code and exports the case without STL when the JSCAD worker $failure',
      async ({ act, code, detail }) => {
        // Arrange
        const { timer, timeout } = controlTimeout();
        const consoleError = silenceConsole();
        generateCase();
        const worker = fakeWorker((self, request) => act(self, timer, request));
        mockCreateJscadWorker.mockReturnValue(worker);

        // Act
        const summary = await exportCase();

        // Assert
        expect(summary).toEqual({ succeededCount: 1, failedCount: 0 });
        expect(timeout.mock.calls).toEqual([[30000], [30000]]);
        const cases = mockFolders['cases'].file;
        expect(cases).toHaveBeenCalledExactlyOnceWith(
          'left.jscad',
          'left case'
        );
        expect(consoleError).toHaveBeenCalledExactlyOnceWith(
          expect.stringMatching(
            new RegExp(`^${code}: [^]*\\nError: ${detail}\\n`)
          )
        );
        expect(worker.terminate).toHaveBeenCalled();
      }
    );

    it('terminates the running JSCAD worker at once when the export is cancelled', async () => {
      // Arrange
      const consoleError = silenceConsole();
      const compiler = generateCase();
      const worker = fakeWorker(() => {});
      mockCreateJscadWorker.mockReturnValue(worker);
      const cancel = new AbortController();
      const exporting = exportCase(cancel.signal);
      await vi.waitFor(() => expect(worker.postMessage).toHaveBeenCalled());
      expect(compiler.terminate).toHaveBeenCalled();
      expect(worker.terminate).not.toHaveBeenCalled();

      // Act
      cancel.abort();

      // Assert
      expect(worker.terminate).toHaveBeenCalled();
      expect(await exporting).toBeUndefined();
      expect(consoleError).not.toHaveBeenCalled();
      expect(downloadBlob).not.toHaveBeenCalled();
    });
  });

  describe('with routed boards', () => {
    const BOARD = '(kicad_pcb (version 20240108) (net 1 "A"))';
    const settingsKey = serializeAutoroutingSettings(
      DEFAULT_AUTOROUTING_SETTINGS
    );
    const routedEntry = (
      overrides: Partial<RoutedEntry> = {}
    ): RoutedEntry => ({
      sourceName: 'board',
      routedName: 'board_routed',
      pcb: '(kicad_pcb (segment))',
      dsn: '(pcb board)',
      ses: '(session board)',
      sourcePcb: BOARD,
      settingsKey,
      status: 'complete',
      unrouted: 0,
      stoppedBy: 'converged',
      durationMs: 1000,
      ...overrides,
    });

    /** Ergogen workers that generate the board `BOARD` for each config. */
    const generateBoard = (pcb = BOARD) => {
      mockCreateErgogenWorker.mockImplementation(() => {
        const worker: any = {
          onmessage: null,
          onerror: null,
          terminate: vi.fn(),
          postMessage: vi.fn((req: any) => {
            queueMicrotask(() => {
              worker.onmessage?.({
                data: {
                  type: 'success',
                  requestId: req.requestId,
                  results: { pcbs: { board: pcb } },
                  warnings: [],
                },
              });
            });
          }),
        };
        return worker;
      });
    };

    /**
     * Autorouter workers that record their requests and answer each with
     * `reply`, or never when `reply` is undefined.
     */
    const autorouterWorkers = (
      reply?: (
        request: AutorouterWorkerRequest
      ) => Omit<AutorouterWorkerResponse, 'id'>
    ) => {
      const workers: any[] = [];
      mockCreateAutorouterWorker.mockImplementation(() => {
        const worker: any = new EventTarget();
        worker.requests = [] as AutorouterWorkerRequest[];
        worker.terminate = vi.fn();
        worker.reply = (response: Omit<AutorouterWorkerResponse, 'id'>) => {
          worker.dispatchEvent(
            new MessageEvent('message', {
              data: { ...response, id: worker.requests[0].id },
            })
          );
        };
        worker.postMessage = vi.fn((request: AutorouterWorkerRequest) => {
          worker.requests.push(request);
          if (!reply) return;
          queueMicrotask(() => worker.reply(reply(request)));
        });
        workers.push(worker);
        return worker;
      });
      return workers;
    };

    const routedReply = () =>
      ({
        type: 'success',
        result: {
          pcb: '(kicad_pcb (segment new))',
          dsn: '(pcb new)',
          ses: '(session new)',
          status: 'complete',
          unrouted: 0,
          stoppedBy: 'converged',
          netsTotal: 1,
        },
      }) as const;

    it('adds the routed boards of each config by its ID, without the DSN and SES while debug is off', async () => {
      // Arrange
      generateBoard();

      // Act
      await exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        {
          existingRoutedByConfigId: {
            'cfg-1': { board_routed: routedEntry() },
            'cfg-2': {
              other_routed: routedEntry({
                sourceName: 'other',
                routedName: 'other_routed',
              }),
            },
          },
        }
      );

      // Assert
      const pcbs = mockFolders['pcbs'].file;
      expect(pcbs).toHaveBeenCalledWith('board.kicad_pcb', BOARD);
      expect(pcbs).toHaveBeenCalledWith(
        'board_routed.kicad_pcb',
        '(kicad_pcb (segment))'
      );
      expect(pcbs).not.toHaveBeenCalledWith(
        'other_routed.kicad_pcb',
        expect.anything()
      );
      expect(pcbs).not.toHaveBeenCalledWith('board.dsn', expect.anything());
      expect(pcbs).not.toHaveBeenCalledWith('board.ses', expect.anything());
      expect(mockCreateAutorouterWorker).not.toHaveBeenCalled();
    });

    it('adds the DSN and SES of each routed board, named after its source, while debug is on', async () => {
      // Arrange
      generateBoard();

      // Act
      await exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        true,
        false,
        false,
        vi.fn(),
        () => false,
        {
          existingRoutedByConfigId: {
            'cfg-1': { board_routed: routedEntry() },
          },
        }
      );

      // Assert
      const pcbs = mockFolders['pcbs'].file;
      expect(pcbs).toHaveBeenCalledWith('board.dsn', '(pcb board)');
      expect(pcbs).toHaveBeenCalledWith('board.ses', '(session board)');
    });

    it('routes no board while Autoroute PCBs is off', async () => {
      // Arrange
      generateBoard();
      autorouterWorkers(routedReply);

      // Act
      await exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        { autorouteUnrouted: false, settings: DEFAULT_AUTOROUTING_SETTINGS }
      );

      // Assert
      expect(mockCreateAutorouterWorker).not.toHaveBeenCalled();
      expect(mockFolders['pcbs'].file).not.toHaveBeenCalledWith(
        'board_routed.kicad_pcb',
        expect.anything()
      );
    });

    it('keeps a routed board when only the generation date and UUIDs change', async () => {
      // Arrange
      generateBoard(
        BOARD.replace(
          '(net',
          '(title_block (date "2026-12-22")) (uuid "abc-123") (net'
        )
      );
      autorouterWorkers(routedReply);

      // Act
      await exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        {
          existingRoutedByConfigId: {
            'cfg-1': {
              board_routed: routedEntry({
                sourcePcb: BOARD.replace(
                  '(net',
                  '(title_block (date "2026-12-21")) (uuid "abc-456") (net'
                ),
              }),
            },
          },
          autorouteUnrouted: true,
          settings: DEFAULT_AUTOROUTING_SETTINGS,
        }
      );

      // Assert
      expect(mockCreateAutorouterWorker).not.toHaveBeenCalled();
      expect(mockFolders['pcbs'].file).toHaveBeenCalledWith(
        'board_routed.kicad_pcb',
        '(kicad_pcb (segment))'
      );
    });

    it('routes the boards of each config one at a time, and a stale routed board again under its name', async () => {
      // Arrange
      generateBoard();
      const workers = autorouterWorkers();
      const cpus = vi
        .spyOn(navigator, 'hardwareConcurrency', 'get')
        .mockReturnValue(4);
      onTestFinished(() => cpus.mockRestore());
      const settings = {
        ...DEFAULT_AUTOROUTING_SETTINGS,
        timeLimitSeconds: 600,
      };
      const freshKey = serializeAutoroutingSettings(settings);

      // Act
      const exporting = exportConfigsProgressively(
        [
          { id: 'cfg-1', name: 'Stale', config: 'points: {}' },
          { id: 'cfg-2', name: 'Unrouted', config: 'points: {}' },
          { id: 'cfg-3', name: 'Fresh', config: 'points: {}' },
        ],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        {
          existingRoutedByConfigId: {
            'cfg-1': { board_routed: routedEntry({ sourcePcb: 'old board' }) },
            'cfg-3': { board_routed: routedEntry({ settingsKey: freshKey }) },
          },
          autorouteUnrouted: true,
          settings,
        }
      );
      // Both configs are generated while the first board routes.
      await vi.waitFor(() => expect(workers).toHaveLength(1));
      await vi.waitFor(() =>
        expect(mockCreateErgogenWorker).toHaveBeenCalledTimes(2)
      );
      for (let turn = 0; turn < 20; turn++) await Promise.resolve();
      expect(workers).toHaveLength(1);
      workers[0].reply(routedReply());
      await vi.waitFor(() => expect(workers).toHaveLength(2));
      workers[1].reply(routedReply());
      const summary = await exporting;

      // Assert
      expect(summary).toEqual({ succeededCount: 3, failedCount: 0 });
      expect(workers).toHaveLength(2);
      expect(workers.map((worker) => worker.requests[0].pcb)).toEqual([
        BOARD,
        BOARD,
      ]);
      expect(workers[0].requests[0].settings).toEqual(settings);
      // The three configs share the mock folder `pcbs`.
      const pcbs = mockFolders['pcbs'].file;
      const routedBoards = pcbs.mock.calls
        .filter(([name]: string[]) => name === 'board_routed.kicad_pcb')
        .map(([, pcb]: string[]) => pcb);
      expect(routedBoards.sort()).toEqual([
        '(kicad_pcb (segment new))',
        '(kicad_pcb (segment new))',
        '(kicad_pcb (segment))',
      ]);
      expect(pcbs).not.toHaveBeenCalledWith(
        'board_routed.error.txt',
        expect.anything()
      );
    });

    it('writes why a board failed to route, and the other outputs of its config', async () => {
      // Arrange
      generateBoard();
      autorouterWorkers(() => ({
        type: 'error',
        error: { name: 'DsnParseError', message: 'Bad board.' },
      }));

      // Act
      const summary = await exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        { autorouteUnrouted: true, settings: DEFAULT_AUTOROUTING_SETTINGS }
      );

      // Assert
      expect(summary).toEqual({ succeededCount: 1, failedCount: 0 });
      expect(mockFolders['Board'].file).toHaveBeenCalledWith(
        'config.yaml',
        'points: {}'
      );
      const pcbs = mockFolders['pcbs'].file;
      expect(pcbs).toHaveBeenCalledWith('board.kicad_pcb', BOARD);
      expect(pcbs).toHaveBeenCalledWith(
        'board_routed.error.txt',
        'Autorouting failed: Bad board.'
      );
    });

    it('terminates the running autorouter worker at once when the export is cancelled', async () => {
      // Arrange
      generateBoard();
      const workers = autorouterWorkers();
      const cancel = new AbortController();
      let aborted = false;
      const exporting = exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => aborted,
        {
          autorouteUnrouted: true,
          settings: DEFAULT_AUTOROUTING_SETTINGS,
          signal: cancel.signal,
        }
      );
      await vi.waitFor(() => expect(workers).toHaveLength(1));

      // Act
      aborted = true;
      cancel.abort();
      const summary = await exporting;

      // Assert
      expect(workers[0].terminate).toHaveBeenCalled();
      expect(summary).toBeUndefined();
      expect(downloadBlob).not.toHaveBeenCalled();
    });

    it('cancels the whole export when only the signal aborts, and saves no archive', async () => {
      // Arrange
      generateBoard();
      const workers = autorouterWorkers();
      const cpus = vi
        .spyOn(navigator, 'hardwareConcurrency', 'get')
        .mockReturnValue(1);
      onTestFinished(() => cpus.mockRestore());
      const cancel = new AbortController();
      const exporting = exportConfigsProgressively(
        [
          { id: 'cfg-1', name: 'First', config: 'points: {}' },
          { id: 'cfg-2', name: 'Second', config: 'points: {}' },
        ],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => false,
        {
          autorouteUnrouted: true,
          settings: DEFAULT_AUTOROUTING_SETTINGS,
          signal: cancel.signal,
        }
      );
      await vi.waitFor(() => expect(workers).toHaveLength(1));

      // Act
      cancel.abort();
      const summary = await exporting;

      // Assert
      expect(workers[0].terminate).toHaveBeenCalled();
      expect(mockCreateErgogenWorker).toHaveBeenCalledTimes(1);
      expect(summary).toBeUndefined();
      expect(downloadBlob).not.toHaveBeenCalled();
    });

    it.each([
      { onlyConfigs: true, archive: 'the configs' },
      { onlyConfigs: false, archive: 'the outputs' },
    ])(
      'starts no work and saves no archive of $archive when the signal is aborted before the export',
      async ({ onlyConfigs }) => {
        // Arrange
        generateBoard();
        autorouterWorkers(routedReply);
        const cancel = new AbortController();
        cancel.abort();

        // Act
        const summary = await exportConfigsProgressively(
          [{ id: 'cfg-1', name: 'Board', config: 'points: {}' }],
          undefined,
          false,
          false,
          onlyConfigs,
          vi.fn(),
          () => false,
          {
            autorouteUnrouted: true,
            settings: DEFAULT_AUTOROUTING_SETTINGS,
            signal: cancel.signal,
          }
        );

        // Assert
        expect(summary).toBeUndefined();
        expect(mockCreateErgogenWorker).not.toHaveBeenCalled();
        expect(mockCreateAutorouterWorker).not.toHaveBeenCalled();
        expect(downloadBlob).not.toHaveBeenCalled();
      }
    );

    it('starts no board that waits for its turn once the export is cancelled', async () => {
      // Arrange
      generateBoard();
      const workers = autorouterWorkers();
      const cpus = vi
        .spyOn(navigator, 'hardwareConcurrency', 'get')
        .mockReturnValue(4);
      onTestFinished(() => cpus.mockRestore());
      let aborted = false;
      let settled = false;
      const exporting = exportConfigsProgressively(
        [
          { id: 'cfg-1', name: 'First', config: 'points: {}' },
          { id: 'cfg-2', name: 'Second', config: 'points: {}' },
          { id: 'cfg-3', name: 'Third', config: 'points: {}' },
        ],
        undefined,
        false,
        false,
        false,
        vi.fn(),
        () => aborted,
        { autorouteUnrouted: true, settings: DEFAULT_AUTOROUTING_SETTINGS }
      ).finally(() => {
        settled = true;
      });
      // The board of the second config waits while the first board routes.
      await vi.waitFor(() => expect(workers).toHaveLength(1));
      await vi.waitFor(() =>
        expect(mockCreateErgogenWorker).toHaveBeenCalledTimes(2)
      );
      for (let turn = 0; turn < 20; turn++) await Promise.resolve();

      // Act
      aborted = true;
      workers[0].reply(routedReply());
      // Either the export ends, or the waiting board starts a second worker.
      await vi.waitFor(() => expect(settled || workers.length > 1).toBe(true));

      // Assert
      expect(workers).toHaveLength(1);
      expect(await exporting).toBeUndefined();
      expect(downloadBlob).not.toHaveBeenCalled();
    });

    it('terminates in-flight compile workers immediately when aborted via signal without waiting for timeout', async () => {
      // Arrange: Ergogen worker never replies on its own
      const terminate = vi.fn();
      mockCreateErgogenWorker.mockImplementation(
        () =>
          ({
            onmessage: null,
            onerror: null,
            terminate,
            postMessage: vi.fn(),
          }) as unknown as Worker
      );
      const cancel = new AbortController();
      const onProgress = vi.fn();

      // Act
      const exporting = exportConfigsProgressively(
        [{ id: 'cfg-1', name: 'SlowBoard', config: 'points: {}' }],
        undefined,
        false,
        false,
        false,
        onProgress,
        () => false,
        { signal: cancel.signal }
      );
      await vi.waitFor(() =>
        expect(mockCreateErgogenWorker).toHaveBeenCalledTimes(1)
      );
      cancel.abort();
      const summary = await exporting;

      // Assert: settles immediately, terminates worker, writes no error.txt or archive
      expect(summary).toBeUndefined();
      expect(terminate).toHaveBeenCalled();
      expect(mockFolders['SlowBoard'].file).not.toHaveBeenCalledWith(
        'error.txt',
        expect.anything()
      );
      expect(downloadBlob).not.toHaveBeenCalled();
    });
  });
});
