import type { RuleOptions } from '@ceoloide/ergogen-autorouter';

/**
 * The autorouting settings: the rules of the board in millimetres, an optional
 * JSON overlay of the autorouter's `RuleOptions`, and the router's controls.
 *
 * The defaults are JLCPCB's two-layer capabilities as the Corney Island board
 * uses them. Ergogen's KiCad template has a single net class, so the rules
 * apply to every net.
 */
export interface AutoroutingSettings {
  /** Track width of every net. */
  trackWidthMm: number;
  /** Clearance between copper of different nets. */
  clearanceMm: number;
  /** Diameter of the vias the router adds. */
  viaDiameterMm: number;
  /** Drill of the vias the router adds, less than their diameter. */
  viaDrillMm: number;
  /** Clearance to the board outline and cutouts. */
  edgeClearanceMm: number;
  /** Clearance to unplated holes. */
  holeClearanceMm: number;
  /** Narrowest track that may leave a pad, at most the track width. */
  minNeckWidthMm: number;
  /** Floor under every track width. */
  minTrackWidthMm: number;
  /** Floor under every clearance. */
  minClearanceMm: number;
  /** Floor under every via diameter. */
  minViaDiameterMm: number;
  /** Floor under every via drill, less than the smallest via diameter. */
  minViaDrillMm: number;
  /** A JSON object of `RuleOptions` laid over the rules above, or ''. */
  extraRulesJson: string;
  /** How often the router goes over the nets at most. */
  maxPasses: number;
  /** After how many seconds the router returns its best result. */
  timeLimitSeconds: number;
  /** Decides the order in which the router takes nets that are alike. */
  seed: number;
}

export const DEFAULT_AUTOROUTING_SETTINGS: Readonly<AutoroutingSettings> = {
  trackWidthMm: 0.15,
  clearanceMm: 0.2,
  viaDiameterMm: 0.56,
  viaDrillMm: 0.3,
  edgeClearanceMm: 0.2,
  holeClearanceMm: 0.2,
  minNeckWidthMm: 0.15,
  minTrackWidthMm: 0.1,
  minClearanceMm: 0.1,
  minViaDiameterMm: 0.25,
  minViaDrillMm: 0.15,
  extraRulesJson: '',
  maxPasses: 200,
  timeLimitSeconds: 300,
  seed: 1,
};

type LengthKey =
  | 'trackWidthMm'
  | 'clearanceMm'
  | 'viaDiameterMm'
  | 'viaDrillMm'
  | 'edgeClearanceMm'
  | 'holeClearanceMm'
  | 'minNeckWidthMm'
  | 'minTrackWidthMm'
  | 'minClearanceMm'
  | 'minViaDiameterMm'
  | 'minViaDrillMm';

const LENGTH_KEYS: readonly LengthKey[] = [
  'trackWidthMm',
  'clearanceMm',
  'viaDiameterMm',
  'viaDrillMm',
  'edgeClearanceMm',
  'holeClearanceMm',
  'minNeckWidthMm',
  'minTrackWidthMm',
  'minClearanceMm',
  'minViaDiameterMm',
  'minViaDrillMm',
];

/** The router's controls: whole numbers between these bounds. */
const CONTROL_BOUNDS = {
  maxPasses: { min: 1, max: 2000 },
  timeLimitSeconds: { min: 10, max: 1800 },
  seed: { min: 0, max: Number.MAX_SAFE_INTEGER },
} as const;

/** Millimetres to whole micrometres, the unit of `RuleOptions`. */
const toMicrometres = (mm: number): number => Math.round(mm * 1000);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * A length of at least one micrometre that stays finite in micrometres, or
 * the default.
 */
const lengthOrDefault = (value: unknown, key: LengthKey): number =>
  typeof value === 'number' &&
  Number.isFinite(toMicrometres(value)) &&
  toMicrometres(value) >= 1
    ? value
    : DEFAULT_AUTOROUTING_SETTINGS[key];

/** A finite number rounded and kept within the bounds of the control. */
const controlOrDefault = (
  value: unknown,
  key: keyof typeof CONTROL_BOUNDS
): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_AUTOROUTING_SETTINGS[key];
  }
  const { min, max } = CONTROL_BOUNDS[key];
  return Math.min(max, Math.max(min, Math.round(value)));
};

/**
 * Settings that the router accepts, from any value, such as settings read
 * back from storage. A length that is missing, not a number, below one
 * micrometre or too large to count in micrometres takes its default. A via
 * whose drill is not below its diameter takes both default values, and so
 * does the smallest via. A neck wider than the track narrows to the track
 * width. The router's controls are rounded to whole numbers and kept within
 * their bounds.
 */
export const sanitizeAutoroutingSettings = (
  raw: unknown
): AutoroutingSettings => {
  const source = isRecord(raw) ? raw : {};
  const lengths = Object.fromEntries(
    LENGTH_KEYS.map((key) => [key, lengthOrDefault(source[key], key)])
  ) as Record<LengthKey, number>;

  if (
    toMicrometres(lengths.viaDrillMm) >= toMicrometres(lengths.viaDiameterMm)
  ) {
    lengths.viaDiameterMm = DEFAULT_AUTOROUTING_SETTINGS.viaDiameterMm;
    lengths.viaDrillMm = DEFAULT_AUTOROUTING_SETTINGS.viaDrillMm;
  }
  if (
    toMicrometres(lengths.minViaDrillMm) >=
    toMicrometres(lengths.minViaDiameterMm)
  ) {
    lengths.minViaDiameterMm = DEFAULT_AUTOROUTING_SETTINGS.minViaDiameterMm;
    lengths.minViaDrillMm = DEFAULT_AUTOROUTING_SETTINGS.minViaDrillMm;
  }
  lengths.minNeckWidthMm = Math.min(
    lengths.minNeckWidthMm,
    lengths.trackWidthMm
  );

  return {
    ...lengths,
    extraRulesJson:
      typeof source.extraRulesJson === 'string' ? source.extraRulesJson : '',
    maxPasses: controlOrDefault(source.maxPasses, 'maxPasses'),
    timeLimitSeconds: controlOrDefault(
      source.timeLimitSeconds,
      'timeLimitSeconds'
    ),
    seed: controlOrDefault(source.seed, 'seed'),
  };
};

/**
 * Reads the JSON overlay of `RuleOptions`. Empty or blank text has no rules.
 * Text that is not JSON, or JSON that is not an object, gives an error to
 * show the user. The router checks the values of the rules themselves.
 */
export const parseExtraRulesJson = (
  raw: string
): { rules?: RuleOptions; error?: string } => {
  if (raw.trim() === '') return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return { error: `The advanced rules are not valid JSON: ${reason}` };
  }
  if (!isRecord(parsed)) {
    return { error: 'The advanced rules must be a JSON object.' };
  }
  return { rules: parsed as RuleOptions };
};

/** Thrown for advanced rules that `parseExtraRulesJson` cannot read. */
class ExtraRulesError extends Error {
  override readonly name = 'ExtraRulesError';
}

/**
 * The rules of the settings, in micrometres, as layers for the autorouter's
 * `mergeRuleOptions`: the rules of the settings first, then the advanced
 * rules if there are any. Throws an error named `ExtraRulesError` if the
 * advanced rules cannot be read.
 */
export const buildRuleOptionsFromSettings = (
  settings: AutoroutingSettings
): RuleOptions[] => {
  const rules: RuleOptions = {
    edgeClearance: toMicrometres(settings.edgeClearanceMm),
    holeClearance: toMicrometres(settings.holeClearanceMm),
    minNeckWidth: toMicrometres(settings.minNeckWidthMm),
    allNetClasses: {
      width: toMicrometres(settings.trackWidthMm),
      clearance: toMicrometres(settings.clearanceMm),
      via: {
        diameter: toMicrometres(settings.viaDiameterMm),
        drill: toMicrometres(settings.viaDrillMm),
      },
    },
    minimums: {
      width: toMicrometres(settings.minTrackWidthMm),
      clearance: toMicrometres(settings.minClearanceMm),
      viaDiameter: toMicrometres(settings.minViaDiameterMm),
      viaDrill: toMicrometres(settings.minViaDrillMm),
    },
  };
  const extra = parseExtraRulesJson(settings.extraRulesJson);
  if (extra.error !== undefined) throw new ExtraRulesError(extra.error);
  return extra.rules ? [rules, extra.rules] : [rules];
};

/**
 * The settings as one string, with the keys in a fixed order, so that two
 * equal settings give equal strings. A routed board keeps the string of the
 * settings it was routed with, to tell when they changed.
 */
export const serializeAutoroutingSettings = (
  settings: AutoroutingSettings
): string =>
  JSON.stringify(
    Object.fromEntries(
      (
        Object.keys(
          DEFAULT_AUTOROUTING_SETTINGS
        ) as (keyof AutoroutingSettings)[]
      ).map((key) => [key, settings[key]])
    )
  );
