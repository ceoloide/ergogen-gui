// @vitest-environment node
import {
  buildRequestKey,
  isActiveJscadVersion,
  shouldSkipRequest,
  type GenerationSession,
} from './generationSession';

const key = buildRequestKey('points: {}', undefined, false, false);

const idle: GenerationSession = {
  active: null,
  settledVersion: null,
  settledRequestKey: null,
};
const running: GenerationSession = {
  ...idle,
  active: {
    version: 1,
    requestKey: key,
    targetConfigId: 'cfg-1',
    isManual: false,
  },
};
const settled: GenerationSession = {
  ...idle,
  settledVersion: 1,
  settledRequestKey: key,
};

describe('generationSession', () => {
  it.each([
    ['active', running],
    ['settled', settled],
  ])('skips only an automatic repeat of a request that is %s', (_, session) => {
    const otherKey = buildRequestKey('points: {}', undefined, false, true);

    expect(shouldSkipRequest(session, key, true)).toBe(true);
    expect(shouldSkipRequest(session, key, false)).toBe(false);
    expect(shouldSkipRequest(session, otherKey, true)).toBe(false);
    expect(shouldSkipRequest(idle, key, true)).toBe(false);
  });

  it('skips an automatic points-only request when a full request for the same config is active or settled', () => {
    const pointsOnlyKey = buildRequestKey('points: {}', undefined, true, false);
    const other = 'points: { a: {} }';
    const otherPointsKey = buildRequestKey(other, undefined, true, false);
    const otherFullKey = buildRequestKey(other, undefined, false, false);

    for (const session of [running, settled]) {
      expect(shouldSkipRequest(session, pointsOnlyKey, true, key)).toBe(true);
      // Manual points-only (skipIfCurrent=false) is never skipped
      expect(shouldSkipRequest(session, pointsOnlyKey, false, key)).toBe(false);
      expect(
        shouldSkipRequest(session, otherPointsKey, true, otherFullKey)
      ).toBe(false);
    }
  });

  it('accepts the STL files of the settled generation only', () => {
    expect(isActiveJscadVersion(settled, 1)).toBe(true);
    expect(isActiveJscadVersion(settled, 2)).toBe(false);
    expect(isActiveJscadVersion(running, 1)).toBe(false);
    expect(isActiveJscadVersion(idle, 0)).toBe(false);
  });
});
