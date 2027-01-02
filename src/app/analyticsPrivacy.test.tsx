import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ComponentType } from 'react';
import { MemoryRouter } from 'react-router-dom';

import type * as Analytics from '../shared/analytics/analytics';
import { encodeConfig } from '../features/sharing/share';
import {
  generate,
  InProcessErgogenWorker,
} from '../../tests/engine-contract/corpus/inProcessWorker';

// src/setupTests.tsx mocks the router, and the whole app needs real routes.
vi.unmock('react-router-dom');

/**
 * Every name and meta field holds the word "Marker", which no parameter that
 * the app sends contains otherwise.
 */
const MARKER = /marker/i;

const markedConfig = `
meta:
  name: MarkerMetaName
  version: MarkerMetaVersion
  author: MarkerMetaAuthor
points:
  zones:
    MarkerZone:
      columns:
        MarkerColumn: {}
      rows:
        MarkerRow: {}
outlines:
  MarkerOutline:
    - what: rectangle
      where: true
      size: [18, 18]
cases:
  MarkerCase:
    - what: outline
      name: MarkerOutline
      extrude: 1
pcbs:
  MarkerPcb:
    template: kicad8
    outlines:
      edge:
        outline: MarkerOutline
        layer: Edge.Cuts
    footprints:
      switches:
        what: mx
        where: true
        params:
          from: '{{colrow}}'
          to: GND
`;

// The engine rejects this configuration with an error whose first line holds
// the marker outside quotes: "... doesn't satisfy config's engine requirement
// (99.0.0-MarkerEngine)!".
const failingSavedConfig = {
  id: 'failing',
  name: 'MarkerSavedName',
  config: `
meta:
  engine: 99.0.0-MarkerEngine
points:
  zones:
    MarkerZone: {}
`,
};

// Every output that the downloads panel can preview, in debug mode, with
// KiCanvas on and STL Preview off.
const previewedFiles = [
  'raw.txt',
  'canonical.yaml',
  'points.yaml',
  'units.yaml',
  'MarkerOutline.dxf',
  'MarkerCase.jscad',
  'MarkerPcb.kicad_pcb',
];

const storeSettingsAndConfigs = () => {
  localStorage.setItem(
    'ergogen:settings',
    JSON.stringify({
      debug: true,
      autoGen: true,
      autoGen3D: true,
      kicanvasPreview: true,
      stlPreview: false,
      sendUsageMetrics: true,
    })
  );
  const savedAt = '2026-01-01T00:00:00.000Z';
  localStorage.setItem(
    'ergogen:multi-config',
    JSON.stringify({
      version: 2,
      activeConfigId: failingSavedConfig.id,
      configs: [
        { ...failingSavedConfig, createdAt: savedAt, updatedAt: savedAt },
      ],
    })
  );
};

/** initAnalytics() pushes the arguments of each gtag call to dataLayer. */
const analyticsWindow = window as Window & {
  dataLayer?: ArrayLike<unknown>[];
};

/** Each gtag call that reached window.dataLayer, as an array of arguments. */
const gtagCalls = (): unknown[][] =>
  (analyticsWindow.dataLayer ?? []).map((entry) => Array.from(entry));

const eventCalls = (name: string) =>
  gtagCalls().filter(
    ([command, event]) => command === 'event' && event === name
  );

/** The code and location of each diagnostic that reached analytics. */
const sentDiagnostics = () =>
  eventCalls('exception').map(([, , params]) => {
    const { error_code, error_location } = params as Record<string, string>;
    return `${error_location} ${error_code}`;
  });

const callsWithMarker = () =>
  gtagCalls()
    .map((call) => JSON.stringify(call))
    .filter((text) => MARKER.test(text));

/**
 * Lets the app's timers run, a slice at a time, until `text` is on screen. The
 * engine runs in this process, so a generation ends between two slices.
 */
const advanceUntilShown = async (text: string | RegExp) => {
  for (let slice = 0; slice < 100 && !screen.queryByText(text); slice++) {
    await act(() => vi.advanceTimersByTimeAsync(100));
  }
  return screen.getByText(text);
};

/** Waits out the debounce that holds auto-generation analytics. */
const flushDebouncedEvents = () => act(() => vi.advanceTimersByTimeAsync(6000));

let App: ComponentType;
let analytics: typeof Analytics;

/**
 * Starts analytics and renders the app at `url`, as src/index.tsx does.
 */
const openApp = (url: string) => {
  window.history.replaceState({}, '', url);
  analytics.initAnalytics();
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  );
};

describe('analytics events', () => {
  beforeAll(async () => {
    // Load the engine once with real timers, so later generations run on
    // promises alone.
    await generate('points: {zones: {matrix: {}}}');
  });

  beforeEach(async () => {
    localStorage.clear();
    vi.stubEnv('VITE_GTAG_ID', 'G-TESTPRIVACY');
    // App.tsx reads the share link once per module, so each test imports the
    // app anew.
    vi.resetModules();
    App = (await import('./App')).default;
    analytics = await import('../shared/analytics/analytics');
    const workerFactory = await import('../features/generation/workerFactory');
    vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(
      () => new InProcessErgogenWorker() as unknown as Worker
    );
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    analytics.removeGlobalErrorTracking();
    document.getElementById('gtag-script')?.remove();
    delete window.gtag;
    delete analyticsWindow.dataLayer;
    window.history.replaceState({}, '', '/');
  });

  it('carry no name or text from the configuration', async () => {
    // Arrange: a saved configuration that fails, and a share link that opens
    // the marked configuration.
    storeSettingsAndConfigs();
    const fragment = encodeConfig(markedConfig);

    // Act: open the share link, preview each output, then select the saved
    // configuration that fails.
    openApp(`/#${fragment}`);
    await advanceUntilShown('MarkerPcb.kicad_pcb');
    const previewsBefore = eventCalls('preview_loaded').length;
    for (const file of previewedFiles) {
      fireEvent.click(screen.getByText(file));
    }
    const previewsLoaded = eventCalls('preview_loaded').length - previewsBefore;
    // A switch of configuration drops a keyboard_generated that still waits.
    await flushDebouncedEvents();

    fireEvent.click(screen.getByLabelText('Show navigation panel'));
    fireEvent.click(screen.getByText(failingSavedConfig.name));
    await advanceUntilShown('No outputs');
    await flushDebouncedEvents();

    // Assert: the events of each step were sent.
    expect(previewsLoaded).toBe(previewedFiles.length);
    const unsentEvents = [
      'page_view',
      'generation_completed',
      'keyboard_generated',
      'config_selected',
      'generation_failed',
    ].filter((name) => eventCalls(name).length === 0);
    expect(unsentEvents).toEqual([]);
    expect(sentDiagnostics()).toContain('ergogen_worker CONFIG_INVALID');
    // Assert: no gtag call holds a marker or the share link fragment.
    const fragmentStart = fragment.slice(0, 32);
    const callsWithFragment = gtagCalls()
      .map((call) => JSON.stringify(call))
      .filter((text) => text.includes(fragmentStart));
    expect(callsWithMarker()).toEqual([]);
    expect(callsWithFragment).toEqual([]);
  });

  it('carry no type or text of an injection that a share link adds', async () => {
    // Arrange: the engine knows no injection type MarkerType, so it rejects
    // the injection with an error that quotes its name and its code.
    const fragment = encodeConfig(markedConfig, [
      ['MarkerType', 'MarkerInjection', 'module.exports = "MarkerCode";'],
    ]);

    // Act: open the share link, then open and delete the injection, which
    // the settings list among the templates.
    openApp(`/?ff_templates=true#${fragment}`);
    await advanceUntilShown(/Unknown injection type/);
    await flushDebouncedEvents();
    fireEvent.click(screen.getByLabelText('Show settings panel'));
    fireEvent.click(screen.getByRole('button', { name: 'Templates' }));
    fireEvent.click(screen.getByText('MarkerInjection'));
    fireEvent.click(screen.getByLabelText('delete injection MarkerInjection'));

    // Assert
    const unsentEvents = [
      'generation_failed',
      'injection_editor_opened',
      'injection_deleted',
    ].filter((name) => eventCalls(name).length === 0);
    expect(unsentEvents).toEqual([]);
    expect(sentDiagnostics()).toContain('ergogen_worker INJECTION_INVALID');
    expect(callsWithMarker()).toEqual([]);
  });

  it('carry no text of an error of the app or of a failed bulk download', async () => {
    // Arrange: messages in the shapes that JSZip and KiCanvas write. JSZip
    // quotes the name after the apostrophe of "Can't", and KiCanvas names a
    // library symbol without quotes. The ZIP of a bulk download fails with
    // the message of JSZip.
    storeSettingsAndConfigs();
    const jszipMessage = `Can't read the data of '${failingSavedConfig.name}.yaml'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`;
    const kicanvasMessage = 'No pin numbered 3 on library symbol MarkerSymbol';
    const { default: JSZip } = await import('jszip');
    vi.spyOn(JSZip.prototype, 'generateAsync').mockRejectedValue(
      new Error(jszipMessage)
    );

    // Act: the page gets an uncaught error and an unhandled rejection, then
    // the user downloads every saved configuration.
    openApp('/');
    await advanceUntilShown('No outputs');
    act(() => {
      window.dispatchEvent(
        new ErrorEvent('error', {
          error: new Error(jszipMessage),
          message: jszipMessage,
        })
      );
      window.dispatchEvent(
        Object.assign(new Event('unhandledrejection'), {
          reason: new Error(kicanvasMessage),
        })
      );
    });
    fireEvent.click(screen.getByLabelText('Show navigation panel'));
    fireEvent.click(screen.getByRole('button', { name: 'Download All' }));
    fireEvent.click(screen.getByRole('button', { name: 'Download (1)' }));
    await act(() => vi.advanceTimersByTimeAsync(100));

    // Assert
    expect(sentDiagnostics()).toEqual(
      expect.arrayContaining([
        'unhandled_error UNCLASSIFIED',
        'unhandled_rejection UNCLASSIFIED',
        'bulk_download BULK_DOWNLOAD_FAILED',
      ])
    );
    expect(eventCalls('bulk_download_failed')).toHaveLength(1);
    expect(callsWithMarker()).toEqual([]);
  });

  it('carry no host or message of a load that the host limits', async () => {
    // Arrange: the host of the repository holds the marker, and it answers
    // every request with 429.
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response('Too Many Requests', {
            status: 429,
            headers: { 'Retry-After': '120' },
          })
      )
    );
    const message =
      'Too many requests to marker.example. Please wait 2 minutes and try again.';

    // Act: open a link to the repository, then load it on the Welcome page.
    openApp('/new?forgejo=marker.example/owner/keyboard');
    await advanceUntilShown(
      `Failed to load from remote repository: ${message}`
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Repository provider source: GitHub',
      })
    );
    fireEvent.click(screen.getByRole('option', { name: 'Forgejo' }));
    fireEvent.change(
      screen.getByRole('textbox', { name: 'Repository URL or path' }),
      { target: { value: 'marker.example/owner/keyboard' } }
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Load configuration from repository' })
    );
    await advanceUntilShown(
      `Failed to load from Forgejo/Gitea repository: ${message}`
    );
    await flushDebouncedEvents();

    // Assert
    expect(eventCalls('repo_loaded')).toHaveLength(1);
    const loadDiagnostics = sentDiagnostics().filter((diagnostic) =>
      diagnostic.startsWith('repository_load ')
    );
    expect(loadDiagnostics).toEqual([
      'repository_load REPOSITORY_LOAD_FAILED',
      'repository_load REPOSITORY_LOAD_FAILED',
    ]);
    const callsWithMessage = gtagCalls()
      .map((call) => JSON.stringify(call))
      .filter((text) => text.includes('Too many requests'));
    expect(callsWithMarker()).toEqual([]);
    expect(callsWithMessage).toEqual([]);
  });
}, 60000);
