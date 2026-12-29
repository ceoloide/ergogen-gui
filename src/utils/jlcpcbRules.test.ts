// @vitest-environment node
import {
  DEFAULT_AUTOROUTING_SETTINGS,
  buildRuleOptionsFromSettings,
  parseExtraRulesJson,
  sanitizeAutoroutingSettings,
  serializeAutoroutingSettings,
} from './jlcpcbRules';

const JLCPCB_RULE_OPTIONS = {
  edgeClearance: 200,
  holeClearance: 200,
  minNeckWidth: 150,
  allNetClasses: {
    width: 150,
    clearance: 200,
    via: { diameter: 560, drill: 300 },
  },
  minimums: { width: 100, clearance: 100, viaDiameter: 250, viaDrill: 150 },
};

describe('buildRuleOptionsFromSettings', () => {
  it('turns the default settings into the JLCPCB rules in micrometres, with no power net class', () => {
    // Act
    const layers = buildRuleOptionsFromSettings(DEFAULT_AUTOROUTING_SETTINGS);

    // Assert
    expect(layers).toEqual([JLCPCB_RULE_OPTIONS]);
  });

  it('rounds millimetres to whole micrometres', () => {
    // Arrange
    const settings = { ...DEFAULT_AUTOROUTING_SETTINGS, trackWidthMm: 0.2504 };

    // Act
    const [rules] = buildRuleOptionsFromSettings(settings);

    // Assert
    expect(rules?.allNetClasses?.width).toBe(250);
  });

  it('lays the advanced rules over the rules of the settings', () => {
    // Arrange
    const settings = {
      ...DEFAULT_AUTOROUTING_SETTINGS,
      extraRulesJson:
        '{"allNetClasses": {"width": 250}, "allowStackedVias": false}',
    };

    // Act
    const layers = buildRuleOptionsFromSettings(settings);

    // Assert
    expect(layers).toEqual([
      JLCPCB_RULE_OPTIONS,
      { allNetClasses: { width: 250 }, allowStackedVias: false },
    ]);
  });

  it('throws an ExtraRulesError for advanced rules that are not JSON', () => {
    // Arrange
    const settings = { ...DEFAULT_AUTOROUTING_SETTINGS, extraRulesJson: '{' };

    // Act / Assert
    expect(() => buildRuleOptionsFromSettings(settings)).toThrow(
      expect.objectContaining({
        name: 'ExtraRulesError',
        message: expect.stringContaining('not valid JSON'),
      })
    );
  });
});

describe('parseExtraRulesJson', () => {
  it.each(['', '   \n'])('has no rules for blank text %j', (text) => {
    // Act / Assert
    expect(parseExtraRulesJson(text)).toEqual({});
  });

  it('reads a JSON object as rule options', () => {
    // Act / Assert
    expect(parseExtraRulesJson('{"edgeClearance": 300}')).toEqual({
      rules: { edgeClearance: 300 },
    });
  });

  it('reports malformed JSON at once, without throwing', () => {
    // Act
    const parsed = parseExtraRulesJson('{"edgeClearance": }');

    // Assert
    expect(parsed.rules).toBeUndefined();
    expect(parsed.error).toMatch(/^The advanced rules are not valid JSON: /);
  });

  it.each(['[]', 'null', '42', '"rules"'])(
    'reports JSON that is not an object: %s',
    (text) => {
      // Act / Assert
      expect(parseExtraRulesJson(text)).toEqual({
        error: 'The advanced rules must be a JSON object.',
      });
    }
  );
});

describe('sanitizeAutoroutingSettings', () => {
  it('keeps valid settings as they are', () => {
    // Arrange
    const settings = {
      ...DEFAULT_AUTOROUTING_SETTINGS,
      trackWidthMm: 0.25,
      extraRulesJson: '{}',
      maxPasses: 50,
      timeLimitSeconds: 60,
      seed: 0,
    };

    // Act / Assert
    expect(sanitizeAutoroutingSettings(settings)).toEqual(settings);
  });

  it.each([undefined, null, 'settings', []])(
    'gives the defaults for %j',
    (raw) => {
      // Act / Assert
      expect(sanitizeAutoroutingSettings(raw)).toEqual(
        DEFAULT_AUTOROUTING_SETTINGS
      );
    }
  );

  it.each([-0.2, 0, 0.0004, Number.NaN, Infinity, 1e308, '0.2'])(
    'gives a length of %s its default',
    (value) => {
      // Act
      const settings = sanitizeAutoroutingSettings({ clearanceMm: value });

      // Assert
      expect(settings.clearanceMm).toBe(
        DEFAULT_AUTOROUTING_SETTINGS.clearanceMm
      );
    }
  );

  it('gives both via sizes their defaults when the drill is not below the diameter', () => {
    // Act
    const settings = sanitizeAutoroutingSettings({
      viaDiameterMm: 0.4,
      viaDrillMm: 0.4,
    });

    // Assert
    expect(settings.viaDiameterMm).toBe(0.56);
    expect(settings.viaDrillMm).toBe(0.3);
  });

  it('gives both smallest via sizes their defaults when the drill is not below the diameter', () => {
    // Act
    const settings = sanitizeAutoroutingSettings({
      minViaDiameterMm: 0.2,
      minViaDrillMm: 0.3,
    });

    // Assert
    expect(settings.minViaDiameterMm).toBe(0.25);
    expect(settings.minViaDrillMm).toBe(0.15);
  });

  it('narrows a neck wider than the track to the track width', () => {
    // Act
    const settings = sanitizeAutoroutingSettings({
      trackWidthMm: 0.12,
      minNeckWidthMm: 0.2,
    });

    // Assert
    expect(settings.minNeckWidthMm).toBe(0.12);
  });

  it.each([
    ['maxPasses', -5, 1],
    ['maxPasses', 10_000, 2000],
    ['maxPasses', 12.6, 13],
    ['timeLimitSeconds', 1, 10],
    ['timeLimitSeconds', 3600, 1800],
    ['seed', -1, 0],
    ['seed', 2.4, 2],
  ])('keeps %s = %s within bounds as %s', (key, value, expected) => {
    // Act
    const settings = sanitizeAutoroutingSettings({ [key]: value });

    // Assert
    expect(settings[key as 'maxPasses' | 'timeLimitSeconds' | 'seed']).toBe(
      expected
    );
  });

  it.each(['maxPasses', 'timeLimitSeconds', 'seed'] as const)(
    'gives %s its default when it is not a number',
    (key) => {
      // Act
      const settings = sanitizeAutoroutingSettings({ [key]: '7' });

      // Assert
      expect(settings[key]).toBe(DEFAULT_AUTOROUTING_SETTINGS[key]);
    }
  );

  it('drops advanced rules that are not text', () => {
    // Act / Assert
    expect(
      sanitizeAutoroutingSettings({ extraRulesJson: { width: 1 } })
        .extraRulesJson
    ).toBe('');
  });
});

describe('serializeAutoroutingSettings', () => {
  it('gives equal settings the same text whatever the order of their keys', () => {
    // Arrange
    const reversed = Object.fromEntries(
      Object.entries(DEFAULT_AUTOROUTING_SETTINGS).reverse()
    ) as typeof DEFAULT_AUTOROUTING_SETTINGS;

    // Act / Assert
    expect(serializeAutoroutingSettings(reversed)).toBe(
      serializeAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS)
    );
  });

  it('changes when a setting changes', () => {
    // Act / Assert
    expect(
      serializeAutoroutingSettings({ ...DEFAULT_AUTOROUTING_SETTINGS, seed: 2 })
    ).not.toBe(serializeAutoroutingSettings(DEFAULT_AUTOROUTING_SETTINGS));
  });
});
