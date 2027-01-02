// @vitest-environment node
import { IDBFactory } from 'fake-indexeddb';
import {
  BOARD,
  createFakeAutorouter,
  routed,
} from '../../tests/fakeAutorouter';
import { getConfigs } from '../features/configurations/configsStore';
import * as generationAnalytics from '../features/generation/generationAnalytics';
import {
  getGeneration,
  setGenerating,
} from '../features/generation/generationStore';
import {
  clearGenerationNotifications,
  getNotifications,
} from '../shared/notifications/notificationStore';
import {
  connectRouting,
  getRouting,
  startAutoroute,
} from '../features/autorouting/routingStore';
import { getSetting } from '../features/settings/settingsStore';
import type { SavedConfig } from '../features/configurations/configStorage';
import * as analytics from '../shared/analytics/analytics';
import {
  loadRoutedPcbs,
  saveRoutedPcbs,
} from '../features/autorouting/routedStorage';
import {
  createNewConfig,
  deleteConfig,
  duplicateConfig,
  loadPreview,
  savePreviewConfig,
  selectConfig,
  setAutorouting,
  setConfigInput,
  showAddressError,
} from './workspaceActions';

const SAVED_AT = '2026-01-01T00:00:00.000Z';

const storage = new Map<string, string>();
let isRefused = false;

const saved = (id: string): SavedConfig => ({
  id,
  name: id,
  config: `text of ${id}`,
  createdAt: SAVED_AT,
  updatedAt: SAVED_AT,
});

const ids = () => getConfigs().configs.map(({ id }) => id);
const routedNames = () => Object.keys(getRouting().routedPcbs);

/** Routes `board` for the document that is open. */
const routeBoard = async () => {
  const autorouter = createFakeAutorouter();
  connectRouting(autorouter.factory);
  setAutorouting(true);
  startAutoroute('board', { board: BOARD });
  autorouter.callAt(0).resolve(routed());
  await vi.waitFor(() => expect(routedNames()).toEqual(['board_routed']));
};

const storedBoards = async (id: string) =>
  Object.keys(await loadRoutedPcbs(id));

beforeEach(() => {
  storage.clear();
  isRefused = false;
  vi.stubGlobal('indexedDB', new IDBFactory());
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (isRefused) throw new Error('The quota is full');
      storage.set(key, value);
    },
    removeItem: (key: string) => storage.delete(key),
  });
  storage.set(
    'ergogen:multi-config',
    JSON.stringify({
      version: 2,
      activeConfigId: 'a',
      configs: [saved('a'), saved('b')],
    })
  );
  vi.spyOn(analytics, 'trackEvent').mockImplementation(() => {});
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.spyOn(generationAnalytics, 'resetLineage');
});

// The stubbed storage stays, because a read of the stored boards can end after
// its test and then reads the configurations.
afterEach(() => {
  vi.restoreAllMocks();
});

describe('workspaceActions', () => {
  it.each<[string, () => void]>([
    ['selectConfig', () => selectConfig('b')],
    ['selectConfig without a configuration', () => selectConfig(null)],
    ['createNewConfig', () => createNewConfig('new text')],
    ['duplicateConfig', () => duplicateConfig('b')],
    ['deleteConfig of the open one', () => deleteConfig('a')],
    ['loadPreview', () => loadPreview('shared text')],
  ])(
    'drops the outputs, the routed boards and the lineage with %s',
    async (_, open) => {
      await routeBoard();
      setGenerating(true);
      const { version } = getGeneration();

      open();

      expect(getGeneration()).toMatchObject({
        version: version + 1,
        progress: 'none',
      });
      expect(routedNames()).toEqual([]);
      expect(generationAnalytics.resetLineage).toHaveBeenCalledTimes(1);
    }
  );

  it.each<[string, () => void]>([
    ['setConfigInput', () => setConfigInput('edited text')],
    ['deleteConfig of another one', () => deleteConfig('b')],
  ])('keeps the outputs and the routed boards with %s', async (_, change) => {
    await routeBoard();
    const generation = getGeneration();

    change();

    expect(getGeneration()).toBe(generation);
    expect(routedNames()).toEqual(['board_routed']);
  });

  it('reports each change of the list with its new count, but not one that was refused', () => {
    selectConfig('b');
    createNewConfig('new text', 'New');
    duplicateConfig('a');
    deleteConfig('b');
    selectConfig(null);
    selectConfig('gone');
    duplicateConfig('gone');
    deleteConfig('gone');

    expect(vi.mocked(analytics.trackEvent).mock.calls).toEqual([
      ['config_selected', { stored_configs_count: 2 }],
      ['config_created', { stored_configs_count: 3 }],
      ['config_duplicated', { stored_configs_count: 4 }],
      ['config_deleted', { stored_configs_count: 3 }],
    ]);
  });

  it.each([
    ['save', savePreviewConfig, 'shared text'],
    ['edit', () => setConfigInput('edited text'), 'edited text'],
  ])(
    'keeps the routed boards of a preview with the configuration that its %s creates',
    async (_, saveIt, text) => {
      loadPreview('shared text');
      await routeBoard();

      saveIt();

      const { activeConfigId, isPreview, configInput } = getConfigs();
      expect({ isPreview, configInput }).toEqual({
        isPreview: false,
        configInput: text,
      });
      expect(routedNames()).toEqual(['board_routed']);
      await vi.waitFor(async () =>
        expect(await storedBoards(activeConfigId ?? '')).toEqual([
          'board_routed',
        ])
      );
    }
  );

  it.each<[string, () => void]>([
    ['it is open', () => {}],
    ['another one is open', () => selectConfig('b')],
    ['a shared preview is open', () => loadPreview('shared text')],
  ])(
    'deletes the stored boards of a deleted configuration while %s',
    async (_, open) => {
      await routeBoard();
      await vi.waitFor(async () =>
        expect(await storedBoards('a')).toEqual(['board_routed'])
      );
      open();

      deleteConfig('a');

      expect(ids()).toEqual(['b']);
      await vi.waitFor(async () => expect(await storedBoards('a')).toEqual([]));
    }
  );

  it('opens the document and then throws when the browser refuses to store it', () => {
    getConfigs();
    isRefused = true;

    expect(() => selectConfig('b')).toThrow('The quota is full');

    expect(getConfigs().activeConfigId).toBe('b');
    expect(generationAnalytics.resetLineage).toHaveBeenCalledTimes(1);
    expect(analytics.trackEvent).not.toHaveBeenCalled();
  });

  it.each([
    ['the open configuration', 'a'],
    ['another configuration', 'b'],
  ])(
    'keeps everything when the browser refuses to delete %s',
    async (_, id) => {
      await routeBoard();
      await saveRoutedPcbs(id, getRouting().routedPcbs);
      const configs = getConfigs();
      const generation = getGeneration();
      const routing = getRouting();
      const bytes = [...storage];
      isRefused = true;

      expect(() => deleteConfig(id)).toThrow('The quota is full');

      expect(getConfigs()).toBe(configs);
      expect([...storage]).toEqual(bytes);
      expect(getGeneration()).toBe(generation);
      expect(getRouting()).toBe(routing);
      expect(await storedBoards(id)).toEqual(['board_routed']);
      expect(generationAnalytics.resetLineage).not.toHaveBeenCalled();
      expect(analytics.trackEvent).not.toHaveBeenCalledWith(
        'config_deleted',
        expect.anything()
      );
    }
  );

  it('stores a configuration again with the next edit after the browser refused to delete it', () => {
    getConfigs();
    isRefused = true;
    expect(() => deleteConfig('b')).toThrow('The quota is full');
    isRefused = false;

    setConfigInput('edited text');

    expect(
      JSON.parse(storage.get('ergogen:multi-config') ?? 'null').configs
    ).toEqual([
      expect.objectContaining({ id: 'a', config: 'edited text' }),
      saved('b'),
    ]);
  });

  it('hides the routed boards while autorouting is off, and shows the stored ones again', async () => {
    await routeBoard();

    setAutorouting(false);
    expect(getSetting('autorouting')).toBe(false);
    expect(routedNames()).toEqual([]);
    setAutorouting(true);

    await vi.waitFor(() => expect(routedNames()).toEqual(['board_routed']));
  });

  it('keeps an error about the address on screen when a generation starts', () => {
    showAddressError('No such repository');

    clearGenerationNotifications();

    expect(getNotifications()).toMatchObject([
      { source: 'error', message: 'No such repository' },
    ]);
  });
});
