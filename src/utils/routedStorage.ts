import type { RoutedEntry } from './autorouting';

type Boards = Record<string, RoutedEntry>;
const STORE = 'byConfig';
const STORAGE_TIMEOUT_MS = 3000;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isBoardName = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value !== '__proto__';

const isRoutedEntry = (value: unknown): value is RoutedEntry =>
  isRecord(value) &&
  isBoardName(value.sourceName) &&
  isBoardName(value.routedName) &&
  typeof value.pcb === 'string' &&
  typeof value.sourcePcb === 'string' &&
  typeof value.dsn === 'string' &&
  typeof value.ses === 'string' &&
  typeof value.settingsKey === 'string' &&
  (value.status === 'complete' || value.status === 'partial') &&
  (value.stoppedBy === 'converged' ||
    value.stoppedBy === 'passes' ||
    value.stoppedBy === 'effort' ||
    value.stoppedBy === 'time') &&
  typeof value.unrouted === 'number' &&
  Number.isSafeInteger(value.unrouted) &&
  value.unrouted >= 0 &&
  typeof value.durationMs === 'number' &&
  Number.isFinite(value.durationMs) &&
  value.durationMs >= 0;

const readBoards = (value: unknown): Boards => {
  const entries: Boards = {};
  if (!isRecord(value)) return entries;
  for (const [name, entry] of Object.entries(value)) {
    if (isRoutedEntry(entry) && entry.routedName === name) {
      entries[name] = entry;
    }
  }
  return entries;
};

/** Don't let a blocked or stalled database hold up the routing queue. */
const transact = async (
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => void,
  deadline: AbortSignal = AbortSignal.timeout(STORAGE_TIMEOUT_MS)
): Promise<boolean> => {
  try {
    if (deadline.aborted) return false;
    return await new Promise<boolean>((resolve) => {
      const request = indexedDB.open('ergogen:routed-pcbs', 1);
      let settled = false;
      const finish = (committed: boolean) => {
        if (settled) return;
        settled = true;
        deadline.removeEventListener('abort', stop);
        resolve(committed);
      };
      const stop = () => finish(false);
      deadline.addEventListener('abort', stop, { once: true });
      request.addEventListener('blocked', stop);
      request.onerror = stop;
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => {
        const db = request.result;
        try {
          // An open cannot be cancelled. Never start a delayed write.
          if (settled) return;
          const transaction = db.transaction(STORE, mode);
          // Even a successful request can be rolled back before commit.
          transaction.oncomplete = () => finish(true);
          transaction.onabort = stop;
          run(transaction.objectStore(STORE));
        } catch {
          stop();
        } finally {
          // IndexedDB finishes pending transactions before closing.
          db.close();
        }
      };
    });
  } catch {
    // Private browsing or a missing IndexedDB leaves only the in-memory copy.
    return false;
  }
};

// Serialize writes per IndexedDB factory and configuration ID so rapid
// save/delete sequences commit in call order and readers observe prior writes,
// without one configuration or a replaced test factory blocking another.
const writeQueues = new WeakMap<object, Map<string, Promise<unknown>>>();

const queueMapForCurrentDb = (): Map<string, Promise<unknown>> | null => {
  try {
    if (typeof indexedDB !== 'object' || indexedDB === null) return null;
    let queues = writeQueues.get(indexedDB);
    if (!queues) {
      queues = new Map();
      writeQueues.set(indexedDB, queues);
    }
    return queues;
  } catch {
    return null;
  }
};

const waitForPending = (
  pending: Promise<unknown>[],
  deadline: AbortSignal
): Promise<boolean> => {
  if (deadline.aborted) return Promise.resolve(false);
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (completed: boolean) => {
      if (settled) return;
      settled = true;
      deadline.removeEventListener('abort', onAbort);
      resolve(completed);
    };
    const onAbort = () => finish(false);
    deadline.addEventListener('abort', onAbort, { once: true });
    void Promise.all(pending).then(
      () => finish(true),
      () => finish(true)
    );
  });
};

const enqueueWrite = (
  configId: string,
  run: (store: IDBObjectStore) => void
): Promise<void> => {
  const queues = queueMapForCurrentDb();
  if (!queues) return transact('readwrite', run).then(() => undefined);
  const previous = queues.get(configId);
  const runWrite = async () => {
    if (previous) await previous;
    await transact('readwrite', run);
  };
  const next = runWrite();
  const tail = next.catch(() => undefined);
  queues.set(configId, tail);
  void tail.finally(() => {
    if (queues.get(configId) === tail) {
      queues.delete(configId);
    }
  });
  return next;
};

export const loadRoutedPcbsForConfigs = async (
  configIds: readonly string[]
) => {
  const boards: Record<string, Boards> = Object.create(null);
  if (!configIds.length) return boards;
  const queues = queueMapForCurrentDb();
  if (!queues) return {};
  const deadline = AbortSignal.timeout(STORAGE_TIMEOUT_MS);
  const pending = configIds
    .map((id) => queues.get(id))
    .filter((entry): entry is Promise<unknown> => entry !== undefined);
  if (pending.length) {
    const ready = await waitForPending(pending, deadline);
    if (!ready) return {};
  }
  const loaded = await transact(
    'readonly',
    (store) => {
      for (const id of configIds) {
        const request = store.get(id);
        request.onsuccess = () => {
          const entries = readBoards(request.result);
          if (Object.keys(entries).length) boards[id] = entries;
        };
      }
    },
    deadline
  );
  return loaded ? boards : {};
};

export const loadRoutedPcbs = async (configId: string): Promise<Boards> =>
  (await loadRoutedPcbsForConfigs([configId]))[configId] ?? {};

export const saveRoutedPcbs = async (configId: string, entries: Boards) => {
  await enqueueWrite(configId, (store) => store.put(entries, configId));
};

export const deleteConfigRoutedPcbs = async (configId: string) => {
  await enqueueWrite(configId, (store) => store.delete(configId));
};
