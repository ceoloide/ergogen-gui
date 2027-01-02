import { assert, type Mock, type MockInstance } from 'vitest';
import { DiagnosticError } from '../diagnostics/diagnostic';
import {
  trackEvent,
  initAnalytics,
  getSendUsageMetricsEnabled,
  setSendUsageMetricsEnabled,
  checkIsPWA,
  trackError,
  setupGlobalErrorTracking,
  removeGlobalErrorTracking,
  isLiveTelemetryBlocked,
  classifyFileType,
  classifyInjectionType,
} from './analytics';
import { GUI_VERSION } from '../platform/guiVersion';
import ergogenPkg from 'ergogen/package.json';

describe('Analytics Utility', () => {
  const originalGtag = window.gtag;
  let consoleError: MockInstance<typeof console.error>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    // Reset window.gtag before each test
    window.gtag = vi.fn();
    // Reset environment variable before each test
    vi.stubEnv('VITE_ERGOGEN_VERSION', '');
    vi.stubEnv('VITE_GTAG_ID', 'G-TEST12345');
    // Drop any in-memory consent from earlier tests (a successful write
    // clears it), then clear localStorage
    setSendUsageMetricsEnabled(true);
    localStorage.clear();
    // Clean up dynamic script tag and globals if present
    const script = document.getElementById('gtag-script');
    if (script) {
      script.remove();
    }
    delete (window as any).dataLayer;
    delete (window as any)['ga-disable-G-TEST12345'];
    removeGlobalErrorTracking();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    consoleError.mockRestore();
  });

  afterAll(() => {
    // Restore original globals and environment variables
    window.gtag = originalGtag;
    localStorage.clear();
  });

  describe('checkIsPWA', () => {
    it('should return false by default in test environment', () => {
      expect(checkIsPWA()).toBe(false);
    });

    it('should return true if standalone property is set on navigator', () => {
      const originalStandalone = (window.navigator as any).standalone;
      Object.defineProperty(window.navigator, 'standalone', {
        value: true,
        configurable: true,
      });

      expect(checkIsPWA()).toBe(true);

      Object.defineProperty(window.navigator, 'standalone', {
        value: originalStandalone,
        configurable: true,
      });
    });
  });

  describe('getSendUsageMetricsEnabled', () => {
    const setStandalone = (value: boolean | undefined) => {
      Object.defineProperty(window.navigator, 'standalone', {
        value,
        configurable: true,
      });
    };

    afterEach(() => {
      setStandalone(undefined);
    });

    it('should default to true on web and false in standalone PWA mode', () => {
      expect(getSendUsageMetricsEnabled()).toBe(true);

      setStandalone(true);
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should honor an opt-out stored in ergogen:settings', () => {
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ sendUsageMetrics: false, debug: true })
      );
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should honor an opt-out stored in the legacy key', () => {
      localStorage.setItem('ergogen:config:sendUsageMetrics', 'false');
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should not let a stale legacy true override a later ergogen:settings opt-out', () => {
      // Arrange: builds before 211ff8a wrote the legacy key on every mount,
      // then the user opted out through the consolidated settings object.
      localStorage.setItem('ergogen:config:sendUsageMetrics', 'true');
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ sendUsageMetrics: false })
      );

      // Act & Assert
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should not treat automatically saved true values as a PWA opt-in', () => {
      localStorage.setItem('ergogen:config:sendUsageMetrics', 'true');
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ sendUsageMetrics: true })
      );
      setStandalone(true);

      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should let an explicit toggle override older opt-outs and the PWA default', () => {
      localStorage.setItem('ergogen:config:sendUsageMetrics', 'false');
      localStorage.setItem(
        'ergogen:settings',
        JSON.stringify({ sendUsageMetrics: false })
      );
      setStandalone(true);

      setSendUsageMetricsEnabled(true);

      expect(localStorage.getItem('ergogen:consent:sendUsageMetrics')).toBe(
        'true'
      );
      expect(getSendUsageMetricsEnabled()).toBe(true);

      setSendUsageMetricsEnabled(false);
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should fail closed when localStorage reads throw', () => {
      const getItemSpy = vi
        .spyOn(Storage.prototype, 'getItem')
        .mockImplementation(() => {
          throw new Error('SecurityError: The operation is insecure.');
        });

      try {
        expect(() => getSendUsageMetricsEnabled()).not.toThrow();
        expect(getSendUsageMetricsEnabled()).toBe(false);
      } finally {
        getItemSpy.mockRestore();
      }
    });

    it.each([
      'ergogen:consent:sendUsageMetrics',
      'ergogen:config:sendUsageMetrics',
      'ergogen:settings',
    ])('should fail closed when only %s cannot be read', (refusedKey) => {
      const { getItem } = Storage.prototype;
      const getItemSpy = vi
        .spyOn(Storage.prototype, 'getItem')
        .mockImplementation(function (this: Storage, key) {
          if (key === refusedKey) throw new Error('SecurityError');
          return getItem.call(this, key);
        });

      try {
        expect(getSendUsageMetricsEnabled()).toBe(false);
      } finally {
        getItemSpy.mockRestore();
      }
    });

    it('should skip corrupted text and use the next source', () => {
      localStorage.setItem('ergogen:consent:sendUsageMetrics', 'fal');
      localStorage.setItem('ergogen:config:sendUsageMetrics', '{');
      localStorage.setItem('ergogen:settings', '{"sendUsageMetrics":');
      expect(getSendUsageMetricsEnabled()).toBe(true);

      localStorage.setItem('ergogen:settings', '{"sendUsageMetrics":false}');
      expect(getSendUsageMetricsEnabled()).toBe(false);
    });

    it('should keep a toggle in memory while storage writes fail, and drop it once a write succeeds', () => {
      // Arrange: storage writes fail when the user opts in
      const setItemSpy = vi
        .spyOn(Storage.prototype, 'setItem')
        .mockImplementation(() => {
          throw new Error('QuotaExceededError');
        });
      try {
        setSendUsageMetricsEnabled(true);
        expect(getSendUsageMetricsEnabled()).toBe(true);
        setSendUsageMetricsEnabled(false);
        expect(getSendUsageMetricsEnabled()).toBe(false);
        setSendUsageMetricsEnabled(true);
        expect(getSendUsageMetricsEnabled()).toBe(true);
      } finally {
        setItemSpy.mockRestore();
      }

      // Act: storage recovers and the user opts out
      setSendUsageMetricsEnabled(false);

      // Assert: the earlier in-memory opt-in no longer wins
      expect(getSendUsageMetricsEnabled()).toBe(false);
      expect(localStorage.getItem('ergogen:consent:sendUsageMetrics')).toBe(
        'false'
      );
    });

    it('should follow storage changes from other tabs once no write has failed', () => {
      setSendUsageMetricsEnabled(true);

      localStorage.setItem('ergogen:consent:sendUsageMetrics', 'false');

      expect(getSendUsageMetricsEnabled()).toBe(false);
    });
  });

  describe('initAnalytics', () => {
    it('should inject script tag, define gtag, and disable automatic page views and ad signals when enabled', () => {
      // Arrange
      delete (window as any).gtag;
      setSendUsageMetricsEnabled(true);

      // Act
      initAnalytics();

      // Assert
      const script = document.getElementById(
        'gtag-script'
      ) as HTMLScriptElement;
      expect(script).toBeInTheDocument();
      expect(script.src).toContain(
        'https://www.googletagmanager.com/gtag/js?id=G-TEST12345'
      );
      expect(window.gtag).toBeDefined();

      const win = window as any;
      expect(win.dataLayer).toBeDefined();
      expect(win['ga-disable-G-TEST12345']).toBeUndefined();

      const configCall = Array.from(win.dataLayer as IArguments[]).find(
        (entry) => entry[0] === 'config' && entry[1] === 'G-TEST12345'
      );
      expect(configCall).toBeDefined();
      expect(configCall?.[2]).toEqual(
        expect.objectContaining({
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        })
      );
    });

    it('should set a cleaned page_location globally instead of pinning it in the config call', () => {
      // Arrange
      delete (window as any).gtag;
      setSendUsageMetricsEnabled(true);
      window.history.pushState({}, '', '/landing?github=secret/repo#config');

      try {
        // Act
        initAnalytics();

        // Assert
        const entries = Array.from((window as any).dataLayer as IArguments[]);
        const setIndex = entries.findIndex(
          (entry) =>
            entry[0] === 'set' &&
            entry[1]?.page_location === `${window.location.origin}/landing`
        );
        const configIndex = entries.findIndex((entry) => entry[0] === 'config');
        expect(setIndex).toBeGreaterThanOrEqual(0);
        expect(setIndex).toBeLessThan(configIndex);
        const configEntry = entries[configIndex];
        assert(configEntry);
        expect(configEntry[2]).not.toHaveProperty('page_location');
      } finally {
        window.history.pushState({}, '', '/');
      }
    });

    it('should not inject script tag when disabled from the start', () => {
      // Arrange
      delete (window as any).gtag;
      setSendUsageMetricsEnabled(false);

      // Act
      initAnalytics();

      // Assert
      expect(document.getElementById('gtag-script')).toBeNull();
      expect(window.gtag).toBeUndefined();
      expect((window as any)['ga-disable-G-TEST12345']).toBe(true);
    });

    it('should set ga-disable, clear cookies, and preserve dataLayer/gtag hook on mid-session opt-out so re-enabling works without reload', () => {
      // Arrange: initial enabled load
      delete (window as any).gtag;
      setSendUsageMetricsEnabled(true);
      initAnalytics();

      const originalScript = document.getElementById('gtag-script');
      const originalDataLayer = (window as any).dataLayer;
      const originalGtagFn = window.gtag;
      expect(originalScript).toBeInTheDocument();

      document.cookie = '_ga=GA1.2.123456789.1234567890; path=/';
      document.cookie = '_ga_TEST=GS1.1.123456789.1.0.1234567890.0.0.0; path=/';

      // Act 1: opt out mid-session
      setSendUsageMetricsEnabled(false);
      initAnalytics();

      // Assert 1: disable flag set, cookies purged, original container hook preserved
      expect((window as any)['ga-disable-G-TEST12345']).toBe(true);
      expect(document.cookie).not.toContain('_ga=');
      expect(document.getElementById('gtag-script')).toBe(originalScript);
      expect((window as any).dataLayer).toBe(originalDataLayer);
      expect(window.gtag).toBe(originalGtagFn);

      // Act 2: re-enable mid-session without reload
      const lengthBeforeReEnable = originalDataLayer.length;
      setSendUsageMetricsEnabled(true);
      initAnalytics();

      // Assert 2: ga-disable cleared and config re-issued on the same hooked dataLayer
      expect((window as any)['ga-disable-G-TEST12345']).toBeUndefined();
      expect((window as any).dataLayer).toBe(originalDataLayer);
      expect(originalDataLayer.length).toBeGreaterThan(lengthBeforeReEnable);
    });
  });

  describe('trackEvent', () => {
    it('should attach the current cleaned page_location to every event and refresh it for automatic events', () => {
      // Arrange: land on one page, then navigate client-side
      setSendUsageMetricsEnabled(true);
      window.history.pushState({}, '', '/?github=secret/repo');
      window.history.pushState({}, '', '/new?github=secret/repo#hash');

      try {
        // Act
        trackEvent('keyboard_generated');

        // Assert
        const expectedLocation = `${window.location.origin}/new`;
        const calls = (window.gtag as Mock).mock.calls;
        expect(calls[0]).toEqual(['set', { page_location: expectedLocation }]);
        expect(calls[1]?.[0]).toBe('event');
        expect(calls[1]?.[2]).toEqual(
          expect.objectContaining({ page_location: expectedLocation })
        );
      } finally {
        window.history.pushState({}, '', '/');
      }
    });

    it('should call window.gtag with GUI, Ergogen versions, and is_pwa when enabled and gtag is defined', () => {
      setSendUsageMetricsEnabled(true);
      const eventName = 'test_event';
      const eventParams = { param1: 'value1', param2: 123 };

      trackEvent(eventName, eventParams);

      expect(window.gtag).toHaveBeenCalledWith('event', eventName, {
        gui_version: GUI_VERSION,
        ergogen_version: `github:ergogen/ergogen#v${ergogenPkg.version}`,
        is_pwa: false,
        page_location: `${window.location.origin}/`,
        param1: 'value1',
        param2: 123,
      });
    });

    it('should call window.gtag with versions and is_pwa when eventParams is not provided', () => {
      setSendUsageMetricsEnabled(true);
      const eventName = 'test_event';

      trackEvent(eventName);

      expect(window.gtag).toHaveBeenCalledWith('event', eventName, {
        gui_version: GUI_VERSION,
        ergogen_version: `github:ergogen/ergogen#v${ergogenPkg.version}`,
        is_pwa: false,
        page_location: `${window.location.origin}/`,
      });
    });

    it('should not send the constant event_category parameter', () => {
      setSendUsageMetricsEnabled(true);

      trackEvent('test_event');

      const eventCall = (window.gtag as Mock).mock.calls[1];
      assert(eventCall);
      expect(eventCall[2]).not.toHaveProperty('event_category');
    });

    it('should reflect custom Ergogen versions from environment variables', () => {
      setSendUsageMetricsEnabled(true);
      vi.stubEnv('VITE_ERGOGEN_VERSION', 'github:ceoloide/ergogen#v4.3.0');
      const eventName = 'test_event';

      trackEvent(eventName);

      expect(window.gtag).toHaveBeenCalledWith('event', eventName, {
        gui_version: GUI_VERSION,
        ergogen_version: 'github:ceoloide/ergogen#v4.3.0',
        is_pwa: false,
        page_location: `${window.location.origin}/`,
      });
    });

    it('should set is_pwa to true when running in standalone mode', () => {
      setSendUsageMetricsEnabled(true);
      const originalStandalone = (window.navigator as any).standalone;
      Object.defineProperty(window.navigator, 'standalone', {
        value: true,
        configurable: true,
      });

      trackEvent('test_event');

      expect(window.gtag).toHaveBeenCalledWith('event', 'test_event', {
        gui_version: GUI_VERSION,
        ergogen_version: `github:ergogen/ergogen#v${ergogenPkg.version}`,
        is_pwa: true,
        page_location: `${window.location.origin}/`,
      });

      Object.defineProperty(window.navigator, 'standalone', {
        value: originalStandalone,
        configurable: true,
      });
    });

    it('should not call window.gtag when analytics is disabled', () => {
      setSendUsageMetricsEnabled(false);
      const mockGtag = vi.fn();
      window.gtag = mockGtag;

      trackEvent('test_event');

      expect(mockGtag).not.toHaveBeenCalled();
    });

    it('should not throw or call anything when window.gtag is undefined', () => {
      setSendUsageMetricsEnabled(true);
      (window as any).gtag = undefined;

      expect(() => trackEvent('test_event')).not.toThrow();
    });
  });

  describe('page_referrer', () => {
    /** The last argument of each gtag call that sets page fields. */
    const pageFieldsOfEachCall = () =>
      Array.from((window as any).dataLayer as IArguments[])
        .filter((entry) => ['config', 'set', 'event'].includes(entry[0]))
        .map((entry) => entry[entry.length - 1]);

    const openWithReferrer = (referrer: string) => {
      vi.spyOn(document, 'referrer', 'get').mockReturnValue(referrer);
      delete (window as any).gtag;
      setSendUsageMetricsEnabled(true);
      initAnalytics();
      trackEvent('page_view');
    };

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('should send a referrer on the origin of the app without its query and fragment', () => {
      // Arrange / Act
      openWithReferrer(
        `${window.location.origin}/new?from=MarkerFrom#MarkerHash`
      );

      // Assert
      const fields = pageFieldsOfEachCall();
      expect(fields.length).toBeGreaterThanOrEqual(3);
      for (const params of fields) {
        expect(params.page_referrer).toBe(`${window.location.origin}/new`);
      }
    });

    it('should send a referrer on another origin as the browser gives it', () => {
      // Arrange
      const referrer = 'https://example.com/a/page?q=keyboard';

      // Act
      openWithReferrer(referrer);

      // Assert
      for (const params of pageFieldsOfEachCall()) {
        expect(params.page_referrer).toBe(referrer);
      }
    });

    it.each([
      ['no referrer', ''],
      ['a referrer that is not a URL', 'not a url'],
    ])('should set no page_referrer for %s', (_, referrer) => {
      // Arrange / Act
      openWithReferrer(referrer);

      // Assert
      for (const params of pageFieldsOfEachCall()) {
        expect(params).not.toHaveProperty('page_referrer');
      }
    });
  });

  describe('classifyFileType', () => {
    it('should map supported extensions case-insensitively', () => {
      expect(classifyFileType('corne.yaml')).toBe('yaml');
      expect(classifyFileType('CORNE.YML')).toBe('yml');
      expect(classifyFileType('board.json')).toBe('json');
      expect(classifyFileType('archive.zip')).toBe('zip');
      expect(classifyFileType('layout.ekb')).toBe('ekb');
    });

    it('should never return free text from the filename', () => {
      expect(classifyFileType('john.smith')).toBe('other');
      expect(classifyFileType('corne v2.final draft')).toBe('other');
      expect(classifyFileType('README')).toBe('other');
    });
  });

  describe('classifyInjectionType', () => {
    it('should keep the three injection types', () => {
      expect(classifyInjectionType('footprint')).toBe('footprint');
      expect(classifyInjectionType('outline')).toBe('outline');
      expect(classifyInjectionType('template')).toBe('template');
    });

    it('should never return a type that a share link or a file made up', () => {
      expect(classifyInjectionType('MarkerType')).toBe('other');
      expect(classifyInjectionType('')).toBe('other');
    });
  });

  describe('error text', () => {
    it.each([
      [
        'a name after an apostrophe',
        "Can't read the data of 'MarkerFile.zip'. Is it in a supported JavaScript type?",
      ],
      [
        'a name without quotes',
        'No pin numbered 3 on library symbol MarkerSymbol',
      ],
    ])(
      'should send an exception with %s by its location and code alone',
      (_, message) => {
        // Arrange
        setSendUsageMetricsEnabled(true);
        const err = new TypeError(message);
        err.stack = [
          `TypeError: ${message}`,
          '    at analyze (https://ergogen.ceoloide.com/assets/index-abc.js:1:200)',
          '    at run (https://ergogen.ceoloide.com/assets/index-abc.js:1:300)',
        ].join('\n');

        // Act
        trackError(err, false, 'unhandled_error');

        // Assert
        const params = (window.gtag as Mock).mock.calls[1]?.[2];
        expect(params.description).toBe('[unhandled_error] UNCLASSIFIED');
        expect(params.error_stack.startsWith('at analyze')).toBe(true);
        expect(params.error_stack.length).toBeLessThanOrEqual(100);
        expect(JSON.stringify(params)).not.toMatch(/marker/i);
      }
    );
  });

  describe('trackError', () => {
    it('should send an error without a code as UNCLASSIFIED and keep the other parameters', () => {
      setSendUsageMetricsEnabled(true);
      trackError('test error message', true, 'unhandled_error');

      expect(window.gtag).toHaveBeenCalledWith('event', 'exception', {
        gui_version: GUI_VERSION,
        ergogen_version: `github:ergogen/ergogen#v${ergogenPkg.version}`,
        is_pwa: false,
        page_location: `${window.location.origin}/`,
        description: '[unhandled_error] UNCLASSIFIED',
        fatal: true,
        error_stack: undefined,
        error_code: 'UNCLASSIFIED',
        error_kind: 'app',
        error_location: 'unhandled_error',
      });
    });

    it('should send the stack of an Error object without its message', () => {
      setSendUsageMetricsEnabled(true);
      const err = new Error('nested failure');
      trackError(err, false, 'canvas_renderer');

      expect(window.gtag).toHaveBeenCalledWith('event', 'exception', {
        gui_version: GUI_VERSION,
        ergogen_version: `github:ergogen/ergogen#v${ergogenPkg.version}`,
        is_pwa: false,
        page_location: `${window.location.origin}/`,
        description: '[canvas_renderer] UNCLASSIFIED',
        fatal: false,
        error_stack: expect.any(String),
        error_code: 'UNCLASSIFIED',
        error_kind: 'app',
        error_location: 'canvas_renderer',
      });
    });

    it('should send the code of the reporter for an error without its own code', () => {
      setSendUsageMetricsEnabled(true);

      trackError(
        'Worker crash',
        false,
        'ergogen_worker',
        'GENERATION_WORKER_FAILED'
      );

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'exception',
        expect.objectContaining({
          description: '[ergogen_worker] GENERATION_WORKER_FAILED',
          error_stack: undefined,
          error_code: 'GENERATION_WORKER_FAILED',
          error_kind: 'app',
          error_location: 'ergogen_worker',
        })
      );
    });

    it('should send the code of a DiagnosticError over the code of the reporter', () => {
      setSendUsageMetricsEnabled(true);

      trackError(
        new DiagnosticError('STL_WORKER_FAILED'),
        false,
        'canvas_renderer',
        'STL_PREVIEW_FAILED'
      );

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'exception',
        expect.objectContaining({
          description: '[canvas_renderer] STL_WORKER_FAILED',
          error_code: 'STL_WORKER_FAILED',
          error_location: 'canvas_renderer',
        })
      );
    });

    it('should send a configuration error by its code, without its message', () => {
      setSendUsageMetricsEnabled(true);

      trackError(
        'Unknown point reference MarkerZone',
        false,
        'unhandled_error',
        'CONFIG_INVALID'
      );

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'exception',
        expect.objectContaining({
          description: '[unhandled_error] CONFIG_INVALID',
          error_code: 'CONFIG_INVALID',
          error_kind: 'config',
        })
      );
    });

    it('should send no line of a message that looks like a stack frame', () => {
      // Arrange: KiCanvas puts the line of the file that it could not read
      // after the first line of its message, and V8 starts the stack with the
      // whole message.
      setSendUsageMetricsEnabled(true);
      const err = new Error(
        'Unexpected character at index 4: (\nContext: \n  at MarkerFunction (MarkerFile.js:1:2)'
      );

      // Act
      trackError(err, false, 'unhandled_error');

      // Assert
      const params = (window.gtag as Mock).mock.calls[1]?.[2];
      expect(err.stack).toMatch(/at MarkerFunction/);
      expect(params.error_stack).toMatch(/^at /);
      expect(JSON.stringify(params)).not.toMatch(/marker/i);
    });

    it.each([
      [
        'a DiagnosticError',
        new DiagnosticError('CONFIG_INVALID', {
          cause: 'Unknown point reference MarkerZone',
        }),
        undefined,
        'CONFIG_INVALID',
        'config',
      ],
      [
        'an error with the code of its reporter',
        new Error('MarkerFootprint is not a function'),
        'INJECTION_INVALID',
        'INJECTION_INVALID',
        'config',
      ],
      [
        'an error without a code',
        new Error('MarkerZone: 1'),
        undefined,
        'UNCLASSIFIED',
        'app',
      ],
    ] as const)(
      'should print the detail of %s but send only its code, kind, and location',
      (_, error, fallbackCode, code, kind) => {
        // Arrange
        setSendUsageMetricsEnabled(true);

        // Act
        trackError(error, false, 'ergogen_worker', fallbackCode);

        // Assert
        expect(consoleError.mock.calls[0]?.[0]).toMatch(/^Error: .*Marker/m);
        const params = (window.gtag as Mock).mock.calls[1]?.[2];
        expect(params).toMatchObject({
          error_code: code,
          error_kind: kind,
          error_location: 'ergogen_worker',
        });
        expect(JSON.stringify(params)).not.toMatch(/marker/i);
      }
    );

    it('should accept only a code of the catalog', () => {
      // pnpm typecheck fails when a line under @ts-expect-error compiles.
      const misuse = () =>
        // @ts-expect-error -- UNKNOWN_CODE is not a code of the catalog.
        trackError('x', false, 'unhandled_error', 'UNKNOWN_CODE');

      expect(misuse).toBeTypeOf('function');
    });

    it('should print the diagnostic to the console when usage metrics are off', () => {
      setSendUsageMetricsEnabled(false);

      trackError('Worker crash', false, 'jscad_worker', 'STL_WORKER_FAILED');

      expect(consoleError).toHaveBeenCalledTimes(1);
      const lines = String(consoleError.mock.calls[0]?.[0]).split('\n');
      expect(lines[0]).toMatch(/^STL_WORKER_FAILED: /);
      expect(lines[1]).toBe('Error: Worker crash');
      expect(lines[2]).toBe('Location: jscad_worker');
      expect(lines.at(-1)).toBe(
        'Agents: .agents/skills/ergogen-gui-diagnostics/SKILL.md#stl_worker_failed'
      );
      expect(window.gtag).not.toHaveBeenCalledWith(
        'event',
        'exception',
        expect.anything()
      );
    });
  });

  describe('global error listeners', () => {
    let mockAddListener: any;
    let mockRemoveListener: any;
    let listeners: Record<string, (...args: any[]) => void>;

    beforeEach(() => {
      listeners = {};
      mockAddListener = vi
        .spyOn(window, 'addEventListener')
        .mockImplementation((event, callback) => {
          listeners[event] = callback as (...args: any[]) => void;
        });
      mockRemoveListener = vi
        .spyOn(window, 'removeEventListener')
        .mockImplementation((event) => {
          delete listeners[event];
        });
    });

    afterEach(() => {
      mockAddListener.mockRestore();
      mockRemoveListener.mockRestore();
      removeGlobalErrorTracking();
    });

    it('should register and deregister global error handlers', () => {
      setupGlobalErrorTracking();
      expect(window.addEventListener).toHaveBeenCalledWith(
        'error',
        expect.any(Function)
      );
      expect(window.addEventListener).toHaveBeenCalledWith(
        'unhandledrejection',
        expect.any(Function)
      );

      removeGlobalErrorTracking();
      expect(window.removeEventListener).toHaveBeenCalledWith(
        'error',
        expect.any(Function)
      );
      expect(window.removeEventListener).toHaveBeenCalledWith(
        'unhandledrejection',
        expect.any(Function)
      );
    });

    it('should track global errors and unhandled rejections', () => {
      setSendUsageMetricsEnabled(true);
      setupGlobalErrorTracking();

      // Trigger error event
      if (listeners['error']) {
        listeners['error']({
          error: new Error('unhandled crash'),
          message: 'unhandled crash',
        });
      }

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'exception',
        expect.objectContaining({
          description: '[unhandled_error] UNCLASSIFIED',
          fatal: false,
          error_code: 'UNCLASSIFIED',
          error_location: 'unhandled_error',
        })
      );

      // Trigger promise rejection event
      if (listeners['unhandledrejection']) {
        listeners['unhandledrejection']({
          reason: new Error('promise failure'),
        });
      }

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'exception',
        expect.objectContaining({
          description: '[unhandled_rejection] UNCLASSIFIED',
          fatal: false,
          error_code: 'UNCLASSIFIED',
          error_location: 'unhandled_rejection',
        })
      );
    });
  });

  describe('isLiveTelemetryBlocked', () => {
    it('should not block test environment or G-TEST ids', () => {
      expect(isLiveTelemetryBlocked('G-TEST12345')).toBe(false);
    });

    it('should allow override with VITE_FORCE_ANALYTICS or window.__FORCE_ANALYTICS__', () => {
      vi.stubEnv('VITE_FORCE_ANALYTICS', 'true');
      expect(isLiveTelemetryBlocked('G-REAL12345')).toBe(false);
      vi.unstubAllEnvs();

      (window as any).__FORCE_ANALYTICS__ = true;
      expect(isLiveTelemetryBlocked('G-REAL12345')).toBe(false);
      delete (window as any).__FORCE_ANALYTICS__;
    });

    it('should block localhost or 127.0.0.1 when not in test mode or forced', () => {
      // Mock import.meta.env.MODE temporarily to production
      vi.stubEnv('MODE', 'production');
      vi.stubEnv('DEV', false);

      const originalLocation = window.location;
      delete (window as any).location;
      (window as any).location = { hostname: 'localhost' };

      expect(isLiveTelemetryBlocked('G-46F2L343EK')).toBe(true);

      (window as any).location = { hostname: '127.0.0.1' };
      expect(isLiveTelemetryBlocked('G-46F2L343EK')).toBe(true);

      (window as any).location = { hostname: 'ergogen.xyz' };
      expect(isLiveTelemetryBlocked('G-46F2L343EK')).toBe(false);

      (window as any).location = originalLocation;
    });
  });
});
