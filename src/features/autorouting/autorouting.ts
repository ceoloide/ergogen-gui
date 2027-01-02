/**
 * Pure helpers for routing `.kicad_pcb` outputs on demand: which boards may
 * route, the names of the routed boards, how the routed boards join the
 * generated results, and whether a routed board is still current.
 */

import type { RouteProgress } from '@ceoloide/ergogen-autorouter';
import type { Results } from '../../shared/types/results';
import type { AutoroutingSettings } from '../../shared/lib/jlcpcbRules';

/**
 * A routed board, kept beside the generated results. `sourcePcb` and
 * `settingsKey` are the board and the settings it was routed from, which tell
 * whether the board is still current.
 */
export type RoutedEntry = {
  /** The name of the generated board that was routed. */
  sourceName: string;
  /** The name of the routed board, without the extension. */
  routedName: string;
  /** The `.kicad_pcb` text with the routed tracks and vias. */
  pcb: string;
  /** The Specctra DSN text that the router read. */
  dsn: string;
  /** The Specctra SES text that the router wrote. */
  ses: string;
  sourcePcb: string;
  settingsKey: string;
  status: 'complete' | 'partial';
  /** Connections that are still missing. */
  unrouted: number;
  stoppedBy: 'converged' | 'passes' | 'effort' | 'time';
  durationMs: number;
};

/**
 * A board waiting for the router, or being routed. The fields of the last
 * `RouteProgress` that the label of the job shows are absent until the router
 * reports its first progress.
 */
export type RoutingJob = {
  sourceName: string;
  routedName: string;
  sourcePcb: string;
  settings: AutoroutingSettings;
  settingsKey: string;
  state: 'queued' | 'routing';
} & Partial<
  Pick<
    RouteProgress,
    'phase' | 'pass' | 'conflicts' | 'netsRouted' | 'netsTotal'
  >
>;

/**
 * Whether a routed board still matches its source: `stale` when the source
 * board or the settings changed, `orphaned` when the source board is gone.
 */
type RoutedFreshness = 'fresh' | 'stale' | 'orphaned';

/** The first KiCad 8 board version, which the `kicad8` template writes. */
const KICAD8_VERSION = 20240108;

const ROUTED_SUFFIX = '_routed';

/** The `(version N)` of a `.kicad_pcb`, or `null` if it has none. */
const kicadPcbVersion = (pcb: string): number | null => {
  const match = pcb.match(/\(version\s+"?(\d+)"?\s*\)/);
  return match ? Number(match[1]) : null;
};

/**
 * Whether the board `name` gets an Autoroute button, and whether the button
 * works. Debug boards, whose names start with `_`, and routed boards get no
 * button. A board older than KiCad 8 gets a button that is `unsupported`.
 */
export const autorouteEligibility = (
  name: string,
  routedPcbs: Record<string, RoutedEntry>,
  rawPcbText: string
): 'eligible' | 'unsupported' | 'none' => {
  if (
    name.startsWith('_') ||
    name.endsWith(ROUTED_SUFFIX) ||
    Object.hasOwn(routedPcbs, name)
  ) {
    return 'none';
  }
  const version = kicadPcbVersion(rawPcbText);
  return version !== null && version >= KICAD8_VERSION
    ? 'eligible'
    : 'unsupported';
};

/** Whether the board `name` can be routed. */
export const isAutoroutable = (
  name: string,
  routedPcbs: Record<string, RoutedEntry>,
  rawPcbText: string
): boolean => autorouteEligibility(name, routedPcbs, rawPcbText) === 'eligible';

/** `base`, or `base_2`, `base_3` and so on: the first that is not taken. */
const firstFreeName = (base: string, isTaken: (name: string) => boolean) => {
  if (!isTaken(base)) return base;
  let counter = 2;
  while (isTaken(`${base}_${counter}`)) counter++;
  return `${base}_${counter}`;
};

/**
 * The name of the routed board of `sourceName`. A board routed again keeps
 * the name of its routed board or of its job. A new name is
 * `<sourceName>_routed`, or the first of `<sourceName>_routed_2`, `_3` and so
 * on that names no generated board, routed board or job.
 */
export const computeRoutedName = (
  sourceName: string,
  rawNames: readonly string[],
  entries: Record<string, RoutedEntry>,
  jobs: Record<string, RoutingJob>
): string => {
  const existing = [...Object.values(entries), ...Object.values(jobs)].find(
    (item) => item.sourceName === sourceName
  );
  if (existing) return existing.routedName;
  return firstFreeName(
    `${sourceName}${ROUTED_SUFFIX}`,
    (name) =>
      rawNames.includes(name) ||
      Object.hasOwn(entries, name) ||
      Object.hasOwn(jobs, name)
  );
};

/** The generated results with the routed boards, and the name each shows under. */
type MergedResults = {
  results: Results | null;
  /** Maps each routed board's name to the name it shows under. */
  routedExposedNames: Record<string, string>;
};

/**
 * Adds the routed boards to the generated results. Each routed board follows
 * its source board, and a board whose source is gone comes last. A routed
 * board whose name a generated board took since keeps its routing under the
 * next free name, `<name>_2` and so on. `pcbDsns` and `pcbSess` hold the DSN
 * and the SES of each routed board under the name of its source.
 *
 * Without routed boards, returns `rawResults` itself.
 */
export const mergeRoutedPcbs = (
  rawResults: Results | null,
  routedPcbs: Record<string, RoutedEntry>
): MergedResults => {
  const entries = Object.values(routedPcbs);
  if (entries.length === 0) {
    return { results: rawResults, routedExposedNames: {} };
  }

  const rawPcbs = rawResults?.pcbs ?? {};
  const taken = new Set([
    ...Object.keys(rawPcbs),
    ...entries.map((entry) => entry.routedName),
  ]);
  const routedExposedNames: Record<string, string> = {};
  for (const entry of entries) {
    if (!Object.hasOwn(rawPcbs, entry.routedName)) {
      routedExposedNames[entry.routedName] = entry.routedName;
      continue;
    }
    const exposedName = firstFreeName(entry.routedName, (name) =>
      taken.has(name)
    );
    taken.add(exposedName);
    routedExposedNames[entry.routedName] = exposedName;
  }

  const pcbs: Record<string, string> = {};
  const addRoutedPcb = (entry: RoutedEntry) => {
    const exposedName = routedExposedNames[entry.routedName];
    if (exposedName !== undefined) pcbs[exposedName] = entry.pcb;
  };
  for (const [name, pcb] of Object.entries(rawPcbs)) {
    pcbs[name] = pcb;
    for (const entry of entries) {
      if (entry.sourceName === name) {
        addRoutedPcb(entry);
      }
    }
  }
  for (const entry of entries) {
    if (!Object.hasOwn(rawPcbs, entry.sourceName)) {
      addRoutedPcb(entry);
    }
  }

  const pcbDsns: Record<string, string> = {};
  const pcbSess: Record<string, string> = {};
  for (const entry of entries) {
    pcbDsns[entry.sourceName] = entry.dsn;
    pcbSess[entry.sourceName] = entry.ses;
  }

  return {
    results: { ...rawResults, pcbs, pcbDsns, pcbSess },
    routedExposedNames,
  };
};

// Skip quoted text such as silkscreen labels. KiCad 8 writes the UTC day
// of generation in the title block's date field.
const normalizeKicadPcbForComparison = (pcb: string) =>
  pcb.replace(
    /"(?:[^"\\]|\\.)*"|\((uuid|tstamp)\s+(?:"[^"]*"|[^\s()"]+)\s*\)|\((date)\s+"\d{4}-\d{2}-\d{2}"\s*\)/g,
    (token, identifier, date) =>
      identifier || date ? `(${identifier ?? date})` : token
  );

// Keep just the last comparison for each live route. Editor renders reuse
// the result without retaining normalized copies of large boards.
const comparisons = new WeakMap<
  RoutedEntry,
  { current: string; source: string; matches: boolean }
>();

const matchesSource = (entry: RoutedEntry, current: string) => {
  const source = entry.sourcePcb;
  if (current === source) return true;
  const last = comparisons.get(entry);
  if (last?.current === current && last.source === source) return last.matches;
  const matches =
    normalizeKicadPcbForComparison(current) ===
    normalizeKicadPcbForComparison(source);
  comparisons.set(entry, { current, source, matches });
  return matches;
};

/** An undefined PCB map means the first generation has yet to finish. */
export const routedFreshness = (
  entry: RoutedEntry,
  rawPcbs: Record<string, string> | undefined,
  currentSettingsKey: string
): RoutedFreshness => {
  if (rawPcbs && !Object.hasOwn(rawPcbs, entry.sourceName)) return 'orphaned';
  if (currentSettingsKey !== entry.settingsKey) return 'stale';
  const current = rawPcbs?.[entry.sourceName];
  return current === undefined || matchesSource(entry, current)
    ? 'fresh'
    : 'stale';
};

/** The message for a board that the router returned unchanged. */
export const noConnectionsNotice = (sourceName: string): string =>
  `${sourceName} has no connections left to route.`;

const unroutedConnections = (unrouted: number): string =>
  unrouted === 1
    ? '1 connection is still unrouted'
    : `${unrouted} connections are still unrouted`;

/** The message for a board that the router could not route in full. */
export const partialRoutingNotice = (
  entry: Pick<
    RoutedEntry,
    'sourceName' | 'routedName' | 'unrouted' | 'stoppedBy'
  >,
  timeLimitSeconds: number
): string => {
  const finish = `Finish ${entry.unrouted === 1 ? 'it' : 'them'} in KiCad.`;
  if (entry.stoppedBy === 'time') {
    return `Autorouting of ${entry.sourceName} stopped after ${timeLimitSeconds} seconds and delivered the best partial result (${unroutedConnections(entry.unrouted)}). ${finish}`;
  }
  return `${entry.routedName}.kicad_pcb is partially routed: ${unroutedConnections(entry.unrouted)}. ${finish}`;
};

/**
 * What to try after the autorouter worker stopped unexpectedly: going online,
 * because the browser downloads the router the first time it runs, or
 * reloading, because the router of an older version of the app may be gone.
 */
type CrashHint = 'offline' | 'reload';

const CRASH_HINTS: Record<CrashHint, string> = {
  offline:
    'You appear to be offline, and the autorouter needs a connection the first time it runs.',
  reload:
    'If a new version of the app was released, reload the page and try again.',
};

/** The message for a board that the router failed to route. */
export const failedRoutingNotice = (
  sourceName: string,
  message: string,
  crashHint?: CrashHint
): string => {
  const hint = crashHint ? ` ${CRASH_HINTS[crashHint]}` : '';
  return `Autorouting of ${sourceName} failed: ${message.replace(/\.$/, '')}.${hint} Your other outputs are unaffected.`;
};
