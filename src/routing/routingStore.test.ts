// @vitest-environment node
import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import { IDBFactory } from 'fake-indexeddb';
import {
  BOARD,
  createFakeAutorouter,
  OTHER_BOARD,
  routed,
} from '../../tests/fakeAutorouter';
import {
  dispatchConfigs,
  resetConfigs,
} from '../features/configurations/configsStore';
import {
  dismiss,
  getNotifications,
  resetNotifications,
} from '../notifications/notificationStore';
import {
  getSetting,
  resetSettings,
  setSetting,
} from '../features/settings/settingsStore';
import * as analytics from '../utils/analytics';
import type { RoutedEntry } from '../utils/autorouting';
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  serializeAutoroutingSettings,
} from '../utils/jlcpcbRules';
import * as routedStorage from '../utils/routedStorage';
import { AutorouteFailure } from '../workers/autorouter';
import {
  cancelAutoroute,
  connectRouting,
  deleteRoutedPcb,
  disconnectRouting,
  getRouting,
  loadStoredBoards,
  resetRouting,
  startAutoroute,
  subscribeToRouting,
} from './routingStore';

const KICAD5_BOARD = '(kicad_pcb (version 20171130))';
const rawPcbs = { board: BOARD, other: OTHER_BOARD };

const storage = new Map<string, string>();

const storedEntry = (overrides: Partial<RoutedEntry> = {}): RoutedEntry => ({
  sourceName: 'board',
  routedName: 'board_routed',
  pcb: 'stored tracks',
  dsn: 'stored dsn',
  ses: 'stored ses',
  sourcePcb: BOARD,
  settingsKey: serializeAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS),
  status: 'complete',
  unrouted: 0,
  stoppedBy: 'converged',
  durationMs: 10,
  ...overrides,
});

/** Opens a configuration as workspaceActions does, which clears the outputs. */
const select = (id: string | null) => {
  dispatchConfigs({ type: 'selectConfig', id });
  resetRouting();
};

/** Opens a shared preview, whose boards the app does not store. */
const openPreview = () =>
  dispatchConfigs({ type: 'loadPreview', config: 'shared text' });

/** Lets the promise callbacks of the queue run. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** Connects a fake autorouter while autorouting is on. */
const connect = () => {
  setSetting('autorouting', true);
  const autorouter = createFakeAutorouter();
  connectRouting(autorouter.factory);
  return autorouter;
};

/** Routes `board` in full with a new fake autorouter. */
const routeBoard = async () => {
  const autorouter = connect();
  startAutoroute('board', rawPcbs);
  autorouter.callAt(0).resolve(routed());
  await vi.waitFor(() =>
    expect(getRouting().routedPcbs.board_routed).toBeDefined()
  );
  return autorouter;
};

/** Holds the next read of the stored boards until the test ends it. */
const holdRead = () => {
  const { promise, resolve } =
    Promise.withResolvers<Record<string, RoutedEntry>>();
  const load = vi
    .spyOn(routedStorage, 'loadRoutedPcbs')
    .mockReturnValueOnce(promise);
  return { finish: resolve, load };
};

const inStorage = (id = 'a') => routedStorage.loadRoutedPcbs(id);
const jobs = () => getRouting().routingJobs;
const messages = () => getNotifications().map(({ message }) => message);

beforeEach(() => {
  vi.spyOn(analytics, 'trackEvent').mockImplementation(() => {});
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.stubGlobal('indexedDB', new IDBFactory());
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
  const saved = (id: string) => ({ id, name: id, config: `text of ${id}` });
  storage.set(
    'ergogen:multi-config',
    JSON.stringify({
      version: 2,
      activeConfigId: 'a',
      configs: [saved('a'), saved('b')],
    })
  );
});

afterEach(() => {
  disconnectRouting();
  resetConfigs();
  resetSettings();
  resetNotifications();
  storage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('stored boards', () => {
  it('restores a board and its debug files, and persists its deletion', async () => {
    // Arrange
    await routeBoard();
    const { routedPcbs } = getRouting();
    disconnectRouting();
    expect(getRouting().routedPcbs).toEqual({});

    // Act
    connect();
    await vi.waitFor(() => expect(getRouting().routedPcbs).toEqual(routedPcbs));
    const restored = getRouting().routedPcbs.board_routed;
    deleteRoutedPcb('board_routed');

    // Assert
    expect(restored).toMatchObject({
      pcb: routed().pcb,
      dsn: routed().dsn,
      ses: routed().ses,
    });
    expect(getRouting().routedPcbs).toEqual({});
    expect(await inStorage()).toEqual({});
  });

  it('loads the boards of the configuration that a reset leaves open', async () => {
    // Arrange
    await routedStorage.saveRoutedPcbs('b', { board_routed: storedEntry() });
    await routeBoard();
    const ofA = getRouting().routedPcbs;

    // Act
    select('b');
    await vi.waitFor(() =>
      expect(getRouting().routedPcbs.board_routed?.pcb).toBe('stored tracks')
    );
    select('a');

    // Assert
    await vi.waitFor(() => expect(getRouting().routedPcbs).toEqual(ofA));
  });

  it('discards a late read even after switching back to the same config and deleting a board', async () => {
    // Arrange
    await routeBoard();
    const { routedPcbs } = getRouting();
    const { finish } = holdRead();
    resetRouting();
    select(null);
    select('a');
    await vi.waitFor(() => expect(getRouting().routedPcbs).toEqual(routedPcbs));

    // Act
    deleteRoutedPcb('board_routed');
    finish(routedPcbs);
    await settle();

    // Assert
    expect(getRouting().routedPcbs).toEqual({});
  });

  it('discards a read when another configuration is open by then', async () => {
    // Arrange: the configuration changes, and the reset has yet to follow.
    const { finish } = holdRead();
    connect();
    dispatchConfigs({ type: 'selectConfig', id: 'b' });

    // Act
    finish({ board_routed: storedEntry() });
    await settle();

    // Assert
    expect(getRouting().routedPcbs).toEqual({});
  });

  it('reads nothing while autorouting is off, no configuration is open, or a board is routed', async () => {
    // Arrange
    await routeBoard();
    const load = vi.spyOn(routedStorage, 'loadRoutedPcbs');

    // Act
    loadStoredBoards();
    select(null);
    setSetting('autorouting', false);
    select('a');

    // Assert
    expect(load).not.toHaveBeenCalled();
  });

  it('continues the queue when opening the saved boards times out', async () => {
    // Arrange
    const timeout = new AbortController();
    vi.spyOn(AbortSignal, 'timeout').mockReturnValueOnce(timeout.signal);
    vi.stubGlobal('indexedDB', { open: () => new EventTarget() });
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);
    autorouter.callAt(0).resolve(routed());
    await settle();
    expect(autorouter.calls).toHaveLength(1);

    // Act
    timeout.abort();
    await settle();

    // Assert
    expect(getRouting().routedPcbs.board_routed?.pcb).toBe(routed().pcb);
    expect(autorouter.callAt(1).pcb).toBe(OTHER_BOARD);
  });

  it('keeps other saved boards when a routing finishes during a read', async () => {
    // Arrange
    await routeBoard();
    const saved = getRouting().routedPcbs;
    disconnectRouting();
    const { finish } = holdRead();
    const autorouter = connect();

    // Act
    startAutoroute('other', rawPcbs);
    autorouter.callAt(0).resolve(routed({ pcb: 'other tracks' }));
    await settle();
    finish(saved);
    await settle();

    // Assert
    expect(getRouting().routedPcbs).toMatchObject({
      board_routed: saved.board_routed,
      other_routed: { pcb: 'other tracks' },
    });
    deleteRoutedPcb('other_routed');
    expect(await inStorage()).toEqual(saved);
  });

  it('ignores the result of a job that was cancelled while it waited for a read', async () => {
    // Arrange
    const { finish } = holdRead();
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    autorouter.callAt(0).resolve(routed({ pcb: 'cancelled tracks' }));
    await settle();

    // Act: the same board waits again before the work of its first job ends.
    cancelAutoroute('board_routed');
    startAutoroute('board', rawPcbs);
    const waiting = jobs().board_routed?.state;
    const callsWhileWaiting = autorouter.calls.length;
    finish({});
    await settle();

    // Assert
    expect(waiting).toBe('queued');
    expect(callsWhileWaiting).toBe(1);
    expect(getRouting().routedPcbs).toEqual({});
    expect(analytics.trackEvent).not.toHaveBeenCalled();
    expect(autorouter.calls).toHaveLength(2);
    expect(jobs().board_routed?.state).toBe('routing');
  });

  it('neither reads nor writes boards while routing a shared preview', async () => {
    // Arrange
    const open = vi.spyOn(indexedDB, 'open');
    openPreview();

    // Act
    await routeBoard();
    deleteRoutedPcb('board_routed');
    await settle();

    // Assert
    expect(open).not.toHaveBeenCalled();
  });

  it('deduplicates by sourceName when a job started before hydration replaces an older routedName', async () => {
    // Arrange: storage holds board under an older suffixed name board_routed_2
    const { finish } = holdRead();
    const autorouter = connect();

    // Act: startAutoroute runs while hydration is still in flight
    startAutoroute('board', rawPcbs);
    autorouter.callAt(0).resolve(routed({ pcb: 'new tracks' }));
    await settle();
    finish({ board_routed_2: storedEntry({ routedName: 'board_routed_2' }) });
    await settle();

    // Assert: only one RoutedEntry exists for sourceName 'board'
    expect(Object.keys(getRouting().routedPcbs)).toEqual(['board_routed']);
    expect(getRouting().routedPcbs.board_routed?.pcb).toBe('new tracks');
    expect(await inStorage()).toEqual(getRouting().routedPcbs);
  });
});

describe('queue', () => {
  it('is off by default, and then starts nothing and creates no autorouter', async () => {
    // Arrange
    const autorouter = createFakeAutorouter();
    connectRouting(autorouter.factory);

    // Act
    startAutoroute('board', rawPcbs);
    await settle();

    // Assert
    expect(getSetting('autorouting')).toBe(false);
    expect(jobs()).toEqual({});
    expect(autorouter.factory).not.toHaveBeenCalled();
  });

  it('starts a board at once, routes it with the settings of that moment and keeps the routed board', async () => {
    // Arrange
    const autorouter = connect();

    // Act
    startAutoroute('board', rawPcbs);
    const started = jobs().board_routed;
    setSetting('autoroutingSettings', {
      ...DEFAULT_AUTOROUTING_SETTINGS,
      seed: 7,
    });
    autorouter.callAt(0).options.onProgress?.({
      phase: 'route',
      pass: 1,
      netsTotal: 2,
      netsRouted: 1,
      conflicts: 0,
      expansions: 10,
    });
    const routing = jobs().board_routed;
    autorouter.callAt(0).resolve(routed());
    await vi.waitFor(() => expect(jobs()).toEqual({}));

    // Assert
    expect(started).toMatchObject({
      sourceName: 'board',
      routedName: 'board_routed',
      sourcePcb: BOARD,
      state: 'routing',
    });
    expect(autorouter.factory).toHaveBeenCalledTimes(1);
    expect(autorouter.callAt(0).pcb).toBe(BOARD);
    expect(autorouter.callAt(0).options.settings).toEqual(
      DEFAULT_AUTOROUTING_SETTINGS
    );
    expect(routing).toMatchObject({
      state: 'routing',
      netsRouted: 1,
      netsTotal: 2,
    });
    expect(getRouting().routedPcbs).toEqual({
      board_routed: {
        sourceName: 'board',
        routedName: 'board_routed',
        pcb: routed().pcb,
        dsn: '(pcb board.dsn)',
        ses: '(session board.ses)',
        sourcePcb: BOARD,
        settingsKey: serializeAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS),
        status: 'complete',
        unrouted: 0,
        stoppedBy: 'converged',
        durationMs: 1234.4,
      },
    });
    expect(analytics.trackEvent).toHaveBeenCalledWith('autorouting_completed', {
      duration_ms: 1234,
      status: 'complete',
      nets_total: 2,
      unrouted: 0,
      stopped_by: 'converged',
    });
    expect(messages()).toEqual([]);
  });

  it('keeps the phase, pass and conflicts of a job, and skips progress that only expands more nodes', () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    const report = (progress: Partial<RouteProgress>) => {
      autorouter.callAt(0).options.onProgress?.({
        phase: 'route',
        pass: 1,
        netsTotal: 65,
        netsRouted: 65,
        conflicts: 0,
        expansions: 10,
        ...progress,
      });
      return jobs().board_routed;
    };

    // Act
    const firstPass = report({});
    const listener = vi.fn();
    const unsubscribe = subscribeToRouting(listener);
    const moreExpansions = report({ expansions: 20 });
    unsubscribe();
    const secondPass = report({ pass: 2, expansions: 30 });
    const conflicts = report({ pass: 2, conflicts: 3, expansions: 40 });
    const finalize = report({ phase: 'finalize', pass: 2, expansions: 40 });

    // Assert
    expect(firstPass).toMatchObject({
      state: 'routing',
      phase: 'route',
      pass: 1,
      netsRouted: 65,
      netsTotal: 65,
      conflicts: 0,
    });
    expect(firstPass).not.toHaveProperty('expansions');
    expect(moreExpansions).toBe(firstPass);
    expect(listener).not.toHaveBeenCalled();
    expect(secondPass).toMatchObject({ phase: 'route', pass: 2 });
    expect(conflicts).toMatchObject({ pass: 2, conflicts: 3 });
    expect(finalize).toMatchObject({
      phase: 'finalize',
      pass: 2,
      conflicts: 0,
    });
  });

  it('routes one board at a time, first in first out, and ignores a board that is already queued', async () => {
    // Arrange
    const autorouter = connect();

    // Act
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);
    startAutoroute('board', rawPcbs);
    await settle();
    const callsWhileFirstRuns = autorouter.calls.length;
    const otherState = jobs().other_routed?.state;
    autorouter.callAt(0).resolve(routed());
    await vi.waitFor(() => expect(autorouter.calls).toHaveLength(2));

    // Assert
    expect(callsWhileFirstRuns).toBe(1);
    expect(otherState).toBe('queued');
    expect(autorouter.callAt(1).pcb).toBe(OTHER_BOARD);
    expect(Object.keys(jobs())).toEqual(['other_routed']);
    expect(jobs().other_routed?.state).toBe('routing');
    expect(autorouter.factory).toHaveBeenCalledTimes(1);
  });

  it('cancels a queued board before it routes, and lets the running board end', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);

    // Act
    cancelAutoroute('other_routed');
    const { aborted } = autorouter.callAt(0).options.signal ?? {};
    autorouter.callAt(0).resolve(routed());
    await vi.waitFor(() => expect(jobs()).toEqual({}));
    await settle();

    // Assert
    expect(aborted).toBe(false);
    expect(autorouter.calls).toHaveLength(1);
    expect(getRouting().routedPcbs.board_routed).toBeDefined();
  });

  it('cancels a running board at once, with no message or analytics, and routes the next', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);

    // Act
    cancelAutoroute('board_routed');
    const jobsRightAfterCancel = Object.keys(jobs());
    await settle();

    // Assert
    expect(autorouter.callAt(0).options.signal?.aborted).toBe(true);
    expect(jobsRightAfterCancel).toEqual(['other_routed']);
    expect(getRouting().routedPcbs).toEqual({});
    expect(messages()).toEqual([]);
    expect(analytics.trackEvent).not.toHaveBeenCalled();
    expect(autorouter.calls).toHaveLength(2);
  });

  it('ignores the progress of a cancelled job when the same board waits again', () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    cancelAutoroute('board_routed');
    startAutoroute('board', rawPcbs);

    // Act
    autorouter.callAt(0).options.onProgress?.({
      phase: 'route',
      pass: 1,
      netsTotal: 2,
      netsRouted: 1,
      conflicts: 0,
      expansions: 10,
    });

    // Assert
    expect(jobs().board_routed).not.toHaveProperty('phase');
  });

  it('keeps the routed board when a new routing of it is cancelled', async () => {
    // Arrange
    await routeBoard();
    const { routedPcbs } = getRouting();

    // Act
    startAutoroute('board', rawPcbs);
    const rerouteName = Object.keys(jobs())[0];
    cancelAutoroute('board_routed');
    await settle();

    // Assert
    expect(rerouteName).toBe('board_routed');
    expect(jobs()).toEqual({});
    expect(getRouting().routedPcbs).toBe(routedPcbs);
  });

  it('routes no debug board and no board older than KiCad 8', async () => {
    // Arrange
    const autorouter = connect();
    const pcbs = { _debug: BOARD, old: KICAD5_BOARD };

    // Act
    startAutoroute('_debug', pcbs);
    startAutoroute('old', pcbs);
    startAutoroute('missing', pcbs);
    await settle();

    // Assert
    expect(jobs()).toEqual({});
    expect(autorouter.factory).not.toHaveBeenCalled();
  });

  it('deletes a routed board and frees its name, without a message', async () => {
    // Arrange
    await routeBoard();

    // Act
    deleteRoutedPcb('board_routed');
    startAutoroute('board', rawPcbs);

    // Assert
    expect(getRouting().routedPcbs).toEqual({});
    expect(Object.keys(jobs())).toEqual(['board_routed']);
    expect(messages()).toEqual([]);
  });

  it('forgets the jobs, the boards and the messages on a reset, and routes a new job at once', async () => {
    // Arrange
    openPreview();
    const autorouter = await routeBoard();
    startAutoroute('other', rawPcbs);
    autorouter.callAt(1).resolve(routed({ pcb: OTHER_BOARD }));
    await vi.waitFor(() => expect(messages()).toHaveLength(1));
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);
    const running = autorouter.callAt(2);
    vi.mocked(analytics.trackEvent).mockClear();

    // Act
    resetRouting();
    const afterReset = { ...getRouting(), messages: messages() };
    startAutoroute('other', rawPcbs);
    const callsAfterReset = autorouter.calls.length;
    running.resolve(routed({ pcb: 'late tracks' }));
    await settle();

    // Assert
    expect(running.options.signal?.aborted).toBe(true);
    expect(afterReset).toMatchObject({
      routedPcbs: {},
      routingJobs: {},
      queue: [],
      messages: [],
    });
    expect(callsAfterReset).toBe(4);
    expect(autorouter.calls).toHaveLength(4);
    expect(jobs().other_routed?.state).toBe('routing');
    expect(getRouting().routedPcbs).toEqual({});
    expect(analytics.trackEvent).not.toHaveBeenCalled();
  });

  it('ignores a result that arrives in the turn of the reset', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);

    // Act: the router answered, but the queue has not seen the answer yet.
    autorouter.callAt(0).resolve(routed());
    resetRouting();
    await settle();

    // Assert
    expect(getRouting().routedPcbs).toEqual({});
    expect(await inStorage()).toEqual({});
    expect(analytics.trackEvent).not.toHaveBeenCalled();
  });

  it('stops the running board on a disconnect, and creates a new client for the next connection', async () => {
    // Arrange
    const first = connect();
    startAutoroute('board', rawPcbs);

    // Act
    disconnectRouting();
    const second = connect();
    startAutoroute('board', rawPcbs);
    await settle();

    // Assert
    expect(first.callAt(0).options.signal?.aborted).toBe(true);
    expect(first.calls).toHaveLength(1);
    expect(second.factory).toHaveBeenCalledTimes(1);
    expect(second.calls).toHaveLength(1);
  });
});

describe('messages', () => {
  it('keeps no board that the router returned unchanged, and says why', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);

    // Act
    autorouter.callAt(0).resolve(routed({ pcb: BOARD }));
    await vi.waitFor(() => expect(jobs()).toEqual({}));

    // Assert
    expect(getRouting().routedPcbs).toEqual({});
    expect(messages()).toEqual(['board has no connections left to route.']);
  });

  it('keeps a partial board and names the connections that it misses', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);

    // Act
    autorouter
      .callAt(0)
      .resolve(routed({ status: 'partial', unrouted: 3, stoppedBy: 'passes' }));
    await vi.waitFor(() => expect(jobs()).toEqual({}));

    // Assert
    expect(getRouting().routedPcbs.board_routed?.status).toBe('partial');
    expect(getNotifications()).toMatchObject([
      {
        source: 'routingWarning',
        topic: 'board',
        message:
          'board_routed.kicad_pcb is partially routed: 3 connections are still unrouted. Finish them in KiCad.',
      },
    ]);
  });

  it('reports a failure as a warning with its reason and keeps the earlier routed board', async () => {
    // Arrange
    const autorouter = await routeBoard();
    const { routedPcbs } = getRouting();
    startAutoroute('board', rawPcbs);

    // Act
    autorouter
      .callAt(1)
      .reject(new AutorouteFailure('parse_error', 'The board cannot be read.'));
    await vi.waitFor(() => expect(jobs()).toEqual({}));

    // Assert
    expect(getNotifications()).toMatchObject([
      {
        source: 'routingWarning',
        message:
          'Autorouting of board failed: The board cannot be read. Your other outputs are unaffected.',
      },
    ]);
    expect(getRouting().routedPcbs).toBe(routedPcbs);
    expect(analytics.trackEvent).toHaveBeenCalledWith('autorouting_failed', {
      reason: 'parse_error',
    });
    expect(analytics.trackError).toHaveBeenCalledWith(
      'The board cannot be read.',
      false,
      'autorouter',
      'AUTOROUTING_BOARD_INVALID'
    );
  });

  it.each([
    [
      false,
      'You appear to be offline, and the autorouter needs a connection the first time it runs.',
    ],
    [true, 'reload the page and try again.'],
  ])(
    'suggests what to do when the worker stops while onLine is %s',
    async (onLine, hint) => {
      // Arrange
      vi.stubGlobal('navigator', { onLine });
      const autorouter = connect();
      startAutoroute('board', rawPcbs);

      // Act
      autorouter
        .callAt(0)
        .reject(
          new AutorouteFailure(
            'worker_crash',
            'The autorouter stopped unexpectedly.'
          )
        );
      await vi.waitFor(() => expect(jobs()).toEqual({}));

      // Assert
      expect(messages()).toEqual([expect.stringContaining(hint)]);
    }
  );

  it('says that a board without nets has nothing to route', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);

    // Act
    autorouter
      .callAt(0)
      .reject(new AutorouteFailure('no_nets', 'The board has no nets.'));
    await vi.waitFor(() => expect(jobs()).toEqual({}));

    // Assert
    expect(messages()).toEqual(['board has no connections left to route.']);
    expect(analytics.trackEvent).toHaveBeenCalledWith('autorouting_failed', {
      reason: 'no_nets',
    });
    expect(analytics.trackError).not.toHaveBeenCalled();
  });

  it('reports a client that cannot be created, and goes on with the queue', async () => {
    // Arrange
    setSetting('autorouting', true);
    const { calls, factory } = createFakeAutorouter();
    factory.mockImplementationOnce(() => {
      throw new Error('No client');
    });
    connectRouting(factory);

    // Act
    startAutoroute('board', rawPcbs);
    startAutoroute('other', rawPcbs);
    await settle();

    // Assert
    expect(messages()).toEqual([
      expect.stringContaining('Autorouting of board failed: No client.'),
    ]);
    expect(calls).toHaveLength(1);
    expect(Object.keys(jobs())).toEqual(['other_routed']);
  });

  it('clears the warning when the user closes it, and when the board routes again', async () => {
    // Arrange
    const autorouter = connect();
    startAutoroute('board', rawPcbs);
    autorouter.callAt(0).resolve(routed({ pcb: BOARD }));
    await vi.waitFor(() => expect(messages()).toHaveLength(1));

    // Act
    startAutoroute('board', rawPcbs);
    const whileRouting = messages();
    autorouter.callAt(1).resolve(routed({ pcb: BOARD }));
    await vi.waitFor(() => expect(messages()).toHaveLength(1));
    dismiss('routingWarning');

    // Assert
    expect(whileRouting).toEqual([]);
    expect(messages()).toEqual([]);
  });
});
