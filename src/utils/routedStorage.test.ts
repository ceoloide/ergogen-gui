// @vitest-environment node
import { IDBFactory } from 'fake-indexeddb';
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
});
