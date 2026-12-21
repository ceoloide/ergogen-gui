import type { RoutedEntry } from './autorouting';

type Boards = Record<string, RoutedEntry>;
const STORE = 'byConfig';

/** A blocked upgrade must not stall routing or run a delayed write later. */
const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('ergogen:routed-pcbs', 1);
    let blocked = false;
    request.addEventListener('blocked', () => {
      blocked = true;
      reject();
    });
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => {
      if (blocked) request.result.close();
      else resolve(request.result);
    };
  });

/** Finish on commit, since even a successful request can still be rolled back. */
const transact = async (
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => void
): Promise<boolean> => {
  let db: IDBDatabase | undefined;
  try {
    db = await openDatabase();
    const transaction = db.transaction(STORE, mode);
    return await new Promise<boolean>((resolve) => {
      transaction.oncomplete = () => resolve(true);
      transaction.onabort = () => resolve(false);
      run(transaction.objectStore(STORE));
    });
  } catch {
    // Private browsing, quota limits and tests can leave only the in-memory copy.
    return false;
  } finally {
    db?.close();
  }
};

export const loadRoutedPcbsForConfigs = async (
  configIds: readonly string[]
) => {
  const boards: Record<string, Boards> = {};
  if (!configIds.length) return boards;
  const loaded = await transact('readonly', (store) => {
    for (const id of configIds) {
      const request = store.get(id);
      request.onsuccess = () => {
        if (request.result) boards[id] = request.result;
      };
    }
  });
  return loaded ? boards : {};
};

export const loadRoutedPcbs = async (configId: string): Promise<Boards> =>
  (await loadRoutedPcbsForConfigs([configId]))[configId] ?? {};

export const saveRoutedPcbs = async (configId: string, entries: Boards) => {
  await transact('readwrite', (store) => store.put(entries, configId));
};

export const deleteConfigRoutedPcbs = async (configId: string) => {
  await transact('readwrite', (store) => store.delete(configId));
};
