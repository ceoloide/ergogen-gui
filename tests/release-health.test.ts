// @vitest-environment node
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Route } from '@playwright/test';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { blockOtherHosts } from '../e2e/utils/blockOtherHosts';
import {
  compareVersions,
  main,
  parseMetrics,
  resolveSite,
} from '../scripts/release/health.mts';

type Row = Record<string, unknown>;

const version = (name: string, sessions: number, exceptions: Row[] = []) => ({
  version: name,
  sessions,
  exceptions,
});

const metricsText = (...versions: Row[]) =>
  JSON.stringify({ site: 'ergogen.example.com', versions });

const compare = (...versions: Row[]) =>
  compareVersions(parseMetrics(metricsText(...versions)));

const workerFailed = (sessions: number) => ({
  error_code: 'GENERATION_WORKER_FAILED',
  kind: 'app',
  sessions,
});

const configInvalid = (sessions: number) => ({
  error_code: 'CONFIG_INVALID',
  kind: 'config',
  sessions,
});

describe('compareVersions', () => {
  it.each([
    ['equal', 4],
    ['lower', 1],
  ])('prints same when the share of sessions is %s', (_, sessions) => {
    // 4 of 200 sessions is the same share as 20 of 1000.
    const comparison = compare(
      version('1.2.0', 200, [workerFailed(sessions)]),
      version('1.1.0', 1000, [workerFailed(20)])
    );

    expect(comparison).toMatchObject({ result: 'same', introduced: [] });
  });

  it('prints worse when the share is higher, and lists the new codes and messages', () => {
    const comparison = compare(
      version('1.1.0', 1000, [workerFailed(20)]),
      version('1.2.0', 200, [
        workerFailed(4),
        { message: 'Worker crash', sessions: 1 },
        { error_code: 'STL_WORKER_FAILED', kind: 'app', sessions: 2 },
      ])
    );

    expect(comparison.result).toBe('worse');
    expect(comparison.newest).toMatchObject({
      version: '1.2.0',
      exceptionSessions: 7,
    });
    expect(comparison.introduced).toEqual([
      { name: 'STL_WORKER_FAILED', sessions: 2 },
      { name: 'Worker crash', sessions: 1 },
    ]);
  });

  it('compares the newest version only with the version before it', () => {
    // By text, 0.21.9 sorts after 0.21.11 and 0.21.10.
    const comparison = compare(
      version('0.21.9', 1000, [workerFailed(500)]),
      version('0.21.11', 1000, [workerFailed(20)]),
      version('0.21.10', 1000, [workerFailed(10)])
    );

    expect(comparison).toMatchObject({
      result: 'worse',
      newest: { version: '0.21.11' },
      previous: { version: '0.21.10' },
    });
  });

  it('groups rows by code when they have one, whatever their messages are', () => {
    const comparison = compare(
      version('1.2.0', 100, [
        { ...workerFailed(1), message: 'new text' },
        { ...workerFailed(1), message: 'another text' },
      ]),
      version('1.1.0', 100, [{ ...workerFailed(2), message: 'old text' }])
    );

    expect(comparison).toMatchObject({ result: 'same', introduced: [] });
    expect(comparison.newest?.exceptionSessions).toBe(2);
  });

  it('ignores rows of the kind config', () => {
    const comparison = compare(
      version('1.2.0', 200, [
        workerFailed(2),
        configInvalid(150),
        { message: 'Invalid YAML', kind: 'config', sessions: 9 },
      ]),
      version('1.1.0', 200, [workerFailed(2)])
    );

    expect(comparison).toMatchObject({ result: 'same', introduced: [] });
    expect(comparison.newest?.exceptionSessions).toBe(2);
  });

  it.each([
    [99, 'unknown'],
    [100, 'worse'],
  ])(
    'with %i sessions on the newest version prints %s',
    (sessions, expected) => {
      const comparison = compare(
        version('1.2.0', sessions, [workerFailed(50)]),
        version('1.1.0', 1000)
      );

      expect(comparison.result).toBe(expected);
      expect(comparison.introduced).toEqual([
        { name: 'GENERATION_WORKER_FAILED', sessions: 50 },
      ]);
    }
  );

  it.each([
    ['no version', []],
    ['one version', [version('1.2.0', 500)]],
    [
      'no session on the previous version',
      [version('1.2.0', 500), version('1.1.0', 0)],
    ],
  ])('prints unknown with %s', (_, versions) => {
    expect(compare(...versions).result).toBe('unknown');
  });
});

describe('parseMetrics', () => {
  it.each([
    ['{', 'not JSON'],
    ['[]', 'metrics must be an object'],
    ['{"versions": []}', 'metrics.site must be a string'],
    ['{"site": "a.example"}', 'metrics.versions must be an array'],
    [metricsText(version('(not set)', 1)), 'three numbers'],
    [metricsText(version('1.0.0', -1)), 'sessions must be a whole number'],
    [metricsText(version('1.0.0', 1), version('1.0.0', 2)), 'twice'],
    [
      metricsText(version('1.0.0', 5, [{ sessions: 1 }])),
      'exceptions[0] needs an error_code or a message',
    ],
    [
      metricsText(version('1.0.0', 5, [{ error_code: 'X', sessions: 1 }])),
      'kind must be "app" or "config"',
    ],
    [metricsText(version('1.0.0', 5, [workerFailed(6)])), 'more sessions than'],
  ])('rejects %s', (text, reason) => {
    expect(() => parseMetrics(text)).toThrow(reason);
  });
});

describe('resolveSite', () => {
  it.each([
    ['qa', {}, 'https://ergogen.ceoloide.com/'],
    ['production', {}, 'https://ergogen.xyz/'],
    [
      'qa',
      { RELEASE_HEALTH_QA_URL: 'https://qa.example.com' },
      'https://qa.example.com/',
    ],
    [
      'production',
      { RELEASE_HEALTH_PRODUCTION_URL: 'https://example.com/app' },
      'https://example.com/app/',
    ],
    ['https://example.com/app?x=1#y', {}, 'https://example.com/app/'],
  ])('resolves %s with %j to %s', (site, env, url) => {
    expect(resolveSite(site, env)).toBe(url);
  });

  it.each([
    ['staging', {}, 'The site must be qa, production, or an http'],
    ['file:///tmp/app', {}, 'The site must be'],
    [
      'qa',
      { RELEASE_HEALTH_QA_URL: 'example.com' },
      'RELEASE_HEALTH_QA_URL must be an http or https URL',
    ],
  ])('rejects %s with %j', (site, env, reason) => {
    expect(() => resolveSite(site, env)).toThrow(reason);
  });
});

describe('pnpm release:health', () => {
  const site = 'https://ergogen.example.com';
  let folder: string;
  let printed: string[];
  let checked: string[];
  let errors: string[];

  const run = (args: string[], smokeStatus = 0) =>
    main(args, {
      env: {},
      print: (line) => printed.push(line),
      smoke: async (url) => {
        checked.push(url);
        return smokeStatus;
      },
    });

  const metricsFile = (...versions: Row[]) => {
    const file = join(folder, 'metrics.json');
    writeFileSync(file, metricsText(...versions));
    return file;
  };

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), 'release-health-test-'));
    printed = [];
    checked = [];
    errors = [];
    vi.spyOn(console, 'error').mockImplementation((line) => {
      errors.push(String(line));
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    rmSync(folder, { recursive: true, force: true });
  });

  it.each([
    [0, 0, 'passed'],
    [1, 1, 'failed'],
  ])(
    'without metrics, exits like the journey, which exits with %i',
    async (smokeStatus, expected, word) => {
      const status = await run([site], smokeStatus);

      expect(status).toBe(expected);
      expect(checked).toEqual([`${site}/`]);
      expect(printed).toEqual([`Smoke check of ${site}/: ${word}.`]);
    }
  );

  it('exits with 1 and prints the measure when the metrics are worse', async () => {
    const file = metricsFile(
      version('1.2.0', 200, [workerFailed(5)]),
      version('1.1.0', 1000)
    );

    const status = await run([site, '--metrics-file', file]);

    expect(status).toBe(1);
    expect(printed).toEqual([
      `Smoke check of ${site}/: passed.`,
      'Metrics: worse.',
      'Sessions with an exception:',
      '  1.2.0: 2.50% (5 of 200 sessions)',
      '  1.1.0: 0.00% (0 of 1000 sessions)',
      'New exceptions in 1.2.0:',
      '  GENERATION_WORKER_FAILED (sessions: 5)',
    ]);
  });

  it('exits with 0 when the metrics are unknown', async () => {
    const file = metricsFile(version('1.2.0', 200));

    const status = await run([site, '--metrics-file', file]);

    expect(status).toBe(0);
    expect(printed).toContain(
      'Metrics: unknown, because the metrics file has fewer than 2 versions.'
    );
  });

  it('exits with 1 when the journey failed, also when the metrics are the same', async () => {
    const file = metricsFile(version('1.2.0', 200), version('1.1.0', 200));

    const status = await run([site, '--metrics-file', file], 1);

    expect(status).toBe(1);
    expect(printed).toContain('Metrics: same.');
  });

  it.each([
    [[], 'Give one site'],
    [['qa', 'production'], 'Give one site'],
    [['qa', '--unknown'], '--unknown'],
    [[site, '--metrics-file', '/no/such/file.json'], 'no such file'],
  ])('exits with 2 and checks no site for %j', async (args, reason) => {
    const status = await run(args);

    expect(status).toBe(2);
    expect(errors.join('\n')).toContain(reason);
    expect(checked).toEqual([]);
  });

  it('exits with 2 when the metrics file is for another site', async () => {
    const file = metricsFile(version('1.2.0', 200), version('1.1.0', 200));

    const status = await run(['qa', '--metrics-file', file]);

    expect(status).toBe(2);
    expect(errors.join('\n')).toContain(
      'for ergogen.example.com, not for ergogen.ceoloide.com'
    );
    expect(checked).toEqual([]);
  });
});

describe('blockOtherHosts', () => {
  // Sends a request through the route that the browser context of a journey
  // gets, and says what happens to it.
  const outcome = async (url: string) => {
    let handler: ((route: Route) => unknown) | undefined;
    await blockOtherHosts(
      {
        route: vi.fn(async (_pattern, routeHandler) => {
          handler = routeHandler;
          return {
            [Symbol.asyncDispose]: async () => {},
            dispose: async () => {},
          };
        }),
      },
      'https://ergogen.example.com/app/'
    );
    const route = {
      request: () => ({ url: () => url }),
      continue: () => 'sent',
      abort: (reason: string) => reason,
    };
    return handler!(route as unknown as Route);
  };

  it.each([
    'https://www.googletagmanager.com/gtag/js?id=G-EXAMPLE',
    'https://www.google-analytics.com/g/collect?v=2',
    'https://region1.google-analytics.com/g/collect?v=2',
  ])('blocks %s', async (url) => {
    expect(await outcome(url)).toBe('blockedbyclient');
  });

  it('sends a request to the site itself', async () => {
    expect(await outcome('https://ergogen.example.com/app/build-id.txt')).toBe(
      'sent'
    );
  });
});
