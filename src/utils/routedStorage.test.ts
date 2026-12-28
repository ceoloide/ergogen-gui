// @vitest-environment node
import { IDBFactory, IDBObjectStore } from 'fake-indexeddb';
import type { RoutedEntry } from './autorouting';
import {
  deleteConfigRoutedPcbs,
  loadRoutedPcbs,
  loadRoutedPcbsForConfigs,
  saveRoutedPcbs,
} from './routedStorage';

const board: RoutedEntry = {
  sourceName: 'board',
  routedName: 'board_routed',
  pcb: 'tracks',
  sourcePcb: 'source',
  dsn: 'design',
  ses: 'session',
  settingsKey: 'rules',
  status: 'complete',
  stoppedBy: 'converged',
  unrouted: 0,
  durationMs: 42,
};
const entries = { board_routed: board };

describe('routed storage', () => {
  beforeEach(() => {
    vi.stubGlobal('indexedDB', new IDBFactory());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('loads the latest boards for just the requested configurations', async () => {
    const updated = { board_routed: { ...board, pcb: 'new tracks' } };
    await saveRoutedPcbs('a', entries);
    await saveRoutedPcbs('b', entries);
    await saveRoutedPcbs('c', entries);

    await saveRoutedPcbs('a', updated);
    const selected = await loadRoutedPcbsForConfigs(['a', 'b', 'missing']);

    expect(selected).toEqual({ a: updated, b: entries });
    expect(await loadRoutedPcbs('a')).toEqual(updated);
    expect(await loadRoutedPcbs('missing')).toEqual({});
  });

  it('honors a deletion immediately following a save and leaves other boards alone', async () => {
    await saveRoutedPcbs('b', entries);

    const saving = saveRoutedPcbs('a', entries);
    const deleting = deleteConfigRoutedPcbs('a');
    await Promise.all([saving, deleting]);

    expect(await loadRoutedPcbsForConfigs(['a', 'b'])).toEqual({ b: entries });
  });

  it('filters corrupted entries without discarding valid boards in the same record', async () => {
    const put = IDBObjectStore.prototype.put;
    vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementationOnce(function (
      this: IDBObjectStore,
      _,
      key
    ) {
      return put.call(
        this,
        {
          ...entries,
          wrongKey: board,
          missing: { routedName: 'missing' },
          invalid: { ...board, routedName: 'invalid', sourcePcb: 1 },
          obsolete: { ...board, routedName: 'obsolete', status: 'pending' },
          bad: null,
        },
        key
      );
    });
    await saveRoutedPcbs('a', entries);

    expect(await loadRoutedPcbs('a')).toEqual(entries);
    expect(await loadRoutedPcbsForConfigs(['a'])).toEqual({ a: entries });
  });

  it('keeps the last committed record when a write transaction aborts', async () => {
    await saveRoutedPcbs('a', entries);
    const put = IDBObjectStore.prototype.put;
    vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementationOnce(function (
      this: IDBObjectStore,
      value,
      key
    ) {
      const request = put.call(this, value, key);
      this.transaction.abort();
      return request;
    });

    await saveRoutedPcbs('a', { board_routed: { ...board, pcb: 'lost' } });

    expect(await loadRoutedPcbs('a')).toEqual(entries);
  });

  it('gives up on a stuck open and closes the late connection without writing', async () => {
    const timeout = new AbortController();
    vi.spyOn(AbortSignal, 'timeout').mockReturnValue(timeout.signal);
    const db = { close: vi.fn(), transaction: vi.fn() };
    const request = Object.assign(new EventTarget(), {
      result: db,
      onsuccess: vi.fn(),
    });
    vi.stubGlobal('indexedDB', { open: () => request });

    const saving = saveRoutedPcbs('a', entries);
    timeout.abort();
    await saving;
    request.onsuccess();
    await Promise.resolve();

    expect(db.close).toHaveBeenCalledOnce();
    expect(db.transaction).not.toHaveBeenCalled();
  });

  it.each([
    ['missing', undefined],
    [
      'denied',
      {
        open: () => {
          throw new Error('denied');
        },
      },
    ],
    [
      'blocked',
      {
        open: () => {
          const request = new EventTarget();
          queueMicrotask(() => request.dispatchEvent(new Event('blocked')));
          return request;
        },
      },
    ],
  ])('keeps routing usable when IndexedDB is %s', async (_, factory) => {
    vi.stubGlobal('indexedDB', factory);

    await saveRoutedPcbs('a', entries);
    await deleteConfigRoutedPcbs('a');

    expect(await loadRoutedPcbs('a')).toEqual({});
    expect(await loadRoutedPcbsForConfigs(['a', 'b'])).toEqual({});
  });

  it('serializes a slow save followed by a delete so the earlier save cannot resurrect the deleted board', async () => {
    // Arrange: delay the first open() while allowing the second open() immediately
    const realDb = new IDBFactory();
    let openCalls = 0;
    let releaseFirstOpen!: () => void;
    const wrappedDb = {
      open: (name: string, version?: number) => {
        openCalls += 1;
        if (openCalls === 1) {
          const proxyRequest = Object.assign(new EventTarget(), {
            result: undefined as unknown,
            onsuccess: null as null | (() => void),
            onerror: null as null | (() => void),
            onupgradeneeded: null as null | (() => void),
          });
          releaseFirstOpen = () => {
            const realReq = realDb.open(name, version);
            realReq.onupgradeneeded = () => {
              proxyRequest.result = realReq.result;
              proxyRequest.onupgradeneeded?.();
            };
            realReq.onsuccess = () => {
              proxyRequest.result = realReq.result;
              proxyRequest.onsuccess?.();
            };
            realReq.onerror = () => {
              proxyRequest.onerror?.();
            };
          };
          return proxyRequest;
        }
        return realDb.open(name, version);
      },
    };
    vi.stubGlobal('indexedDB', wrappedDb);

    // Act: start save, immediately issue delete before first open finishes
    const saving = saveRoutedPcbs('a', entries);
    const deleting = deleteConfigRoutedPcbs('a');
    expect(openCalls).toBe(1);
    releaseFirstOpen();
    await Promise.all([saving, deleting]);

    // Assert: delete ran strictly after save, so board is gone
    expect(await loadRoutedPcbs('a')).toEqual({});
  });

  it('bounds load wait to one storage timeout even when several stalled writes are queued', async () => {
    // Arrange: never-settling open() with separate signals for writes vs load
    const writeTimeout = new AbortController();
    const loadTimeout = new AbortController();
    let callCount = 0;
    vi.spyOn(AbortSignal, 'timeout').mockImplementation(() => {
      callCount += 1;
      // Call 1 is the first queued write; call 2 is loadRoutedPcbs('a');
      // subsequent calls are the remaining queued writes during cleanup.
      return callCount === 2 ? loadTimeout.signal : writeTimeout.signal;
    });
    vi.stubGlobal('indexedDB', { open: () => new EventTarget() });

    const w1 = saveRoutedPcbs('a', entries);
    const w2 = saveRoutedPcbs('a', entries);
    const w3 = saveRoutedPcbs('a', entries);
    const loading = loadRoutedPcbs('a');

    // Act: expire only the load's single deadline while all queued writes are still stalled
    loadTimeout.abort();

    // Assert: load resolves immediately without waiting for each queued write's timeout
    await expect(loading).resolves.toEqual({});

    // Clean up queued writes so nothing leaks
    writeTimeout.abort();
    await Promise.all([w1, w2, w3]);
  });

  it('does not open or corrupt the database when the deadline is already aborted', async () => {
    // Arrange
    const aborted = new AbortController();
    aborted.abort();
    const timeoutSpy = vi
      .spyOn(AbortSignal, 'timeout')
      .mockReturnValueOnce(aborted.signal);

    // Act: aborted save on a fresh factory does not open an un-upgraded DB
    await saveRoutedPcbs('a', entries);
    timeoutSpy.mockRestore();

    // Assert: subsequent normal save and load succeed
    await saveRoutedPcbs('a', entries);
    expect(await loadRoutedPcbs('a')).toEqual(entries);
  });

  it('keeps storage operations non-throwing when reading global indexedDB throws SecurityError', async () => {
    // Arrange
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'indexedDB');
    Object.defineProperty(globalThis, 'indexedDB', {
      configurable: true,
      get() {
        throw new DOMException('Access denied', 'SecurityError');
      },
    });
    try {
      // Act & Assert
      await expect(saveRoutedPcbs('a', entries)).resolves.toBeUndefined();
      await expect(deleteConfigRoutedPcbs('a')).resolves.toBeUndefined();
      await expect(loadRoutedPcbs('a')).resolves.toEqual({});
    } finally {
      if (descriptor) {
        Object.defineProperty(globalThis, 'indexedDB', descriptor);
      }
    }
  });
});
