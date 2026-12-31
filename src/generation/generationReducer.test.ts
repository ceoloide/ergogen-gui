// @vitest-environment node
import type { ActiveGeneration } from '../utils/generationSession';
import {
  generationReducer,
  initialGenerationState,
  isConverting,
  isGenerating,
  type GenerationAction,
  type GenerationState,
} from './generationReducer';

const outputs = { points: { a: 1 } };
const stlOutputs = { cases: { case: { stl: 'solid' } } };

const reduce = (state: GenerationState, ...actions: GenerationAction[]) =>
  actions.reduce(generationReducer, state);

const start = (
  overrides: Partial<Extract<GenerationAction, { type: 'start' }>> = {}
): GenerationAction => ({
  type: 'start',
  requestKey: 'key',
  isManual: false,
  isPreview: false,
  activeConfigId: 'a',
  ...overrides,
});

const activeIn = (state: GenerationState): ActiveGeneration => {
  assert(state.active, 'No generation is active');
  return state.active;
};

const ready = reduce(initialGenerationState, { type: 'workerStarted' });
const running = reduce(ready, start());
const settled = reduce(running, {
  type: 'succeed',
  generation: activeIn(running),
  results: outputs,
});
const { version } = activeIn(running);
const converting = reduce(settled, { type: 'convert', version });
const restarted = reduce(converting, start({ requestKey: 'newer' }));

const noGeneration = {
  active: null,
  settledVersion: null,
  settledRequestKey: null,
};

describe('a generation', () => {
  it('starts with a new version and no earlier one beside it (G-1)', () => {
    expect(running).toEqual({
      ...ready,
      version: 1,
      active: {
        version: 1,
        requestKey: 'key',
        targetConfigId: 'a',
        isManual: false,
      },
      progress: 'generating',
    });
    expect(restarted).toMatchObject({
      version: 2,
      active: { version: 2, requestKey: 'newer' },
      settledVersion: null,
      settledRequestKey: null,
      results: outputs,
    });
  });

  it.each([
    ['a saved configuration', false, 'a', 'a'],
    ['no saved configuration for a shared preview', true, 'a', null],
    ['no configuration when none is open', false, null, null],
  ])('sets the image of %s (G-6)', (_, isPreview, activeConfigId, target) => {
    const state = reduce(ready, start({ isPreview, activeConfigId }));

    expect(activeIn(state).targetConfigId).toBe(target);
  });

  it('settles with its results', () => {
    expect(settled).toEqual({
      ...ready,
      version: 1,
      settledVersion: 1,
      settledRequestKey: 'key',
      results: outputs,
      resultsVersion: 1,
    });
  });

  it('keeps the last results when it has none or fails', () => {
    const generation = activeIn(restarted);

    const empty = reduce(restarted, { type: 'succeed', generation });
    const failed = reduce(restarted, { type: 'fail', generation });

    expect(empty).toMatchObject({
      settledVersion: 2,
      progress: 'none',
      results: outputs,
      resultsVersion: 1,
    });
    expect(failed).toEqual({
      ...restarted,
      ...noGeneration,
      progress: 'none',
    });
  });

  it.each([
    ['a newer one started', restarted],
    ['it settled', settled],
    ['it was cancelled', reduce(running, { type: 'cancel' })],
    ['the worker failed', reduce(running, { type: 'workerFailed' })],
  ])('ignores its answer after %s (G-1)', (_, state) => {
    const generation = activeIn(running);

    expect(
      reduce(state, { type: 'succeed', generation, results: outputs })
    ).toBe(state);
    expect(reduce(state, { type: 'fail', generation })).toBe(state);
  });
});

describe('an STL conversion', () => {
  it('counts as generating until it ends (G-3)', () => {
    expect([isGenerating(converting), isConverting(converting)]).toEqual([
      true,
      true,
    ]);

    const converted = reduce(converting, {
      type: 'converted',
      version,
      results: stlOutputs,
    });
    const failed = reduce(converting, { type: 'converted', version });

    expect(converted).toEqual({
      ...settled,
      results: stlOutputs,
      resultsVersion: 2,
    });
    expect(failed).toEqual(settled);
  });

  it.each([
    ['before the outputs', running],
    ['for a generation that a newer one replaced', restarted],
    ['for outputs that were cleared', reduce(converting, { type: 'clear' })],
  ])('is ignored %s (G-2)', (_, state) => {
    expect(reduce(state, { type: 'convert', version })).toBe(state);
    expect(
      reduce(state, { type: 'converted', version, results: stlOutputs })
    ).toBe(state);
  });

  it('ends when its worker fails, and keeps the generation (G-4)', () => {
    expect(reduce(converting, { type: 'converterFailed' })).toEqual(settled);
    expect(reduce(settled, { type: 'converterFailed' })).toBe(settled);
  });
});

describe('the Ergogen worker', () => {
  it.each([
    ['running', running],
    ['converting', converting],
  ])('ends a generation that is %s when it fails (G-4)', (_, state) => {
    expect(reduce(state, { type: 'workerFailed' })).toEqual({
      ...state,
      ...noGeneration,
      isWorkerReady: false,
      progress: 'none',
    });
  });

  it('is ready once, however often it starts', () => {
    expect(ready.isWorkerReady).toBe(true);
    expect(reduce(ready, { type: 'workerStarted' })).toBe(ready);
  });
});

it('drops the generation on a cancel, and also its results on a clear', () => {
  const cancelled = {
    ...converting,
    ...noGeneration,
    version: 2,
    progress: 'none',
  };

  expect(reduce(converting, { type: 'cancel' })).toEqual(cancelled);
  expect(reduce(converting, { type: 'clear' })).toEqual({
    ...cancelled,
    results: null,
  });
  expect(reduce(converting, { type: 'reset' })).toBe(initialGenerationState);
});

it('shows progress for a page, which cannot hide a conversion (G-3)', () => {
  const loading = reduce(ready, { type: 'setGenerating', isGenerating: true });

  expect([isGenerating(loading), isConverting(loading)]).toEqual([true, false]);
  expect(
    reduce(loading, { type: 'setGenerating', isGenerating: false })
  ).toEqual(ready);
  for (const isShown of [true, false]) {
    expect(
      reduce(converting, { type: 'setGenerating', isGenerating: isShown })
    ).toBe(converting);
  }
});

it('sets the version of the results', () => {
  expect(
    reduce(settled, { type: 'setResultsVersion', resultsVersion: 7 })
  ).toEqual({ ...settled, resultsVersion: 7 });
});
