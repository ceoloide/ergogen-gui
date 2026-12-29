// Checks the health of a release on a public site:
//
//   pnpm release:health <site-or-url> [--metrics-file <path>]
//
// The site is `qa`, `production`, or an http or https URL. SITES holds the
// addresses of the two names and the variables that replace them.
//
// First, the script runs the generate journey, the editor and generation
// check of `pnpm verify`, against the site. The browser blocks each request to
// another origin, and the journey fails when a request to Google Analytics or
// Google Tag Manager is not blocked, so the run adds no session to the
// analytics of the site. The proof is in reports/verify/generate/.
//
// With --metrics-file, the script then compares the newest version in the file
// with the version before it, and prints `same`, `worse`, or `unknown` and the
// exceptions that only the newest version has. The section "Release health" of
// DEVELOPMENT.md documents the file. Any analytics backend can produce it.
//
// Exit status: 0 when the journey passed and the metrics are not worse, 1 when
// the journey failed or the metrics are worse, 2 when the arguments or the
// metrics file are wrong. In that case the script does not run the journey.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { checkoutContext, verify } from '../verify/verify.mts';

const USAGE =
  'Usage: pnpm release:health <qa|production|url> [--metrics-file <path>]';

/** The named sites. A fork sets the variables to its own deployments. */
const SITES = {
  qa: {
    variable: 'RELEASE_HEALTH_QA_URL',
    url: 'https://ergogen.ceoloide.com',
  },
  production: {
    variable: 'RELEASE_HEALTH_PRODUCTION_URL',
    url: 'https://ergogen.xyz',
  },
};

/** Below this number of sessions on the newest version, the result is unknown. */
const MIN_SESSIONS = 100;

/**
 * The address of a named site or a URL, with a slash at the end, so that the
 * journey can open a site below a base path.
 */
export function resolveSite(
  site: string,
  env: Record<string, string | undefined>
): string {
  const named = Object.hasOwn(SITES, site)
    ? SITES[site as keyof typeof SITES]
    : undefined;
  const address = named ? env[named.variable] || named.url : site;
  const url = URL.parse(address);
  if (url?.protocol !== 'https:' && url?.protocol !== 'http:') {
    throw new Error(
      `${named ? named.variable : 'The site'} must be ${named ? '' : 'qa, production, or '}an http or https URL, not ${address}.`
    );
  }
  url.search = '';
  url.hash = '';
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

interface ExceptionRow {
  /** The sessions of the version that sent this exception. */
  sessions: number;
  /** The code, or the message when the row has no code. */
  name: string;
  kind?: 'app' | 'config';
}

interface VersionMetrics {
  version: string;
  sessions: number;
  exceptions: ExceptionRow[];
}

export interface Metrics {
  /** The hostname of the site that every row comes from. */
  site: string;
  versions: VersionMetrics[];
}

type Fields = Record<string, unknown>;

function fieldsOf(value: unknown, where: string): Fields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error(`${where} must be an object.`);
  }
  return value as Fields;
}

function listOf(fields: Fields, name: string, where: string): unknown[] {
  const value = fields[name];
  if (!Array.isArray(value)) {
    throw new Error(`${where}.${name} must be an array.`);
  }
  return value;
}

function textOf(fields: Fields, name: string, where: string): string {
  const value = fields[name];
  if (typeof value !== 'string' || value === '') {
    throw new Error(`${where}.${name} must be a string that is not empty.`);
  }
  return value;
}

function countOf(fields: Fields, name: string, where: string): number {
  const value = fields[name];
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${where}.${name} must be a whole number, 0 or more.`);
  }
  return value;
}

function parseException(value: unknown, where: string): ExceptionRow {
  const fields = fieldsOf(value, where);
  const sessions = countOf(fields, 'sessions', where);
  const nameField = ['error_code', 'message'].find(
    (field) => fields[field] != null
  );
  if (!nameField) {
    throw new Error(`${where} needs an error_code or a message.`);
  }
  const name = textOf(fields, nameField, where);
  const kind = fields.kind ?? undefined;
  if (kind === 'app' || kind === 'config') return { sessions, name, kind };
  if (kind !== undefined || nameField === 'error_code') {
    throw new Error(
      `${where}.kind must be "app" or "config". A row with an error_code needs it.`
    );
  }
  return { sessions, name };
}

function parseVersion(value: unknown, where: string): VersionMetrics {
  const fields = fieldsOf(value, where);
  const version = textOf(fields, 'version', where);
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(
      `${where}.version must be three numbers separated by dots, not ${version}.`
    );
  }
  const sessions = countOf(fields, 'sessions', where);
  const exceptions = listOf(fields, 'exceptions', where).map((row, index) =>
    parseException(row, `${where}.exceptions[${index}]`)
  );
  if (exceptions.some((row) => row.sessions > sessions)) {
    throw new Error(
      `${where} has an exception with more sessions than the version.`
    );
  }
  return { version, sessions, exceptions };
}

/** Reads the text of a metrics file. Fields that it does not know are ignored. */
export function parseMetrics(text: string): Metrics {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch (error) {
    throw new Error(
      `The metrics file is not JSON: ${(error as Error).message}`
    );
  }
  const fields = fieldsOf(json, 'metrics');
  const site = textOf(fields, 'site', 'metrics');
  const versions = listOf(fields, 'versions', 'metrics').map((value, index) =>
    parseVersion(value, `metrics.versions[${index}]`)
  );
  if (new Set(versions.map(({ version }) => version)).size < versions.length) {
    throw new Error('metrics.versions names a version twice.');
  }
  return { site, versions };
}

/** The exceptions of a version by code, or by message when a row has no code. */
interface VersionSummary {
  version: string;
  sessions: number;
  /** The sessions that sent an exception, at most every session. */
  exceptionSessions: number;
  exceptions: Map<string, number>;
}

export interface Comparison {
  result: 'same' | 'worse' | 'unknown';
  /** Why the result is unknown. */
  reason?: string;
  newest?: VersionSummary | undefined;
  previous?: VersionSummary;
  /** The exceptions of the newest version that the previous one did not send. */
  introduced: { name: string; sessions: number }[];
}

function summarize({
  version,
  sessions,
  exceptions,
}: VersionMetrics): VersionSummary {
  const groups = new Map<string, number>();
  let total = 0;
  for (const row of exceptions) {
    // An error in a configuration is no defect of the release.
    if (row.kind === 'config' || row.sessions === 0) continue;
    groups.set(row.name, (groups.get(row.name) ?? 0) + row.sessions);
    total += row.sessions;
  }
  return {
    version,
    sessions,
    exceptionSessions: Math.min(total, sessions),
    exceptions: groups,
  };
}

/** Compares the newest version with the version before it. */
export function compareVersions({ versions }: Metrics): Comparison {
  const [newest, previous] = versions
    .toSorted((a, b) =>
      b.version.localeCompare(a.version, 'en', { numeric: true })
    )
    .map(summarize);
  if (!newest || !previous) {
    return {
      result: 'unknown',
      reason: 'the metrics file has fewer than 2 versions',
      newest,
      introduced: [],
    };
  }
  const introduced = [...newest.exceptions]
    .filter(([name]) => !previous.exceptions.has(name))
    .map(([name, sessions]) => ({ name, sessions }))
    .sort((a, b) => b.sessions - a.sessions);
  const versionsAndExceptions = { newest, previous, introduced };
  const unknown = (reason: string): Comparison => ({
    result: 'unknown',
    reason,
    ...versionsAndExceptions,
  });
  if (newest.sessions < MIN_SESSIONS) {
    return unknown(`${newest.version} has fewer than ${MIN_SESSIONS} sessions`);
  }
  if (previous.sessions === 0) {
    return unknown(`${previous.version} has no session`);
  }
  // The shares, multiplied by both session counts, so that equal shares
  // compare as equal.
  const worse =
    newest.exceptionSessions * previous.sessions >
    previous.exceptionSessions * newest.sessions;
  return { result: worse ? 'worse' : 'same', ...versionsAndExceptions };
}

function describeVersion(summary: VersionSummary): string {
  const { version, sessions, exceptionSessions } = summary;
  const share =
    sessions === 0
      ? 'no session'
      : `${((100 * exceptionSessions) / sessions).toFixed(2)}% (${exceptionSessions} of ${sessions} sessions)`;
  return `  ${version}: ${share}`;
}

function report(comparison: Comparison): string[] {
  const { result, reason, newest, previous, introduced } = comparison;
  return [
    `Metrics: ${result}${reason ? `, because ${reason}` : ''}.`,
    'Sessions with an exception:',
    ...[newest, previous].flatMap((summary) =>
      summary ? [describeVersion(summary)] : []
    ),
    ...(introduced.length > 0
      ? [
          `New exceptions in ${newest!.version}:`,
          ...introduced.map(
            ({ name, sessions }) => `  ${name} (sessions: ${sessions})`
          ),
        ]
      : []),
  ];
}

export interface HealthContext {
  env: Record<string, string | undefined>;
  print: (line: string) => void;
  /** Runs the journey against the URL and returns its exit status. */
  smoke: (url: string) => Promise<number>;
}

function readMetrics(path: string, url: string): Metrics {
  const metrics = parseMetrics(readFileSync(path, 'utf8'));
  const { hostname } = new URL(url);
  // Two sites have different visitors, so their metrics do not compare.
  if (metrics.site !== hostname) {
    throw new Error(
      `The metrics file is for ${metrics.site}, not for ${hostname}.`
    );
  }
  return metrics;
}

export async function main(
  args: string[],
  { env, print, smoke }: HealthContext
): Promise<number> {
  let url: string;
  let metrics: Metrics | undefined;
  try {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: { 'metrics-file': { type: 'string' } },
    });
    const [site] = positionals;
    if (site === undefined || positionals.length !== 1) {
      throw new Error('Give one site.');
    }
    url = resolveSite(site, env);
    const file = values['metrics-file'];
    metrics = file === undefined ? undefined : readMetrics(file, url);
  } catch (error) {
    console.error(`${(error as Error).message}\n${USAGE}`);
    return 2;
  }

  const passed = (await smoke(url)) === 0;
  print(`Smoke check of ${url}: ${passed ? 'passed' : 'failed'}.`);
  const comparison = metrics && compareVersions(metrics);
  if (comparison) report(comparison).forEach(print);
  return passed && comparison?.result !== 'worse' ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = await main(process.argv.slice(2), {
    env: process.env,
    print: (line) => console.log(line),
    smoke: (url) =>
      verify(['generate'], checkoutContext, { url, tagged: true }),
  });
}
