// @vitest-environment node
import {
  getInjections,
  loadInjections,
  resetInjections,
  setInjections,
  subscribeToInjections,
} from './injectionStore';

const KEY = 'ergogen:injection';
const SWITCH = ['footprint', 'switch', 'module.exports = {}'];
const DIODE = ['footprint', 'diode', 'module.exports = {}'];

const storage = new Map<string, string>();
let isRefused = false;

const stored = () => JSON.parse(storage.get(KEY) ?? 'null');

beforeEach(() => {
  storage.clear();
  isRefused = false;
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (isRefused) throw new Error('The quota is full');
      storage.set(key, value);
    },
  });
});

afterEach(() => vi.unstubAllGlobals());

describe('injectionStore', () => {
  it('gives the stored injections, as the same array on each read', () => {
    storage.set(KEY, JSON.stringify([SWITCH]));

    const injections = getInjections();

    expect(injections).toEqual([SWITCH]);
    expect(getInjections()).toBe(injections);
  });

  it.each([
    ['nothing', undefined],
    ['text that is not JSON', '['],
    ['JSON that is not a list', '{}'],
  ])('starts with the initial injections when storage has %s', (_, text) => {
    if (text !== undefined) storage.set(KEY, text);

    loadInjections([DIODE]);

    expect(getInjections()).toEqual([DIODE]);
  });

  it('prefers the stored injections to the initial ones, and reads them again on each load', () => {
    storage.set(KEY, JSON.stringify([SWITCH]));
    loadInjections([]);
    expect(getInjections()).toEqual([SWITCH]);

    storage.set(KEY, JSON.stringify([SWITCH, DIODE]));
    loadInjections([]);

    expect(getInjections()).toEqual([SWITCH, DIODE]);
  });

  it('stores a change and tells each listener until it unsubscribes', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToInjections(listener);

    setInjections([SWITCH]);
    unsubscribe();
    setInjections([DIODE]);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(getInjections()).toEqual([DIODE]);
    expect(stored()).toEqual([DIODE]);
  });

  it('keeps the injections when the browser refuses to store a change', () => {
    setInjections([SWITCH]);
    const listener = vi.fn();
    const unsubscribe = subscribeToInjections(listener);
    isRefused = true;

    setInjections([DIODE]);
    unsubscribe();

    expect(getInjections()).toEqual([SWITCH]);
    expect(stored()).toEqual([SWITCH]);
    expect(listener).not.toHaveBeenCalled();
  });

  it('loads what is stored after a reset', () => {
    setInjections([SWITCH]);
    storage.set(KEY, JSON.stringify([DIODE]));

    resetInjections();

    expect(getInjections()).toEqual([DIODE]);
  });
});
