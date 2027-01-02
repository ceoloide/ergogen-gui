import { DEFAULT_AUTOROUTING_SETTINGS } from '../../shared/lib/jlcpcbRules';
import { SETTINGS, type SettingKey } from './settingsRegistry';
import { getSetting, resetSettings, setSetting } from './settingsStore';

const SETTINGS_KEY = 'ergogen:settings';
const CONSENT_KEY = 'ergogen:consent:sendUsageMetrics';

const DEFAULTS = {
  debug: false,
  autoGen: true,
  autoGen3D: true,
  kicanvasPreview: true,
  stlPreview: true,
  autorouting: false,
  sendUsageMetrics: true,
};

const allSettings = () =>
  Object.fromEntries(
    (Object.keys(SETTINGS) as SettingKey[]).map((key) => [key, getSetting(key)])
  );

const stored = () => JSON.parse(localStorage.getItem(SETTINGS_KEY)!);

const refuseWritesTo = (...keys: string[]) => {
  const setItem = Storage.prototype.setItem;
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (
    this: Storage,
    key,
    value
  ) {
    if (keys.includes(key)) throw new DOMException('Full');
    setItem.call(this, key, value);
  });
};

describe('settings store', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('gives the defaults on the first visit, and stores the switches', () => {
    expect(allSettings()).toEqual({
      ...DEFAULTS,
      autoroutingSettings: DEFAULT_AUTOROUTING_SETTINGS,
    });
    expect(localStorage.getItem(SETTINGS_KEY)).toBe(JSON.stringify(DEFAULTS));
  });

  it.each(Object.entries(DEFAULTS))(
    'takes %s from the key of an older release',
    (key, value) => {
      // Consent ignores an older `true`, so its opposite is a real choice too.
      localStorage.setItem(`ergogen:config:${key}`, String(!value));

      expect(allSettings()).toMatchObject({ ...DEFAULTS, [key]: !value });
      expect(stored()).toEqual({ ...DEFAULTS, [key]: !value });
    }
  );

  it('prefers the settings object to the older keys, also for a setting it lacks', () => {
    localStorage.setItem('ergogen:config:debug', 'true');
    localStorage.setItem(SETTINGS_KEY, '{"autoGen":false}');

    expect(allSettings()).toMatchObject({ ...DEFAULTS, autoGen: false });
    expect(localStorage.getItem(SETTINGS_KEY)).toBe('{"autoGen":false}');
  });

  it('repairs each stored setting that is not valid, and keeps members it does not know', () => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        autoGen: false,
        stlPreview: 'no',
        autoroutingSettings: { trackWidthMm: 0.3, seed: 'x' },
        newer: { a: 1 },
      })
    );

    expect(allSettings()).toMatchObject({
      autoGen: false,
      stlPreview: true,
      autoroutingSettings: {
        ...DEFAULT_AUTOROUTING_SETTINGS,
        trackWidthMm: 0.3,
      },
    });
    setSetting('debug', true);
    expect(stored()).toEqual({
      autoGen: false,
      autoroutingSettings: { trackWidthMm: 0.3, seed: 'x' },
      newer: { a: 1 },
      debug: true,
    });
  });

  it.each(['{"debug":tr', '[1, 2]', 'null'])(
    'gives the defaults for the unusable text %s, and keeps it until a change',
    (text) => {
      localStorage.setItem(SETTINGS_KEY, text);

      expect(allSettings()).toMatchObject(DEFAULTS);
      expect(localStorage.getItem(SETTINGS_KEY)).toBe(text);
      setSetting('debug', true);
      expect(stored()).toEqual({ ...DEFAULTS, debug: true });
    }
  );

  it('gives each changed setting back after a reload', () => {
    // Arrange
    const switches = Object.entries(DEFAULTS) as [
      keyof typeof DEFAULTS,
      boolean,
    ][];
    const autoroutingSettings = { ...DEFAULT_AUTOROUTING_SETTINGS, seed: 7 };

    // Act
    for (const [key, value] of switches) setSetting(key, !value);
    setSetting('autoroutingSettings', autoroutingSettings);
    resetSettings();

    // Assert
    expect(allSettings()).toEqual({
      ...Object.fromEntries(switches.map(([key, value]) => [key, !value])),
      autoroutingSettings,
    });
    expect(localStorage.getItem(CONSENT_KEY)).toBe('false');
  });

  it('leaves a setting as it was when the browser refuses to store it', () => {
    getSetting('debug');
    refuseWritesTo(SETTINGS_KEY);

    setSetting('debug', true);

    expect(getSetting('debug')).toBe(false);
  });

  it('turns the consent off even when the browser stores neither copy of it', () => {
    getSetting('sendUsageMetrics');
    refuseWritesTo(SETTINGS_KEY, CONSENT_KEY);

    setSetting('sendUsageMetrics', false);

    expect(getSetting('sendUsageMetrics')).toBe(false);
    vi.restoreAllMocks();
    // Storing the consent again ends the choice kept in memory.
    setSetting('sendUsageMetrics', true);
    expect(localStorage.getItem(CONSENT_KEY)).toBe('true');
  });
});
