/** What decides when the app generates without a click on Generate. */
export interface GenerationInputs {
  configInput: string | undefined;
  injectionInput: string[][] | undefined;
  autoGen: boolean;
  autoGen3D: boolean;
  debug: boolean;
  showSettings: boolean;
  /** Whether a configuration from a repository is still loading. */
  isConfigLoading: boolean;
  /**
   * Whether to generate as soon as nothing loads. It is false when the address
   * has a share link that the app cannot read, or names a repository, whose
   * configuration generates when it arrives.
   */
  generatesOnLoad: boolean;
  isWorkerReady: boolean;
}

type GenerationTrigger =
  /** Generate the configuration that the app opened with. */
  | 'generateOnLoad'
  /** Start a new worker, and generate with the current injections (G-5). */
  | 'restart'
  /** Generate after a pause in the edits. */
  | 'schedule'
  /** Drop the scheduled generation. */
  | 'cancel'
  /** Draw the images that an older release did not draw. */
  | 'drawMissingImages';

/** A change of one of these replaces the scheduled generation. */
const SCHEDULING_INPUTS = [
  'configInput',
  'injectionInput',
  'autoGen',
  'autoGen3D',
  'debug',
  'showSettings',
] as const satisfies readonly (keyof GenerationInputs)[];

/**
 * What to do, in this order, when the inputs change from `before` to `now`.
 * `before` is null when the app starts. The missing images come last, because
 * they leave out the configuration that `generateOnLoad` generates.
 */
export const generationTriggers = (
  before: GenerationInputs | null,
  now: GenerationInputs
): GenerationTrigger[] => {
  const triggers: GenerationTrigger[] = [];

  const hasLoaded = !now.isConfigLoading && (before?.isConfigLoading ?? true);
  if (hasLoaded && now.generatesOnLoad && now.configInput) {
    triggers.push('generateOnLoad');
  }
  if (before?.showSettings && !now.showSettings) triggers.push('restart');
  if (SCHEDULING_INPUTS.some((name) => before?.[name] !== now[name])) {
    triggers.push(now.autoGen && !now.showSettings ? 'schedule' : 'cancel');
  }
  if (now.isWorkerReady && !before?.isWorkerReady) {
    triggers.push('drawMissingImages');
  }
  return triggers;
};
