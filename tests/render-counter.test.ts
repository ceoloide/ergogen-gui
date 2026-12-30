import { act, type FunctionComponent } from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { installRenderCounter } from '../e2e/journeys/renderCounter';

// The renderer of React takes the hook when it loads, so it loads after it.
installRenderCounter();
const {
  Component,
  createElement: h,
  forwardRef,
  memo,
  StrictMode,
  useState,
} = await import('react');
const { version } = await import('react-dom');
const { createRoot } = await import('react-dom/client');

let update: () => void;
const Leaf: FunctionComponent<{ value?: number }> = () => null;
const Skipped = memo(function Skipped() {
  return h(Leaf);
});
const Compared = memo<{ value: number }>(
  function Compared() {
    return null;
  },
  (before, after) => before.value === after.value
);
const Forwarded = forwardRef<unknown, { value: number }>(function Forwarded() {
  return null;
});
Forwarded.displayName = 'styled.div';
class Classy extends Component<{ value: number }> {
  override render() {
    return null;
  }
}
const Stateful = () => {
  const [value, setValue] = useState(0);
  update = () => setValue((current) => current + 1);
  return h(
    'div',
    null,
    h(Leaf, { value }),
    h(Leaf, { value }),
    h(Skipped),
    h(Compared, { value }),
    h(Forwarded, { value }),
    h(Classy, { value }),
    value === 2 && h('p', null, h(Leaf))
  );
};
const Parent = () => h('main', null, h(Stateful));

let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  root = createRoot(document.createElement('div'));
  act(() => root.render(h(StrictMode, null, h(Parent))));
  renderCounter.start();
});

afterEach(() => {
  act(() => root.unmount());
  vi.unstubAllGlobals();
});

it('counts each rendered component once for each commit, also in StrictMode', () => {
  // Act
  act(() => update());

  // Assert
  expect(renderCounter.read()).toEqual({
    commits: 1,
    renders: { Stateful: 1, Leaf: 2, Compared: 1, 'styled.div': 1, Classy: 1 },
  });
});

it('counts no component that React skipped in a later commit', () => {
  // Arrange
  act(() => update());
  renderCounter.start();

  // Act: this update also mounts a third Leaf, in the paragraph.
  act(() => update());

  // Assert: the Leaf in Skipped keeps the flags of its mount, and must not count.
  expect(renderCounter.read()).toEqual({
    commits: 1,
    renders: { Stateful: 1, Leaf: 3, Compared: 1, 'styled.div': 1, Classy: 1 },
  });
});

it('counts from zero after a start, and keeps an earlier reading', () => {
  // Arrange
  act(() => update());
  const earlier = renderCounter.read();

  // Act
  renderCounter.start();

  // Assert
  expect(renderCounter.read()).toEqual({ commits: 0, renders: {} });
  expect(earlier.commits).toBe(1);
});

it('names the version of React DOM', () => {
  expect(renderCounter.reactVersion()).toBe(version);
});

it('does not read a count that never started, as after a reload', () => {
  // Act
  installRenderCounter();

  // Assert
  expect(() => renderCounter.read()).toThrow('The page loaded again');
});
