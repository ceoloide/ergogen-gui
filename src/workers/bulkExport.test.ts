// @vitest-environment node
import type { Mock } from 'vitest';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { exportConfigsProgressively } from './bulkExport';
import type { RoutedEntry } from '../utils/autorouting';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  serializeAutoroutingSettings,
} from '../utils/jlcpcbRules';
import type {
  AutorouterWorkerRequest,
  AutorouterWorkerResponse,
} from './autorouter.worker.types';
vi.mock('jszip', () => ({
  default: vi.fn(),
}));
vi.mock('file-saver', () => ({
  saveAs: vi.fn(),
}));
const mockCreateErgogenWorker = vi.fn<() => Worker | null>(() => null);
const mockCreateJscadWorker = vi.fn<() => Worker | null>(() => null);
const mockCreateAutorouterWorker = vi.fn<() => Worker | null>(() => null);
vi.mock('./workerFactory', () => ({
  createErgogenWorker: () => mockCreateErgogenWorker(),
  createJscadWorker: () => mockCreateJscadWorker(),
  createAutorouterWorker: () => mockCreateAutorouterWorker(),
}));

const mockIsFeatureEnabled = vi.fn<(feature: string) => boolean>(() => true);
vi.mock('../utils/featureFlags', () => ({
  isFeatureEnabled: (feature: string) => mockIsFeatureEnabled(feature),
}));

// Mock Blob since it might not be available in the test environment as expected
if (typeof Blob === 'undefined') {
  (global as any).Blob = class MockBlob {
    constructor(public parts: any[]) {}
  };
}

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
    mockIsFeatureEnabled.mockReset().mockReturnValue(true);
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

  it.each(['CONFIG_INVALID', 'INJECTION_INVALID'])(
    'prints the code %s of a config that fails, and keeps its message in error.txt',
    async (code) => {
      // Arrange
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const worker = {
        postMessage: () =>
          worker.onmessage?.({
            data: { type: 'error', error: 'Unknown point p9', code },
          } as MessageEvent),
        terminate: vi.fn(),
        onmessage: null as ((event: MessageEvent) => void) | null,
      };
      mockCreateErgogenWorker.mockReturnValue(worker as unknown as Worker);

      // Act
      await exportConfigsProgressively(
        [{ name: 'Broken', config: 'points: {}' }],
        [],
        false,
        false,
        false,
        vi.fn(),
        () => false
      );

      // Assert
      const printed = String(consoleError.mock.calls[0]?.[0]).split('\n');
      consoleError.mockRestore();
      expect(printed[0]).toMatch(new RegExp(`^${code}: `));
      expect(printed.slice(1, 3)).toEqual([
        'Error: Failed to compile config Broken: Unknown point p9',
        'Location: bulk_download',
      ]);
      expect(mockFolders['Broken'].file).toHaveBeenCalledWith(
        'error.txt',
        'Compilation failed: Unknown point p9'
      );
    }
  );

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
    expect(saveAs).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringMatching(/^ergogen-config-all-\d{4}-\d{2}-\d{2}\.zip$/)
    );
  });

  it('respects stlPreview=false and stlPreview=true in full compilation mode', async () => {
    const ergogenRequests: any[] = [];
    const jscadRequests: any[] = [];

    mockCreateErgogenWorker.mockImplementation(() => {
      const worker: any = {
        onmessage: null,
        onerror: null,
        terminate: vi.fn(),
        postMessage: vi.fn((req: any) => {
          ergogenRequests.push(req);
          queueMicrotask(() => {
            worker.onmessage?.({
              data: {
                type: 'success',
                requestId: req.requestId,
                results: { cases: { left: { jscad: 'jscad-code' } } },
                warnings: [],
              },
            });
          });
        }),
      };
      return worker;
    });

    mockCreateJscadWorker.mockImplementation(() => {
      const worker: any = {
        onmessage: null,
        onerror: null,
        terminate: vi.fn(),
        postMessage: vi.fn((req: any) => {
          jscadRequests.push(req);
          queueMicrotask(() => {
            worker.onmessage?.({
              data: {
                type: 'success',
                results: {
                  cases: { left: { jscad: 'jscad-code', stl: 'stl-data' } },
                },
                configVersion: req.configVersion,
              },
            });
          });
        }),
      };
      return worker;
    });

    const configs = [{ name: 'BoardA', config: 'points: {}' }];

    await exportConfigsProgressively(
      configs,
      undefined,
      false,
      false,
      false,
      vi.fn(),
      () => false
    );

    expect(mockCreateJscadWorker).not.toHaveBeenCalled();
    expect(mockFolders['cases'].file).toHaveBeenCalledWith(
      'left.jscad',
      'jscad-code'
    );
    expect(mockFolders['cases'].file).not.toHaveBeenCalledWith(
      'left.stl',
      expect.anything()
    );

    vi.clearAllMocks();
    mockFolders = {};

    await exportConfigsProgressively(
      configs,
      undefined,
      false,
      true,
      false,
      vi.fn(),
      () => false
    );

    expect(mockCreateJscadWorker).toHaveBeenCalledTimes(1);
    expect(jscadRequests).toHaveLength(1);
    expect(mockFolders['cases'].file).toHaveBeenCalledWith(
      'left.stl',
      'stl-data'
    );
  });

  it('filters worker injections by feature flags while keeping user injections in archive and sends debug option', async () => {
    mockIsFeatureEnabled.mockImplementation((f: string) => f !== 'outlines');
    const ergogenRequests: any[] = [];

    mockCreateErgogenWorker.mockImplementation(() => {
      const worker: any = {
        onmessage: null,
        onerror: null,
        terminate: vi.fn(),
        postMessage: vi.fn((req: any) => {
          ergogenRequests.push(req);
          queueMicrotask(() => {
            worker.onmessage?.({
              data: {
                type: 'success',
                requestId: req.requestId,
                results: {},
                warnings: [],
              },
            });
          });
        }),
      };
      return worker;
    });

    const injections = [
      ['footprint', 'fp1', 'fp-content'],
      ['outline', 'disabled_out', 'outline-content'],
    ];

    await exportConfigsProgressively(
      [{ name: 'FlagBoard', config: 'points: {}' }],
      injections,
      true,
      false,
      false,
      vi.fn(),
      () => false
    );

    expect(ergogenRequests).toHaveLength(1);
    expect(ergogenRequests[0].injectionInput).toEqual([
      ['footprint', 'fp1', 'fp-content'],
    ]);
    expect(ergogenRequests[0].options).toEqual({ debug: true });
    expect(mockFolders['outlines'].file).toHaveBeenCalledWith(
      'disabled_out.js',
      'outline-content'
    );
  });

  it('deduplicates colliding sanitized folder names in full compilation mode', async () => {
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
                results: {},
                warnings: [],
              },
            });
          });
        }),
      };
      return worker;
    });

    const summary = await exportConfigsProgressively(
      [
        { name: 'Board/A', config: 'points: { first: {} }' },
        { name: 'Board_A', config: 'points: { second: {} }' },
      ],
      undefined,
      false,
      false,
      false,
      vi.fn(),
      () => false
    );

    expect(summary).toEqual({ succeededCount: 2, failedCount: 0 });
    expect(mockZip.folder).toHaveBeenCalledWith('Board_A');
    expect(mockZip.folder).toHaveBeenCalledWith('Board_A_1');
    expect(mockFolders['Board_A'].file).toHaveBeenCalledWith(
      'config.yaml',
      'points: { first: {} }'
    );
    expect(mockFolders['Board_A_1'].file).toHaveBeenCalledWith(
      'config.yaml',
      'points: { second: {} }'
    );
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
      expect(saveAs).not.toHaveBeenCalled();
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
      expect(saveAs).not.toHaveBeenCalled();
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
        expect(saveAs).not.toHaveBeenCalled();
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
      expect(saveAs).not.toHaveBeenCalled();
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
      expect(saveAs).not.toHaveBeenCalled();
    });
  });
});
