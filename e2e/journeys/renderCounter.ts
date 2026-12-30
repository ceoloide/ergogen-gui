// Counts React commits and component renders in a page, for
// `pnpm verify --renders`. React hands each commit to the hook that its
// DevTools install, so the app needs no change. The hook and the fields of a
// fiber are internals of React: check them again when React changes, with
// tests/render-counter.test.ts and docs/records/render-count-baseline.md.

/** The commits since the count started, and the renders of each component. */
export interface RenderCounts {
  commits: number;
  /** The number of renders by the name of the component. */
  renders: Record<string, number>;
}

/** What the page keeps between the calls of the test. */
export interface RenderCounter {
  /** Starts to count from zero. */
  start(): void;
  /** Throws when the page loaded again after `start`, which lost the count. */
  read(): RenderCounts;
  /** How long ago the last commit was, in milliseconds. */
  idleMs(): number;
  /** The version of the React DOM renderer that the page runs. */
  reactVersion(): string;
}

/** The content of reports/renders/result.json. */
export interface RenderCountResult {
  reactVersion: string;
  /** Two animation frames after the last key. */
  typing: RenderCounts;
  /** After the generation, with the commits and renders of `typing`. */
  settled: RenderCounts;
}

declare global {
  var renderCounter: RenderCounter;
  var __REACT_DEVTOOLS_GLOBAL_HOOK__: object | undefined;
}

// The part of a React fiber that the count reads.
interface NamedType {
  displayName?: string;
  name?: string;
  render?: NamedType;
}
interface Fiber {
  tag: number;
  flags: number;
  type: NamedType | null;
  elementType: NamedType | null;
  child: Fiber | null;
  sibling: Fiber | null;
  return: Fiber | null;
  alternate: Fiber | null;
}

/**
 * Installs the hook and `renderCounter`. Pass it to `page.addInitScript`, which
 * sends only its source to the page, so it uses nothing from this module.
 */
export function installRenderCounter() {
  const PERFORMED_WORK = 1;
  const MEMO = 14;
  // Function, class, forwardRef, and memo of a plain function. Any other memo
  // renders nothing itself: its child is the fiber of the component in it.
  const COMPONENTS = new Set([0, 1, 11, 15]);

  let version = '';
  let counts: RenderCounts | null = null;
  let lastCommit = performance.now();

  const nameOf = ({ elementType, type, return: parent }: Fiber) =>
    elementType?.displayName ||
    type?.displayName ||
    type?.name ||
    type?.render?.displayName ||
    type?.render?.name ||
    (parent?.tag === MEMO && parent.elementType?.displayName) ||
    'Anonymous';

  // React keeps two fibers of each component, and works on a copy of the
  // committed one. It resets the flags of each child that it copies. When it
  // skips the children, both fibers point to the same child, whose flags are
  // from an earlier commit, so the count stops there. A fiber without an
  // alternate is new in this commit, with everything below it.
  const countRenders = (
    first: Fiber | null,
    renders: RenderCounts['renders']
  ) => {
    for (let fiber = first; fiber; fiber = fiber.sibling) {
      if (COMPONENTS.has(fiber.tag) && fiber.flags & PERFORMED_WORK) {
        const name = nameOf(fiber);
        renders[name] = (renders[name] ?? 0) + 1;
      }
      if (fiber.child !== fiber.alternate?.child) {
        countRenders(fiber.child, renders);
      }
    }
  };

  // Fast Refresh of the dev server wraps this hook, and reads `renderers`.
  const renderers = new Map<number, object>();
  globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    renderers,
    supportsFiber: true,
    inject(renderer: { rendererPackageName: string; version: string }) {
      if (renderer.rendererPackageName === 'react-dom') {
        version = renderer.version;
      }
      return renderers.set(renderers.size + 1, renderer).size;
    },
    onCommitFiberRoot(_renderer: number, root: { current: Fiber }) {
      lastCommit = performance.now();
      if (!counts) return;
      counts.commits += 1;
      countRenders(root.current, counts.renders);
    },
    onCommitFiberUnmount() {},
  };

  globalThis.renderCounter = {
    start() {
      counts = { commits: 0, renders: {} };
    },
    read() {
      if (!counts) throw new Error('The page loaded again during the count.');
      return structuredClone(counts);
    },
    idleMs: () => performance.now() - lastCommit,
    reactVersion: () => version,
  };
}
