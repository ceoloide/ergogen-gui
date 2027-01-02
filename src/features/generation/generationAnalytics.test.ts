// @vitest-environment node
import { resetSettings, setSetting } from '../settings/settingsStore';
import type { Results } from '../../shared/types/results';
import * as analytics from '../../shared/analytics/analytics';
import {
  connectGenerationAnalytics,
  disconnectGenerationAnalytics,
  reportCompleted,
  reportFailed,
  resetLineage,
} from './generationAnalytics';
import type { ActiveGeneration } from './generationSession';

const DEBOUNCE_MS = 5000;

const generation = (isManual = false): ActiveGeneration => ({
  version: 1,
  targetConfigId: null,
  requestKey: 'key',
  isManual,
});

/** The outputs of a keyboard with one key at `x`, which decides its ID. */
const keyboardAt = (x: number): Results => ({
  points: { key: { x, y: 0, r: 0, meta: { zone: { name: 'matrix' } } } },
});

const complete = (x: number, isManual?: boolean) =>
  reportCompleted(generation(isManual), keyboardAt(x), 12.4);

/** Returns the events sent since the last call. */
const sentEvents = () => {
  const { calls } = vi.mocked(analytics.trackEvent).mock;
  return calls.splice(0).map(([name, payload]) => ({ name, payload }));
};

const sentNames = () => sentEvents().map(({ name }) => name);

const pageTurns = (visibilityState: DocumentVisibilityState) => {
  vi.stubGlobal('document', { visibilityState });
  window.dispatchEvent(new Event('visibilitychange'));
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('window', Object.assign(new EventTarget(), { navigator }));
  vi.stubGlobal('localStorage', {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  });
  vi.spyOn(analytics, 'trackEvent').mockImplementation(() => {});
  connectGenerationAnalytics();
});

afterEach(() => {
  disconnectGenerationAnalytics();
  resetSettings();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the outcome of a generation', () => {
  it('is sent once the edits settle, and only the newest', () => {
    reportFailed(generation(), 'CONFIG_INVALID');
    vi.advanceTimersByTime(DEBOUNCE_MS - 1);
    reportCompleted(generation(), { points: { a: 1 }, pcbs: { b: '' } }, 12.4);
    vi.advanceTimersByTime(DEBOUNCE_MS - 1);
    expect(sentEvents()).toEqual([]);

    vi.advanceTimersByTime(1);

    expect(sentEvents()[0]).toEqual({
      name: 'generation_completed',
      payload: {
        duration_ms: 12,
        points_count: 1,
        pcbs_count: 1,
        cases_count: 0,
        has_outlines: false,
        stored_configs_count: 0,
        trigger: 'auto',
      },
    });
  });

  it.each([
    ['a manual generation', true, true],
    ['a generation with auto-generate off', false, false],
  ])('is sent at once for %s', (_, autoGen, isManual) => {
    setSetting('autoGen', autoGen);

    reportFailed(generation(isManual), 'CONFIG_INVALID');

    expect(sentEvents()).toEqual([
      {
        name: 'generation_failed',
        payload: {
          error_code: 'CONFIG_INVALID',
          error_kind: 'config',
          stored_configs_count: 0,
          trigger: isManual ? 'manual' : 'auto',
        },
      },
    ]);
    vi.advanceTimersByTime(DEBOUNCE_MS);
    expect(sentEvents()).toEqual([]);
  });
});

describe('the keyboard of a generation', () => {
  /** Lets both events of the outputs go, and returns the one of the keyboard. */
  const settleKeyboard = () => {
    vi.advanceTimersByTime(DEBOUNCE_MS);
    return sentEvents().find(({ name }) => name === 'keyboard_generated')
      ?.payload;
  };

  it('names the last one, and is not sent twice', () => {
    complete(1);
    const first = settleKeyboard();
    complete(1);
    expect(settleKeyboard()).toBeUndefined();
    complete(2);
    const second = settleKeyboard();

    expect(first).toMatchObject({ previous_config_id: undefined });
    expect(second).toMatchObject({ previous_config_id: first?.config_id });
    expect(second?.config_id).not.toBe(first?.config_id);
  });

  it('waits also after a manual generation', () => {
    complete(1, true);
    expect(sentNames()).toEqual(['generation_completed']);

    expect(settleKeyboard()).toBeDefined();
  });

  it('is dropped by a new lineage, which sends the outcome', () => {
    complete(1);
    settleKeyboard();
    complete(2);

    resetLineage();

    expect(sentNames()).toEqual(['generation_completed']);
    expect(settleKeyboard()).toBeUndefined();
    complete(3);
    expect(settleKeyboard()).toMatchObject({ previous_config_id: undefined });
  });
});

describe('the events that wait', () => {
  const both = ['generation_completed', 'keyboard_generated'];

  it.each([
    ['the page is hidden', () => pageTurns('hidden')],
    ['the page closes', () => window.dispatchEvent(new Event('pagehide'))],
    ['the app disconnects', disconnectGenerationAnalytics],
  ])('are sent once when %s', (_, leave) => {
    complete(1);

    leave();
    expect(sentNames()).toEqual(both);

    leave();
    vi.advanceTimersByTime(DEBOUNCE_MS);
    expect(sentNames()).toEqual([]);
  });

  it('keep waiting when the page is shown again', () => {
    complete(1);

    pageTurns('visible');

    expect(sentNames()).toEqual([]);
  });

  it('leave no lineage and no listener after a disconnect', () => {
    complete(1);
    disconnectGenerationAnalytics();
    sentEvents();

    complete(1);
    window.dispatchEvent(new Event('pagehide'));
    expect(sentNames()).toEqual([]);

    vi.advanceTimersByTime(DEBOUNCE_MS);
    expect(sentNames()).toEqual(both);
  });
});
