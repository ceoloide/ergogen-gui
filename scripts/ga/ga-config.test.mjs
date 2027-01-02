import { readFileSync } from 'node:fs';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { gaConfig } from './ga-config.mjs';
import { analyzeConfiguration } from '../../src/features/generation/configAnalyzer';
import { trackEvent, trackError } from '../../src/shared/analytics/analytics';
import { collectEventParameters } from './collect-event-parameters.mjs';
import { EVENT_TYPES_FILE, renderEventTypes } from './generate-event-types.mjs';

// Parameters GA4 understands natively, so they need no registration.
const BUILT_IN_PARAMETERS = new Set([
  'page_location',
  'page_path',
  'page_referrer',
]);

const dimensionNames = gaConfig.customDimensions.map((d) => d.parameterName);
const metricNames = gaConfig.customMetrics.map((m) => m.parameterName);
const registered = new Set([...dimensionNames, ...metricNames]);

const unregistered = (params) =>
  Object.keys(params).filter(
    (key) => !registered.has(key) && !BUILT_IN_PARAMETERS.has(key)
  );

const analyzeKeyboard = () =>
  analyzeConfiguration(
    'points:\n  zones:\n    matrix:\n      columns:\n        a:\n      rows:\n        b:\n',
    '{}',
    10,
    'previous'
  );

describe('gaConfig', () => {
  it('registers each parameter once, as either a dimension or a metric', () => {
    // Arrange
    const all = [...dimensionNames, ...metricNames];

    // Act
    const duplicates = all.filter((name, index) => all.indexOf(name) !== index);

    // Assert
    expect(duplicates).toEqual([]);
  });

  it('never lists a retired parameter or key event as active', () => {
    // Arrange
    const { retired } = gaConfig;

    // Act
    const revived = [
      ...retired.customDimensions.filter((name) => registered.has(name)),
      ...retired.customMetrics.filter((name) => registered.has(name)),
      ...retired.keyEvents.filter((name) => gaConfig.keyEvents.includes(name)),
    ];

    // Assert
    expect(revived).toEqual([]);
  });

  it('stays within the GA4 standard property limits', () => {
    // Arrange
    const limit = 50;

    // Act
    const counts = [dimensionNames.length, metricNames.length];

    // Assert
    expect(counts[0]).toBeLessThanOrEqual(limit);
    expect(counts[1]).toBeLessThanOrEqual(limit);
    expect(gaConfig.keyEvents.length).toBeLessThanOrEqual(30);
  });

  it('keeps history-based page views off, since the app sends its own', () => {
    // Arrange / Act
    const { pageChangesEnabled } = gaConfig.enhancedMeasurement;

    // Assert
    expect(pageChangesEnabled).toBe(false);
  });

  it('registers every keyboard_generated parameter', () => {
    // Act
    const payload = analyzeKeyboard();

    // Assert
    expect(unregistered(payload)).toEqual([]);
  });

  describe('parameters added by the analytics helpers', () => {
    let gtag;
    const originalGtag = window.gtag;

    beforeEach(() => {
      // Arrange
      vi.stubEnv('VITE_GTAG_ID', 'G-TEST12345');
      gtag = vi.fn();
      window.gtag = gtag;
    });

    afterEach(() => {
      vi.unstubAllEnvs();
      vi.restoreAllMocks();
      window.gtag = originalGtag;
    });

    const sentParams = () =>
      gtag.mock.calls
        .filter((call) => call[0] === 'event')
        .map((call) => call[2]);

    it('registers the parameters attached to every event', () => {
      // Arrange: a page opened from another site sends page_referrer.
      vi.spyOn(document, 'referrer', 'get').mockReturnValue(
        'https://example.com/'
      );

      // Act
      trackEvent('any_event', {});

      // Assert
      expect(sentParams()).toHaveLength(1);
      expect(unregistered(sentParams()[0])).toEqual([]);
    });

    it('registers the exception parameters', () => {
      // Act
      trackError(new Error('boom'), true, 'context');

      // Assert
      expect(sentParams()).toHaveLength(1);
      expect(unregistered(sentParams()[0])).toEqual([]);
    });
  });

  describe('parameters sent from the source code', () => {
    const { calls, unresolved, unresolvedNames } = collectEventParameters();

    it('finds the call sites it inspects', () => {
      // Assert: guards against the scanner silently matching nothing.
      expect(calls.length).toBeGreaterThan(40);
    });

    it('registers every parameter passed to trackEvent and queueGenerationEvent', () => {
      // Act
      const missing = calls.flatMap(({ location, keys }) =>
        keys
          .filter(
            (key) => !registered.has(key) && !BUILT_IN_PARAMETERS.has(key)
          )
          .map((key) => `${location} sends unregistered "${key}"`)
      );

      // Assert
      expect(missing).toEqual([]);
    });

    it('only passes payloads it cannot read where another test covers them', () => {
      // Assert: a new non-literal payload must be added to FORWARDING_CALLS
      // together with a test that checks its keys.
      expect(unresolved).toEqual([]);
    });

    it('only passes event names the scanner can read', () => {
      // Assert
      expect(unresolvedNames).toEqual([]);
    });

    it('sends exactly the events and parameters of the catalog', () => {
      // Arrange: the scanner cannot read the keyboard_generated payload.
      const sent = { keyboard_generated: Object.keys(analyzeKeyboard()) };

      // Act
      for (const { names, keys } of calls) {
        for (const name of names) {
          sent[name] = [...new Set([...(sent[name] ?? []), ...keys])];
        }
      }

      // Assert
      const sorted = (events) =>
        Object.fromEntries(
          Object.entries(events).map(([name, keys]) => [name, keys.toSorted()])
        );
      expect(sorted(sent)).toEqual(sorted(gaConfig.events));
    });
  });

  it('matches the generated event types', () => {
    // Act
    const generated = readFileSync(EVENT_TYPES_FILE, 'utf8');

    // Assert: on failure, run `node scripts/ga/generate-event-types.mjs`.
    expect(generated).toBe(renderEventTypes(gaConfig));
  });
});
