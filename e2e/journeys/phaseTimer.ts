import type {
  JourneyTimings,
  StepTimings,
} from '../../scripts/verify/proof.mts';

type Phase = 'actionMs' | 'generationWaitMs' | 'screenshotMs' | 'ariaMs';

/** Measures the phases of the steps of a journey, which run one at a time. */
export class PhaseTimer {
  private running: {
    timings: StepTimings;
    phase: Phase;
    started: number;
  } | null = null;

  /** Runs the phase and keeps how long it took, also when it fails. */
  async time<T>(
    timings: StepTimings,
    phase: Phase,
    body: () => Promise<T>
  ): Promise<T> {
    const run = { timings, phase, started: Date.now() };
    this.running = run;
    try {
      return await body();
    } finally {
      // A phase that stop() ended can still settle while a later phase runs.
      if (this.running === run) this.stop();
    }
  }

  /**
   * Keeps how long the running phase took so far. A test that timed out stopped
   * inside a phase, which does not end by itself.
   */
  stop() {
    if (!this.running) return;
    const { timings, phase, started } = this.running;
    timings[phase] = Date.now() - started;
    this.running = null;
  }
}

/** The time of each phase over all steps of a journey. */
export function totalTimings(steps: StepTimings[]): JourneyTimings {
  const total = (phase: Phase) =>
    steps.reduce((sum, timings) => sum + (timings[phase] ?? 0), 0);
  return {
    actionMs: total('actionMs'),
    generationWaitMs: total('generationWaitMs'),
    screenshotMs: total('screenshotMs'),
    screenshotAttempts: steps.flatMap(
      ({ screenshotAttemptsMs = [] }) => screenshotAttemptsMs
    ).length,
    ariaMs: total('ariaMs'),
  };
}
