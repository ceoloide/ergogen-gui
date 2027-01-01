import { debugWorkerName, hasDebugFlag, logger } from './logger';

const levels = ['debug', 'info', 'warn', 'error'] as const;

/** Calls every level, and returns the console methods that printed. */
const printedLevels = () => {
  const detail = { id: 1 };
  const printers = levels.map((level) =>
    vi.spyOn(console, level).mockImplementation(() => {})
  );
  for (const level of levels) logger[level]('message', detail);
  return levels.filter((_, index) => {
    const calls = printers[index]?.mock.calls ?? [];
    if (calls.length > 0) expect(calls).toEqual([['message', detail]]);
    return calls.length > 0;
  });
};

const openPage = (search: string) => {
  const pageUrl = window.location.href;
  window.history.replaceState(null, '', search);
  onTestFinished(() => window.history.replaceState(null, '', pageUrl));
};

/** Replaces the globals of the page with those of a worker. */
const enterWorker = (name: string) => {
  vi.stubGlobal('window', undefined);
  vi.stubGlobal('self', { name });
};

describe('logger', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DEBUG_LOGS', undefined);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('prints only warnings and errors by default', () => {
    expect(printedLevels()).toEqual(['warn', 'error']);
    expect(debugWorkerName()).toBe('');
  });

  it.each([
    '?debug',
    '?debug=1',
    '?github=owner/repo&debug',
    '?%E0%A4%A&%&debug',
  ])('prints every level when the address has %s', (search) => {
    openPage(search);

    expect(printedLevels()).toEqual(levels);
  });

  it.each([
    '?debugger',
    '?ff_debug=true',
    '?github=debug',
    '#debug',
    '?%E0%A4%A&%',
  ])('prints only warnings and errors when the address has %s', (search) => {
    openPage(search);

    expect(printedLevels()).toEqual(['warn', 'error']);
  });

  it('prints every level in a build with VITE_DEBUG_LOGS=true', () => {
    vi.stubEnv('VITE_DEBUG_LOGS', 'true');

    expect(printedLevels()).toEqual(levels);
    expect(hasDebugFlag()).toBe(false);
  });

  it.each(['false', '', '1'])(
    'prints only warnings and errors in a build with VITE_DEBUG_LOGS=%s',
    (value) => {
      vi.stubEnv('VITE_DEBUG_LOGS', value);

      expect(printedLevels()).toEqual(['warn', 'error']);
    }
  );

  it('prints every level in a worker that a page with ?debug starts', () => {
    openPage('?debug');
    const name = debugWorkerName();

    enterWorker(name);

    expect(printedLevels()).toEqual(levels);
  });

  it('prints every level in a worker that a build with VITE_DEBUG_LOGS=true names', () => {
    vi.stubEnv('VITE_DEBUG_LOGS', 'true');
    const name = debugWorkerName();
    vi.stubEnv('VITE_DEBUG_LOGS', undefined);

    enterWorker(name);

    expect(printedLevels()).toEqual(levels);
  });

  it('prints only warnings and errors in a worker that another page starts', () => {
    const name = debugWorkerName();

    enterWorker(name);

    expect(printedLevels()).toEqual(['warn', 'error']);
  });

  it('prints only warnings and errors outside a page and a worker', () => {
    vi.stubGlobal('window', undefined);
    vi.stubGlobal('self', undefined);

    expect(printedLevels()).toEqual(['warn', 'error']);
  });
});
