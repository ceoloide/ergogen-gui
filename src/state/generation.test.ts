// @vitest-environment node
import { createActor } from 'xstate';
import type { Results } from '../types/results';
import {
  backgroundPreviewConfigId,
  buildRequestKey,
  generationMachine,
  isConverting,
  isGenerating,
  isRepeated,
  type GenerationEvent,
  type GenerationSnapshot,
} from './generationMachine';

const boardA = { demo: { svg: 'a' } } as Results;
const boardB = { demo: { svg: 'b' } } as Results;

const request = (id: string, version = 1) => ({
  type: 'requested' as const,
  request: { id, version, key: id, targetConfigId: null, isManual: false },
  deprecationWarning: null,
  skippedWarning: null,
});
const success = (
  requestId: string,
  results = boardA,
  convertsStl = false
): GenerationEvent => ({
  type: 'succeeded',
  requestId,
  results,
  warnings: [],
  convertsStl,
});
const stl = (version: number, results: Results): GenerationEvent => ({
  type: 'stlSucceeded',
  version,
  results,
});
const run = (...events: GenerationEvent[]) => {
  const actor = createActor(generationMachine).start();
  for (const event of events) actor.send(event);
  return actor.getSnapshot();
};
const view = (snapshot: GenerationSnapshot) => ({
  ...snapshot.context,
  isGenerating: isGenerating(snapshot),
  isJscadConverting: isConverting(snapshot),
});

describe('generation', () => {
  it('shows progress for a request and replaces the messages, except an address error', () => {
    expect(
      view(
        run(
          request('a'),
          { type: 'failed', error: 'Broken' },
          { ...request('b'), deprecationWarning: 'KiCad 5' }
        )
      )
    ).toMatchObject({
      isGenerating: true,
      isJscadConverting: false,
      error: null,
      deprecationWarning: 'KiCad 5',
    });
    expect(
      view(run({ type: 'addressFailed', error: 'No repository' }, request('a')))
        .error
    ).toBe('No repository');
  });

  it('skips an automatic request that repeats the current one or a full one', () => {
    const points = buildRequestKey('a: 1', [], true, false);
    const full = buildRequestKey('a: 1', [], false, false);

    for (const state of [
      run(request(full)),
      run(request(full), success(full)),
    ]) {
      expect(isRepeated(state, full)).toBe(true);
      expect(isRepeated(state, points, full)).toBe(true);
      expect(isRepeated(state, points, undefined)).toBe(false);
    }
  });

  it('shows the results and keeps the progress while the STL conversion runs', () => {
    expect(view(run(request('a'), success('a', boardA, true)))).toMatchObject({
      isGenerating: true,
      isJscadConverting: true,
      results: boardA,
      resultsVersion: 1,
    });
  });

  it('shows the results and ends the progress without an STL conversion', () => {
    expect(view(run(request('a'), success('a')))).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardA,
      resultsVersion: 1,
    });
  });

  it('ends the progress on an error and keeps the earlier results', () => {
    const state = run(request('a'), success('a'), request('b', 2), {
      type: 'failed',
      requestId: 'b',
      error: 'Bad',
    });

    expect(view(state)).toMatchObject({
      isGenerating: false,
      error: 'Bad',
      results: boardA,
    });
    expect(isRepeated(state, 'b')).toBe(false);
  });

  it('replaces the results with the ones of the STL conversion', () => {
    expect(
      view(run(request('a'), success('a', boardA, true), stl(1, boardB)))
    ).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardB,
      resultsVersion: 2,
    });
  });

  it('ends the progress and keeps the results when the STL conversion fails', () => {
    expect(
      view(
        run(request('a'), success('a', boardA, true), {
          type: 'stlFailed',
          version: 1,
        })
      )
    ).toMatchObject({
      isGenerating: false,
      isJscadConverting: false,
      results: boardA,
    });
  });

  it('drops a reply to a request older than the current one', () => {
    expect(
      view(run(request('a'), request('b', 2), success('a')))
    ).toMatchObject({ isGenerating: true, results: null });
  });

  it('drops an STL conversion that a newer request superseded', () => {
    expect(
      view(
        run(
          request('a'),
          success('a', boardA, true),
          request('b', 2),
          stl(1, boardB)
        )
      )
    ).toMatchObject({
      isGenerating: true,
      isJscadConverting: false,
      results: boardA,
    });
  });

  it('drops an STL conversion of an older version of the results', () => {
    expect(
      view(
        run(
          request('a'),
          success('a', boardA, true),
          request('b', 2),
          success('b', boardB, true),
          stl(1, boardA)
        )
      )
    ).toMatchObject({ isJscadConverting: true, results: boardB });
  });

  it('ends the run when a worker crashes, and drops a late reply to it', () => {
    expect(
      view(
        run(request('a'), { type: 'failed', error: 'Crashed' }, success('a'))
      )
    ).toMatchObject({ isGenerating: false, error: 'Crashed', results: null });
  });

  it('drops the results and the request in flight when the results are cleared', () => {
    expect(
      view(
        run(
          request('a'),
          success('a'),
          request('b', 2),
          { type: 'cleared' },
          success('b', boardB)
        )
      )
    ).toMatchObject({ isGenerating: false, results: null });
  });

  it('hides the progress when the STL worker crashes during a request', () => {
    const crashed = run(request('a'), { type: 'stlFailed' });

    expect(view(crashed).isGenerating).toBe(false);
    expect(isRepeated(crashed, 'a')).toBe(true);
  });

  it('names the configuration of a background preview request', () => {
    expect(backgroundPreviewConfigId('background-preview-a')).toBe('a');
    expect(backgroundPreviewConfigId('ergogen-generate-1-1')).toBeNull();
    expect(backgroundPreviewConfigId(undefined)).toBeNull();
  });

  it('ends the progress without a message on a reply of an unknown type', () => {
    expect(
      view(run(request('a'), { type: 'failed', requestId: 'a', error: null }))
    ).toMatchObject({ isGenerating: false, error: null });
  });
});
