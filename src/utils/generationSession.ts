export interface ActiveGeneration {
  version: number;
  targetConfigId: string | null;
  requestKey: string;
  isManual: boolean;
}

/** Which generation the answers and the results belong to. */
export interface GenerationSession {
  /** The generation that waits for the answer of the Ergogen worker. */
  active: ActiveGeneration | null;
  /** The generation behind the current results, if none is active since. */
  settledVersion: number | null;
  settledRequestKey: string | null;
}

export const buildRequestKey = (
  config: string,
  injections: string[][] | undefined,
  pointsonly: boolean,
  debug: boolean
): string => JSON.stringify([config, injections, pointsonly, debug]);

export const shouldSkipRequest = (
  state: GenerationSession,
  requestKey: string,
  skipIfCurrent?: boolean,
  supersededByFullKey?: string
): boolean => {
  if (!skipIfCurrent) {
    return false;
  }
  const currentKey = state.active?.requestKey ?? state.settledRequestKey;
  return (
    currentKey === requestKey ||
    (supersededByFullKey !== undefined && currentKey === supersededByFullKey)
  );
};

export const isActiveJscadVersion = (
  state: GenerationSession,
  configVersion: number
): boolean =>
  state.active === null &&
  state.settledVersion !== null &&
  configVersion === state.settledVersion;
