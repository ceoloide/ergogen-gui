import { act, renderHook, waitFor } from '@testing-library/react';
import type { Mock, MockInstance } from 'vitest';
import { BOARD, createFakeAutorouter } from '../../tests/fakeAutorouter';
import { getConfigs } from '../features/configurations/configsStore';
import { getNotifications } from '../shared/notifications/notificationStore';
import { setPanels } from '../shared/panels/panelStore';
import { startAutoroute } from '../features/autorouting/routingStore';
import { setSetting } from '../features/settings/settingsStore';
import * as analytics from '../shared/analytics/analytics';
import { DEFAULT_AUTOROUTING_SETTINGS } from '../shared/lib/jlcpcbRules';
import * as autorouterModule from '../features/autorouting/autorouter';
import * as workerFactory from '../features/generation/workerFactory';
import { setInjections } from '../features/injections/injectionStore';
import { useAppLifecycle } from './useAppLifecycle';
import { setAutorouting, setConfigInput } from './workspaceActions';

type FakeWorker = {
  postMessage: Mock;
  terminate: Mock;
  onmessage: (event: { data: unknown }) => void;
};

const AUTO_GENERATE_DEBOUNCE_MS = 300;
const savedAt = '2026-01-01T00:00:00.000Z';

let ergogenWorker: FakeWorker;
let jscadWorker: FakeWorker;
let trackEvent: MockInstance<typeof analytics.trackEvent>;

const createFakeWorker = (): FakeWorker => ({
  postMessage: vi.fn(),
  terminate: vi.fn(),
  onmessage: () => {},
});

const saveConfig = (version = 2) =>
  localStorage.setItem(
    'ergogen:multi-config',
    JSON.stringify({
      version,
      activeConfigId: 'a',
      configs: [
        {
          id: 'a',
          name: 'Board A',
          config: 'units: {a: 1}',
          createdAt: savedAt,
          updatedAt: savedAt,
        },
      ],
    })
  );

const requests = () =>
  ergogenWorker.postMessage.mock.calls.map(([message]) => message);

const settingsEvents = () =>
  trackEvent.mock.calls.filter(([name]) => name.startsWith('setting'));

beforeEach(() => {
  localStorage.clear();
  ergogenWorker = createFakeWorker();
  jscadWorker = createFakeWorker();
  vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(
    () => ergogenWorker as unknown as Worker
  );
  vi.spyOn(workerFactory, 'createJscadWorker').mockImplementation(
    () => jscadWorker as unknown as Worker
  );
  trackEvent = vi.spyOn(analytics, 'trackEvent').mockImplementation(() => {});
  vi.spyOn(analytics, 'trackError').mockImplementation(() => {});
  vi.spyOn(analytics, 'initAnalytics').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

describe('the settings analytics', () => {
  const defaults = {
    debug: false,
    autoGen: true,
    autoGen3D: true,
    kicanvasPreview: true,
    stlPreview: true,
    autorouting: false,
  };

  it('reports the settings once when the app opens, and then each change by name', () => {
    renderHook(() => useAppLifecycle(null));
    expect(settingsEvents()).toEqual([['settings_loaded', defaults]]);
    trackEvent.mockClear();

    act(() => setSetting('debug', true));
    act(() => setAutorouting(true));
    act(() => setSetting('sendUsageMetrics', false));
    act(() =>
      setSetting('autoroutingSettings', {
        ...DEFAULT_AUTOROUTING_SETTINGS,
        trackWidthMm: 0.25,
      })
    );

    const withDebug = { ...defaults, debug: true };
    const withBoth = { ...withDebug, autorouting: true };
    expect(settingsEvents()).toEqual([
      [
        'setting_changed',
        { setting_name: 'debug', setting_value: true, ...withDebug },
      ],
      [
        'setting_changed',
        { setting_name: 'autorouting', setting_value: true, ...withBoth },
      ],
      [
        'setting_changed',
        { setting_name: 'sendUsageMetrics', setting_value: false, ...withBoth },
      ],
    ]);
  });

  it('applies the consent after a render, and again only when it changes', () => {
    const callsDuringRender: number[] = [];
    renderHook(() => {
      callsDuringRender.push(
        vi.mocked(analytics.initAnalytics).mock.calls.length
      );
      return useAppLifecycle(null);
    });
    expect(callsDuringRender[0]).toBe(0);
    expect(analytics.initAnalytics).toHaveBeenCalledTimes(1);

    act(() => setSetting('debug', true));
    expect(analytics.initAnalytics).toHaveBeenCalledTimes(1);

    act(() => setSetting('sendUsageMetrics', false));
    expect(analytics.initAnalytics).toHaveBeenCalledTimes(2);
  });
});

it('drops the old copies of deleted configurations when the app opens', () => {
  const copy = (id: string, deletedAt: string) => ({
    id,
    name: id,
    config: 'units: {}',
    createdAt: savedAt,
    updatedAt: savedAt,
    deletedAt,
  });
  localStorage.setItem(
    'ergogen:deleted-config',
    JSON.stringify({
      version: 1,
      configs: [
        copy('old', '2020-01-01T00:00:00.000Z'),
        copy('recent', new Date().toISOString()),
      ],
    })
  );

  renderHook(() => useAppLifecycle(null));

  const { configs } = JSON.parse(
    localStorage.getItem('ergogen:deleted-config') ?? 'null'
  );
  expect(configs).toEqual([expect.objectContaining({ id: 'recent' })]);
});

it('shows why a share link did not load, and only draws the missing image', () => {
  saveConfig(1);

  renderHook(() => useAppLifecycle('Invalid share link'));

  expect(getNotifications()).toEqual([
    expect.objectContaining({ source: 'error', message: 'Invalid share link' }),
  ]);
  expect(requests()).toEqual([
    expect.objectContaining({
      inputConfig: 'units: {a: 1}',
      requestId: expect.stringMatching(/^background-preview-a-/),
    }),
  ]);
});

describe('a generation that starts on its own', () => {
  // React runs the effects of an update when act() ends, and they start the
  // timer.
  const change = (apply: () => void) => {
    act(apply);
    act(() => {
      vi.advanceTimersByTime(AUTO_GENERATE_DEBOUNCE_MS);
    });
  };

  beforeEach(() => {
    vi.useFakeTimers();
    saveConfig();
    renderHook(() => useAppLifecycle(null));
    change(() => {});
    ergogenWorker.postMessage.mockClear();
  });

  it.each<[string, () => void, object]>([
    [
      'the configuration',
      () => setConfigInput('units: {b: 1}'),
      { inputConfig: { units: { b: 1 } } },
    ],
    [
      'the injections',
      () => setInjections([['footprint', 'key', 'code']]),
      { injectionInput: [['footprint', 'key', 'code']] },
    ],
    [
      'the debug setting',
      () => setSetting('debug', true),
      { options: { debug: true } },
    ],
  ])('follows a change of %s', (_, apply, request) => {
    change(apply);

    expect(requests()).toEqual([expect.objectContaining(request)]);
  });

  it.each([
    ['the settings are open', () => setPanels({ showSettings: true })],
    ['auto-generate is off', () => setSetting('autoGen', false)],
  ])('does not follow an edit while %s', (_, pause) => {
    change(pause);

    change(() => setConfigInput('units: {b: 1}'));

    expect(requests()).toEqual([]);
  });
});

it('routes no board on its own, and stops the workers and the running board when the app unmounts', async () => {
  // Arrange
  saveConfig();
  const autorouter = createFakeAutorouter();
  vi.spyOn(autorouterModule, 'createAutorouter').mockImplementation(
    autorouter.factory
  );
  const { unmount } = renderHook(() => useAppLifecycle(null));
  act(() => setAutorouting(true));
  await act(async () =>
    ergogenWorker.onmessage({
      data: {
        type: 'success',
        requestId: requests()[0].requestId,
        warnings: [],
        results: { pcbs: { board: BOARD } },
      },
    })
  );
  expect(autorouter.calls).toEqual([]);
  act(() => startAutoroute('board', { board: BOARD }));

  // Act
  await act(async () => unmount());

  // Assert
  expect(autorouter.callAt(0).options.signal?.aborted).toBe(true);
  expect(ergogenWorker.terminate).toHaveBeenCalledTimes(1);
  expect(jscadWorker.terminate).toHaveBeenCalledTimes(1);
  expect(analytics.trackError).not.toHaveBeenCalled();
});

it.each([
  'owner/keyboard',
  'github.com/owner/keyboard',
  'https://github.com/owner/keyboard',
])(
  'loads the configuration and the footprints of ?github=%s',
  async (address) => {
    // Arrange
    const raw = 'https://raw.githubusercontent.com/owner/keyboard/main';
    const files: Record<string, string> = {
      [`${raw}/config.yaml`]: 'units: {repository: 1}',
      [`${raw}/footprints/switch.js`]: 'module.exports = {}',
    };
    const footprints = [
      {
        type: 'file',
        name: 'switch.js',
        path: 'footprints/switch.js',
        download_url: `${raw}/footprints/switch.js`,
      },
    ];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: string) => {
        if (files[input]) return new Response(files[input]);
        return /api\.github\.com\/.*footprints/.test(input)
          ? new Response(JSON.stringify(footprints))
          : new Response('', { status: 404 });
      })
    );
    window.history.replaceState({}, '', `/?github=${address}`);

    // Act
    renderHook(() => useAppLifecycle(null));

    // Assert
    await waitFor(() =>
      expect(getConfigs().configInput).toBe('units: {repository: 1}')
    );
    expect(JSON.parse(localStorage.getItem('ergogen:injection') ?? '')).toEqual(
      [['footprint', 'switch', 'module.exports = {}']]
    );
    expect(requests().map(({ inputConfig }) => inputConfig)).toEqual([
      { units: { repository: 1 } },
    ]);
  }
);
