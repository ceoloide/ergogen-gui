import { readJson } from './browserStorage';
import {
  migrateConfigStorage,
  readStoredConfigs,
  saveStoredConfigs,
  writeMigratedConfigs,
  type SavedConfig,
} from '../../features/configurations/configStorage';
import {
  pruneDeletedConfigs,
  saveDeletedConfig,
} from '../../features/configurations/deletedConfigs';
import {
  readStoredInjections,
  saveStoredInjections,
} from '../../features/injections/injectionStorage';

// Key names are literal text here: browsers of existing users hold data under
// them, so a test that imports the constants would not notice a rename.
const savedConfig: SavedConfig = {
  id: 'saved-id',
  name: 'Tastatur "ü" ⌨️',
  config: 'units:\n  kx: 18\n',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-02T00:00:00.000Z',
  previewSvg: '<svg width="284px"></svg>',
};
const savedConfigText =
  '{"id":"saved-id","name":"Tastatur \\"ü\\" ⌨️","config":"units:\\n  kx: 18\\n","createdAt":"2026-01-01T00:00:00.000Z","updatedAt":"2026-01-02T00:00:00.000Z","previewSvg":"<svg width=\\"284px\\"></svg>"}';
const now = new Date('2026-11-27T12:00:00.000Z');

/**
 * How release 0.23 reads `ergogen:multi-config`. Keep it as it is: a browser
 * tab that still runs that release reads what this one writes.
 */
const readWithRelease023 = (loadTime: string) => {
  const parsed = JSON.parse(localStorage.getItem('ergogen:multi-config')!);
  if (!parsed || typeof parsed.version !== 'number') return null;
  const configs = (parsed.configs || []).map((cfg: Partial<SavedConfig>) => ({
    ...cfg,
    createdAt: cfg.createdAt || loadTime,
    updatedAt: cfg.updatedAt || loadTime,
  }));
  return { ...parsed, configs };
};

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe('stored configurations', () => {
  it('writes the bytes of release 0.23, which its reader and the current one accept', () => {
    // Arrange
    const container = {
      version: 2,
      activeConfigId: savedConfig.id,
      configs: [savedConfig],
    };

    // Act
    const saved = saveStoredConfigs(container);

    // Assert
    expect(saved.ok).toBe(true);
    expect(localStorage.getItem('ergogen:multi-config')).toBe(
      `{"version":2,"activeConfigId":"saved-id","configs":[${savedConfigText}]}`
    );
    expect(readWithRelease023(now.toISOString())).toEqual(container);
    const stored = readStoredConfigs();
    if (!stored.ok) throw stored.error.cause;
    expect(
      migrateConfigStorage(stored.value, now.toISOString(), () => 'new-id')
    ).toEqual({ container, stored: stored.value, readError: undefined });
  });

  it.each([
    ['parse', '{"configs": [', SyntaxError],
    ['shape', '{"version":2,"configs":[null]}', TypeError],
  ])(
    'gives a %s error for the corrupted text %s and keeps the text',
    (kind, multiConfig, cause) => {
      const stored = { multiConfig, legacyConfig: null, singleConfig: null };

      const migration = migrateConfigStorage(
        stored,
        now.toISOString(),
        () => 'new-id'
      );

      expect(migration.readError).toEqual({
        kind,
        key: 'ergogen:multi-config',
        cause: expect.any(cause),
      });
      expect(migration.container.configs).toEqual([]);
      expect(migration.stored).toEqual(stored);
    }
  );

  it('keeps the legacy keys when the browser refuses to store the migrated container', () => {
    // Arrange
    localStorage.setItem('LOCAL_STORAGE_CONFIG', '"older"');
    localStorage.setItem('ergogen:config', '"newer"');
    const stored = readStoredConfigs();
    if (!stored.ok) throw stored.error.cause;
    const migration = migrateConfigStorage(
      stored.value,
      now.toISOString(),
      () => 'new-id'
    );
    const full = new DOMException('full', 'QuotaExceededError');
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw full;
    });

    // Act
    const written = writeMigratedConfigs(stored.value, migration.stored);

    // Assert
    expect(written).toEqual({
      ok: false,
      error: { kind: 'write', key: 'ergogen:multi-config', cause: full },
    });
    expect(localStorage.getItem('LOCAL_STORAGE_CONFIG')).toBe('"older"');
    expect(localStorage.getItem('ergogen:config')).toBe('"newer"');
  });
});

describe('deleted configurations', () => {
  it('writes the bytes of release 0.23 when it adds a copy and when it prunes', () => {
    const copy = savedConfigText.replace(
      /}$/,
      ',"deletedAt":"2026-11-27T12:00:00.000Z"}'
    );

    saveDeletedConfig(savedConfig, now);
    saveDeletedConfig(savedConfig, now);
    const added = localStorage.getItem('ergogen:deleted-config');
    pruneDeletedConfigs(now);

    expect(added).toBe(`{"version":1,"configs":[${copy},${copy}]}`);
    expect(localStorage.getItem('ergogen:deleted-config')).toBe(added);
  });

  it('gives a typed error for corrupted text and does not overwrite it', () => {
    localStorage.setItem('ergogen:deleted-config', '{"configs": [');
    const failure = {
      ok: false,
      error: {
        kind: 'parse',
        key: 'ergogen:deleted-config',
        cause: expect.any(SyntaxError),
      },
    };

    expect(saveDeletedConfig(savedConfig, now)).toEqual(failure);
    expect(pruneDeletedConfigs(now)).toEqual(failure);
    expect(localStorage.getItem('ergogen:deleted-config')).toBe(
      '{"configs": ['
    );
  });
});

describe('stored injections', () => {
  it('writes the bytes of release 0.23 and reads them back', () => {
    const injections = [['footprint', 'ü/key', "module.exports = '\n'"]];

    const saved = saveStoredInjections(injections);

    expect(saved.ok).toBe(true);
    expect(localStorage.getItem('ergogen:injection')).toBe(
      '[["footprint","ü/key","module.exports = \'\\n\'"]]'
    );
    expect(readStoredInjections()).toEqual({ ok: true, value: injections });
  });

  it.each([
    ['parse', '[["footprint"', SyntaxError],
    ['shape', '{"0":["footprint","key",""]}', TypeError],
  ])(
    'gives a %s error for the corrupted text %s and keeps the text',
    (kind, text, cause) => {
      localStorage.setItem('ergogen:injection', text);

      expect(readStoredInjections()).toEqual({
        ok: false,
        error: { kind, key: 'ergogen:injection', cause: expect.any(cause) },
      });
      expect(localStorage.getItem('ergogen:injection')).toBe(text);
    }
  );
});

describe('readJson', () => {
  it.each(['ergogen:settings', 'ergogen:consent:sendUsageMetrics'])(
    'gives a parse error for corrupted text under %s',
    (key) => {
      localStorage.setItem(key, '{"debug":');

      expect(readJson(key)).toEqual({
        ok: false,
        error: { kind: 'parse', key, cause: expect.any(SyntaxError) },
      });
    }
  );

  it('tells a missing or empty key from a stored null', () => {
    localStorage.setItem('empty', '');
    localStorage.setItem('null', 'null');

    expect(readJson('missing')).toEqual({ ok: true, value: undefined });
    expect(readJson('empty')).toEqual({ ok: true, value: undefined });
    expect(readJson('null')).toEqual({ ok: true, value: null });
  });
});
