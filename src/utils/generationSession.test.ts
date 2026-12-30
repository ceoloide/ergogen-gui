// @vitest-environment node
import {
  beginGeneration,
  buildRequestKey,
  createGenerationSession,
  failActiveGeneration,
  invalidateSession,
  isActiveJscadVersion,
  settleGeneration,
  shouldSkipRequest,
} from './generationSession';

const key = buildRequestKey('points: {}', undefined, false, false);

const begin = (
  session: ReturnType<typeof createGenerationSession>,
  requestKey = key
) =>
  beginGeneration(session, {
    requestKey,
    targetConfigId: 'cfg-1',
    isManual: false,
  });

describe('generationSession', () => {
  it('keeps the request key and accepts the STL files of a generation that succeeds', () => {
    // Arrange
    const session = createGenerationSession();
    const active = begin(session);
    expect(shouldSkipRequest(session, key, true)).toBe(true);
    expect(shouldSkipRequest(session, key, false)).toBe(false);
    expect(isActiveJscadVersion(session, active.version)).toBe(false);

    // Act
    const settled = settleGeneration(session, active, true);

    // Assert
    expect(settled).toBe(true);
    expect(active).toEqual({
      version: 1,
      requestKey: key,
      targetConfigId: 'cfg-1',
      isManual: false,
    });
    expect(shouldSkipRequest(session, key, true)).toBe(true);
    expect(isActiveJscadVersion(session, 1)).toBe(true);
    expect(isActiveJscadVersion(session, 2)).toBe(false);
  });

  it('skips an automatic points-only request when a full request for the same config is active or settled', () => {
    const session = createGenerationSession();
    const pointsOnlyKey = buildRequestKey('points: {}', undefined, true, false);
    const active = begin(session);

    // While full request is active
    expect(shouldSkipRequest(session, pointsOnlyKey, true, key)).toBe(true);
    // Manual points-only (skipIfCurrent=false) is never skipped
    expect(shouldSkipRequest(session, pointsOnlyKey, false, key)).toBe(false);

    // After full request settles
    settleGeneration(session, active, true);
    expect(shouldSkipRequest(session, pointsOnlyKey, true, key)).toBe(true);

    // A different config is not skipped
    const otherPointsKey = buildRequestKey(
      'points: { a: {} }',
      undefined,
      true,
      false
    );
    const otherFullKey = buildRequestKey(
      'points: { a: {} }',
      undefined,
      false,
      false
    );
    expect(shouldSkipRequest(session, otherPointsKey, true, otherFullKey)).toBe(
      false
    );
  });

  it('settles only the active generation, and only once', () => {
    // Arrange
    const session = createGenerationSession();
    const first = begin(session);
    const second = begin(session, 'another request');

    // Act and assert
    expect(settleGeneration(session, first, true)).toBe(false);
    expect(settleGeneration(session, first, false)).toBe(false);
    expect(session.active).toBe(second);
    expect(settleGeneration(session, second, true)).toBe(true);
    expect(settleGeneration(session, second, false)).toBe(false);
    expect(isActiveJscadVersion(session, second.version)).toBe(true);
  });

  it('runs a failed request again and accepts no STL files for it', () => {
    // Arrange
    const session = createGenerationSession();
    const active = begin(session);

    // Act
    const settled = settleGeneration(session, active, false);

    // Assert
    expect(settled).toBe(true);
    expect(shouldSkipRequest(session, key, true)).toBe(false);
    expect(isActiveJscadVersion(session, active.version)).toBe(false);
  });

  it.each([
    ['fails', failActiveGeneration],
    ['is invalidated', invalidateSession],
    ['is superseded', (session) => begin(session, 'another request')],
  ] satisfies [
    string,
    (session: ReturnType<typeof createGenerationSession>) => unknown,
  ][])(
    'cancels the pending request once and forgets the generation when it %s',
    (_, end) => {
      // Arrange
      const session = createGenerationSession();
      const active = begin(session);
      const cancel = vi.fn();
      session.cancelRequest = cancel;

      // Act
      end(session);
      invalidateSession(session);

      // Assert
      expect(cancel).toHaveBeenCalledOnce();
      expect(settleGeneration(session, active, true)).toBe(false);
      expect(shouldSkipRequest(session, key, true)).toBe(false);
    }
  );

  it('invalidates the settled results and an STL conversion in flight on session reset', () => {
    // Arrange
    const session = createGenerationSession();
    const active = begin(session);
    settleGeneration(session, active, true);

    // Act
    invalidateSession(session);

    // Assert
    expect(isActiveJscadVersion(session, active.version)).toBe(false);
    expect(shouldSkipRequest(session, key, true)).toBe(false);
  });
});
