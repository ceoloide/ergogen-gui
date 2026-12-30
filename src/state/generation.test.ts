// @vitest-environment node
import type { Results } from '../types/results';
import {
  generationReducer,
  initialGenerationState,
  type GenerationAction,
} from './generationReducer';

const boardA = { demo: { svg: 'a' } } as Results;
const boardB = { demo: { svg: 'b' } } as Results;

const request: GenerationAction = {
  type: 'requested',
  deprecationWarning: null,
  skippedWarning: null,
};
const success = (results: Results, convertsStl = false): GenerationAction => ({
  type: 'succeeded',
  results,
  warnings: [],
  convertsStl,
});
const run = (...actions: GenerationAction[]) =>
  actions.reduce(generationReducer, initialGenerationState);

describe('generation', () => {
  it('shows progress for a request and replaces the messages, except an address error', () => {
    const failed = run(request, { type: 'failed', error: 'Broken' });
    const badAddress = run({ type: 'addressFailed', error: 'No repository' });

    expect(
      generationReducer(failed, { ...request, deprecationWarning: 'KiCad 5' })
    ).toMatchObject({
      isGenerating: true,
      isJscadConverting: false,
      error: null,
      deprecationWarning: 'KiCad 5',
    });
    expect(generationReducer(badAddress, request).error).toBe('No repository');
  });

  it('shows the results and keeps the progress while the STL conversion runs', () => {
    expect(run(request, success(boardA, true))).toMatchObject({
      isGenerating: true,
      isJscadConverting: true,
      results: boardA,
      resultsVersion: 1,
    });
  });

  it('shows the results and ends the progress without an STL conversion', () => {
    expect(run(request, success(boardA))).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardA,
      resultsVersion: 1,
    });
  });

  it('ends the progress on an error and keeps the earlier results', () => {
    expect(
      run(request, success(boardA), request, { type: 'failed', error: 'Bad' })
    ).toMatchObject({ isGenerating: false, error: 'Bad', results: boardA });
  });

  it('replaces the results with the ones of the STL conversion', () => {
    expect(
      run(request, success(boardA, true), {
        type: 'stlSucceeded',
        results: boardB,
      })
    ).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardB,
      resultsVersion: 2,
    });
  });

  it('ends the progress and keeps the results when the STL conversion fails', () => {
    expect(
      run(request, success(boardA, true), { type: 'ended' })
    ).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardA,
    });
  });
});
