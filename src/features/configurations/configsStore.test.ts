// @vitest-environment node
import {
  getNotifications,
  resetNotifications,
} from '../../shared/notifications/notificationStore';
import type { SavedConfig } from './configStorage';
import * as analytics from '../../shared/analytics/analytics';
import {
  dispatchConfigs,
  getConfigs,
  pruneConfigBackups,
  renameConfig,
  resetConfigs,
  savePreviewSvg,
  subscribeToConfigs,
  updateRealtimeConfigInput,
  upgradeStoredConfigs,
} from './configsStore';

const CONFIGS_KEY = 'ergogen:multi-config';
const DELETED_KEY = 'ergogen:deleted-config';
const EARLIER = '2026-01-01T00:00:00.000Z';
const NOW = '2026-02-02T00:00:00.000Z';
const DAY_MS = 24 * 60 * 60 * 1000;

const storage = new Map<string, string>();
/** The keys that the browser refuses to write. */
const refused = new Set<string>();

const saved = (id: string, change: Partial<SavedConfig> = {}): SavedConfig => ({
  id,
  name: id,
  config: `text of ${id}`,
  createdAt: EARLIER,
  updatedAt: EARLIER,
  ...change,
});

const A = saved('a');
const B = saved('b');

/** Stores the configurations as an earlier visit left them. */
const storeConfigs = (
  configs: SavedConfig[],
  activeConfigId: string | null = 'a',
  version = 2
) =>
  storage.set(
    CONFIGS_KEY,
    JSON.stringify({ version, activeConfigId, configs })
  );

const stored = (key = CONFIGS_KEY) => JSON.parse(storage.get(key) ?? 'null');

const openPreview = () =>
  dispatchConfigs({ type: 'loadPreview', config: 'shared text' });

const reportedErrors = () => vi.mocked(analytics.trackError).mock.calls;

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(NOW) });
  vi.spyOn(analytics, 'trackEvent').mockImplementation(() => {});
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (refused.has(key)) throw new Error('Full');
      storage.set(key, value);
    },
    removeItem: (key: string) => storage.delete(key),
  });
});

afterEach(() => {
  storage.clear();
  refused.clear();
  resetConfigs();
  resetNotifications();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('the first read', () => {
  it('starts empty on the first visit, and writes nothing', () => {
    expect(getConfigs()).toMatchObject({
      configs: [],
      activeConfigId: null,
      configInput: '',
      isPreview: false,
    });
    expect(storage.size).toBe(0);
  });

  it('opens the configuration that was active', () => {
    storeConfigs([A, B], 'b');

    expect(getConfigs()).toMatchObject({
      configs: [A, B],
      activeConfigId: 'b',
      configInput: 'text of b',
      realtimeConfigInput: 'text of b',
    });
  });

  it('copies the text of a release that kept one configuration', () => {
    storage.set('ergogen:config', JSON.stringify('old text'));

    const { configs, activeConfigId } = getConfigs();

    expect(configs).toEqual([
      expect.objectContaining({ name: 'Legacy Config', config: 'old text' }),
    ]);
    expect(activeConfigId).toBe(configs[0]?.id);
    expect(stored()).toEqual({ version: 2, activeConfigId, configs });
    expect(storage.has('ergogen:config')).toBe(false);
  });

  it('reports stored text that it cannot read, and starts empty', () => {
    storage.set(CONFIGS_KEY, '{"configs": [');

    expect(getConfigs().configs).toEqual([]);
    expect(reportedErrors()).toEqual([
      [
        expect.any(SyntaxError),
        false,
        'config_storage',
        'CONFIG_STORAGE_FAILED',
      ],
    ]);
  });

  it('throws when the browser refuses to read, and does not start empty', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('Denied');
      },
    });

    expect(getConfigs).toThrow('Denied');
  });
});

describe('dispatchConfigs', () => {
  it('stores the bytes that earlier releases store', () => {
    storeConfigs([A]);

    const { createdId } = dispatchConfigs({
      type: 'createNewConfig',
      config: 'new text',
    });

    expect(storage.get(CONFIGS_KEY)).toBe(
      `{"version":2,"activeConfigId":"${createdId}","configs":[` +
        `${JSON.stringify(A)},{"id":"${createdId}","name":"Untitled 1",` +
        `"config":"new text","createdAt":"${NOW}","updatedAt":"${NOW}"}]}`
    );
  });

  it('shows the new state to each reader at once', () => {
    storeConfigs([A, B]);
    const seen: string[] = [];
    const unsubscribe = subscribeToConfigs(() =>
      seen.push(getConfigs().configInput)
    );

    dispatchConfigs({ type: 'selectConfig', id: 'b' });
    openPreview();
    dispatchConfigs({ type: 'savePreviewConfig' });
    unsubscribe();
    dispatchConfigs({ type: 'selectConfig', id: 'a' });

    expect(seen).toEqual(['text of b', 'shared text', 'shared text']);
    expect(getConfigs().configs.at(-1)).toMatchObject({
      name: 'Shared Config 1',
      config: 'shared text',
    });
  });

  it('neither stores nor tells about an action that changes nothing', () => {
    storeConfigs([A]);
    const before = getConfigs();
    storage.delete(CONFIGS_KEY);
    const listener = vi.fn();
    const unsubscribe = subscribeToConfigs(listener);

    const { rejection } = dispatchConfigs({ type: 'selectConfig', id: 'x' });
    unsubscribe();

    expect(rejection).toBe('notFound');
    expect(getConfigs()).toBe(before);
    expect(listener).not.toHaveBeenCalled();
    expect(storage.size).toBe(0);
  });

  it('stores neither a preview nor the text that is being typed', () => {
    storeConfigs([A]);
    const before = storage.get(CONFIGS_KEY);

    updateRealtimeConfigInput('half typed');
    expect(getConfigs()).toMatchObject({
      configInput: 'text of a',
      realtimeConfigInput: 'half typed',
    });
    openPreview();

    expect(storage.get(CONFIGS_KEY)).toBe(before);
  });

  it('keeps an edit that the browser refuses to store, and says so', () => {
    storeConfigs([A]);
    refused.add(CONFIGS_KEY);

    const { stored: result } = dispatchConfigs({
      type: 'setConfigInput',
      config: 'edited',
    });

    expect(result).toMatchObject({ ok: false, error: { kind: 'write' } });
    expect(getConfigs().configInput).toBe('edited');
    expect(stored().configs).toEqual([A]);
  });
});

describe('the copies of deleted configurations', () => {
  const deleteA = () => dispatchConfigs({ type: 'deleteConfig', id: 'a' });

  it('keeps a copy of a deleted configuration', () => {
    storeConfigs([A, B]);

    deleteA();

    expect(stored(DELETED_KEY)).toEqual({
      version: 1,
      configs: [{ ...A, deletedAt: NOW }],
    });
    expect(stored()).toEqual({
      version: 2,
      activeConfigId: null,
      configs: [B],
    });
  });

  it('keeps no copy of a configuration that is still stored', () => {
    storeConfigs([A, B]);
    refused.add(CONFIGS_KEY);

    expect(deleteA().stored.ok).toBe(false);
    expect(storage.has(DELETED_KEY)).toBe(false);
  });

  it('changes nothing when the browser refuses to store a deletion', () => {
    storeConfigs([A, B]);
    const before = getConfigs();
    const bytes = storage.get(CONFIGS_KEY);
    const listener = vi.fn();
    const unsubscribe = subscribeToConfigs(listener);
    refused.add(CONFIGS_KEY);

    const change = deleteA();
    unsubscribe();

    expect(change).toEqual({
      state: before,
      shouldPersist: false,
      shouldResetLineage: false,
      shouldClearResults: false,
      stored: { ok: false, error: expect.objectContaining({ kind: 'write' }) },
    });
    expect(getConfigs()).toBe(before);
    expect(storage.get(CONFIGS_KEY)).toBe(bytes);
    expect(listener).not.toHaveBeenCalled();
  });

  it('deletes a configuration also when it cannot keep a copy, and reports it', () => {
    storeConfigs([A, B]);
    refused.add(DELETED_KEY);

    expect(deleteA().stored.ok).toBe(true);
    expect(getConfigs().configs).toEqual([B]);
    expect(reportedErrors()).toHaveLength(1);
  });

  it('drops copies older than 90 days, and all but the 100 latest', () => {
    const daysAgo = (days: number) =>
      new Date(Date.parse(NOW) - days * DAY_MS).toISOString();
    const copies = Array.from({ length: 102 }, (_, index) => ({
      ...saved(`copy-${index}`, { updatedAt: daysAgo(200 - index) }),
      deletedAt: daysAgo(90),
    }));
    const expired = { ...saved('expired'), deletedAt: daysAgo(91) };
    storage.set(
      DELETED_KEY,
      JSON.stringify({ version: 1, configs: [expired, ...copies] })
    );

    pruneConfigBackups();

    expect(stored(DELETED_KEY).configs).toEqual(copies.slice(2));
  });

  it('reports copies that it cannot read, and leaves them', () => {
    storage.set(DELETED_KEY, '{');

    pruneConfigBackups();

    expect(storage.get(DELETED_KEY)).toBe('{');
    expect(reportedErrors()).toHaveLength(1);
  });
});

describe('renameConfig', () => {
  const messages = () => getNotifications().map(({ message }) => message);

  it('stores the new name, and reports only how many configurations exist', () => {
    storeConfigs([A, B]);

    expect(renameConfig('a', ' Corne ')).toBe(true);

    expect(stored().configs[0]).toEqual({
      ...A,
      name: 'Corne',
      updatedAt: NOW,
    });
    expect(vi.mocked(analytics.trackEvent).mock.calls).toEqual([
      ['config_renamed', { stored_configs_count: 2 }],
    ]);
  });

  it.each([
    ['', 'Configuration name cannot be empty'],
    [' B ', 'A configuration named "B" already exists.'],
  ])('refuses the name "%s" and says why', (name, message) => {
    storeConfigs([A, B]);

    expect(renameConfig('a', name)).toBe(false);

    expect(messages()).toEqual([message]);
    expect(getConfigs().configs).toEqual([A, B]);
  });

  it('accepts the same name and refuses a missing configuration, without a message', () => {
    storeConfigs([A]);

    expect(renameConfig('a', 'a')).toBe(true);
    expect(renameConfig('missing', 'c')).toBe(false);
    expect(messages()).toEqual([]);
    expect(analytics.trackEvent).not.toHaveBeenCalled();
  });

  it('throws when the browser refuses to store the name', () => {
    storeConfigs([A]);
    refused.add(CONFIGS_KEY);

    expect(() => renameConfig('a', 'c')).toThrow('Full');
    expect(analytics.trackEvent).not.toHaveBeenCalled();
  });
});

describe('the images of configurations from an older release', () => {
  const illustrated = saved('c', { previewSvg: '<svg>c</svg>' });

  it.each([
    ['version 1', () => storeConfigs([A, B, illustrated], 'a', 1)],
    [
      'the editor text',
      () => {
        storeConfigs([A, B, illustrated]);
        storage.set('ergogen:config', JSON.stringify('text of a'));
        storage.set(
          CONFIGS_KEY,
          storage
            .get(CONFIGS_KEY)!
            .replace('"name":"a"', '"name":"Legacy Config"')
        );
      },
    ],
  ])(
    'stores %s as version 2 and names those without an image',
    (_case, arrange) => {
      arrange();

      expect(upgradeStoredConfigs().map(({ id }) => id)).toEqual(['a', 'b']);
      expect(stored().version).toBe(2);

      resetConfigs();
      expect(upgradeStoredConfigs()).toEqual([]);
    }
  );

  it('upgrades storage once, and names no image a second time', () => {
    storeConfigs([A, B], 'a', 1);
    upgradeStoredConfigs();
    storage.clear();

    const again = upgradeStoredConfigs();

    expect(again).toEqual([]);
    expect(storage.size).toBe(0);
  });

  it('tries the upgrade again after the browser refuses to store it', () => {
    storeConfigs([A, B], 'a', 1);
    getConfigs();
    refused.add(CONFIGS_KEY);
    expect(upgradeStoredConfigs).toThrow('Full');
    refused.clear();

    const retried = upgradeStoredConfigs();

    expect(retried).toEqual([A, B]);
    expect(stored().version).toBe(2);
  });

  it.each([
    ['a shared preview is open', openPreview],
    [
      'no configuration is open',
      () => dispatchConfigs({ type: 'selectConfig', id: null }),
    ],
    [
      'another configuration is open',
      () => dispatchConfigs({ type: 'selectConfig', id: 'a' }),
    ],
  ])('keeps an image that arrives while %s', (_case, open) => {
    storeConfigs([A, B], 'a', 1);
    open();
    const before = getConfigs();

    savePreviewSvg('b', '<svg>b</svg>');

    const configs = [A, { ...B, previewSvg: '<svg>b</svg>' }];
    expect(getConfigs()).toEqual({ ...before, configs });
    expect(stored()).toEqual({
      version: 2,
      activeConfigId: before.activeConfigId,
      configs,
    });
  });

  it('drops the image of a configuration that was deleted meanwhile', () => {
    storeConfigs([A, B], 'a', 1);
    dispatchConfigs({ type: 'deleteConfig', id: 'b' });
    const before = getConfigs();

    savePreviewSvg('b', '<svg>b</svg>');

    expect(getConfigs()).toBe(before);
  });

  it('only reports an image that the browser refuses to store', () => {
    storeConfigs([A]);
    getConfigs();
    refused.add(CONFIGS_KEY);

    savePreviewSvg('a', '<svg>a</svg>');

    expect(getConfigs().configs[0]?.previewSvg).toBe('<svg>a</svg>');
    expect(reportedErrors()).toHaveLength(1);
  });
});
