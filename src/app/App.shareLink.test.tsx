import { assert } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { GUI_VERSION } from '../shared/platform/guiVersion';
import { encodeConfig } from '../features/sharing/share';

// src/setupTests.tsx mocks the router, and the whole app needs real routes.
vi.unmock('react-router-dom');

const sharedConfig = 'points: {zones: {shared_zone: {}}}';
const footprint = (code: string) => ['footprint', 'shared/switch', code];

const [major, minor, patch] = GUI_VERSION.split('.').map(Number);
assert(minor !== undefined, 'The GUI version has no minor number');
const newerGuiVersion = `${major}.${minor + 1}.${patch}`;

// App reads the hash once per module instance, so each test imports a new one.
const openLink = async (hash: string) => {
  vi.resetModules();
  const { default: App } = await import('./App');
  window.history.replaceState({}, '', `/#${hash}`);
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
};

const welcomePage = () =>
  screen.queryByRole('heading', { name: 'Ergogen Web UI' });
const editor = () =>
  screen.queryByRole('button', { name: 'Download configuration' });

// Each test renders the whole app, which takes seconds on a busy machine.
describe('App opening a share link', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState({}, '', '/');
  });

  it('opens the editor, not the welcome page, in a browser with no saved configuration', async () => {
    await openLink(encodeConfig(sharedConfig));

    expect(
      await screen.findByRole('button', { name: 'Download configuration' })
    ).toBeInTheDocument();
    expect(welcomePage()).not.toBeInTheDocument();
    expect(window.location.hash).toBe('');
  });

  it('stores an empty list of injections on the first visit', async () => {
    await openLink('');

    expect(
      await screen.findByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeInTheDocument();
    expect(localStorage.getItem('ergogen:injection')).toBe('[]');
  });

  it('asks about a newer version without the welcome page behind, and opens the editor on accept', async () => {
    await openLink(encodeConfig(sharedConfig, undefined, newerGuiVersion));

    expect(
      await screen.findByText('Version Compatibility Warning')
    ).toBeInTheDocument();
    expect(welcomePage()).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Accept and load configuration' })
    );

    expect(
      await screen.findByRole('button', { name: 'Download configuration' })
    ).toBeInTheDocument();
    expect(welcomePage()).not.toBeInTheDocument();
  });

  it('shows the welcome page when the user declines a link from a newer version', async () => {
    await openLink(encodeConfig(sharedConfig, undefined, newerGuiVersion));

    fireEvent.click(
      await screen.findByRole('button', {
        name: 'Cancel configuration loading',
      })
    );

    expect(
      await screen.findByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeInTheDocument();
    expect(editor()).not.toBeInTheDocument();
  });

  it('asks about a clashing footprint without the welcome page behind, and opens the editor once resolved', async () => {
    localStorage.setItem(
      'ergogen:injection',
      JSON.stringify([footprint('saved content')])
    );
    await openLink(encodeConfig(sharedConfig, [footprint('shared content')]));

    expect(await screen.findByText('Footprint Conflict')).toBeInTheDocument();
    expect(welcomePage()).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Overwrite existing footprint' })
    );

    expect(
      await screen.findByRole('button', { name: 'Download configuration' })
    ).toBeInTheDocument();
    expect(
      JSON.parse(localStorage.getItem('ergogen:injection') ?? 'null')
    ).toEqual([footprint('shared content')]);
  });

  it('shows the welcome page when the user cancels a clashing footprint', async () => {
    localStorage.setItem(
      'ergogen:injection',
      JSON.stringify([footprint('saved content')])
    );
    await openLink(encodeConfig(sharedConfig, [footprint('shared content')]));

    fireEvent.click(
      await screen.findByRole('button', { name: 'Cancel loading' })
    );

    expect(
      await screen.findByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeInTheDocument();
    expect(screen.getByText('Loading cancelled by user')).toBeInTheDocument();
    expect(editor()).not.toBeInTheDocument();
  });

  it('shows the error of a broken link on the welcome page', async () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    await openLink('not-a-share-link');

    expect(
      await screen.findByRole('heading', { name: 'Ergogen Web UI' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/The shared configuration link is invalid or corrupted/)
    ).toBeInTheDocument();
    const diagnostics = consoleError.mock.calls.filter(([text]) =>
      String(text).startsWith('SHARE_LINK_INVALID: ')
    );
    consoleError.mockRestore();
    expect(diagnostics).toHaveLength(1);
    expect(window.location.hash).toBe('');
  });

  it('keeps the generation session alive for a share link with injections when auto-generate is off', async () => {
    // Arrange
    localStorage.setItem(
      'ergogen:settings',
      JSON.stringify({
        debug: false,
        autoGen: false,
        autoGen3D: false,
        kicanvasPreview: true,
        stlPreview: true,
        autorouting: false,
        sendUsageMetrics: false,
      })
    );
    const workers: Array<{
      postMessage: ReturnType<typeof vi.fn>;
      terminate: ReturnType<typeof vi.fn>;
      onmessage: ((event: { data: unknown }) => void) | null;
    }> = [];
    vi.resetModules();
    const workerFactory = await import('../features/generation/workerFactory');
    vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(() => {
      const worker = {
        postMessage: vi.fn(),
        terminate: vi.fn(),
        onmessage: null as ((event: { data: unknown }) => void) | null,
      };
      workers.push(worker);
      return worker as unknown as Worker;
    });
    vi.spyOn(workerFactory, 'createJscadWorker').mockImplementation(
      () =>
        ({
          postMessage: vi.fn(),
          terminate: vi.fn(),
          onmessage: null,
        }) as unknown as Worker
    );
    const { default: App } = await import('./App');
    const hash = encodeConfig(sharedConfig, [footprint('shared content')]);
    window.history.replaceState({}, '', `/#${hash}`);

    // Act
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(
      await screen.findByRole('button', { name: 'Download configuration' })
    ).toBeInTheDocument();

    const worker = workers.at(-1)!;
    const requestId = worker.postMessage.mock.calls.at(-1)?.[0]
      ?.requestId as string;
    expect(requestId).toBeTruthy();

    act(() => {
      worker.onmessage?.({
        data: {
          type: 'success',
          requestId,
          warnings: [],
          results: {
            demo: { svg: '<svg></svg>', dxf: 'demo dxf' },
            outlines: {
              shared_plate: { svg: '<svg></svg>', dxf: 'shared plate dxf' },
            },
          },
        },
      });
    });

    // Assert: reply is accepted rather than invalidated as stale by onComplete
    expect(await screen.findByText('shared_plate.dxf')).toBeInTheDocument();
  });

  it('does not overwrite share-link PCBs with a points-only auto-run when autoGen is true and autoGen3D is false', async () => {
    // Arrange
    localStorage.setItem(
      'ergogen:settings',
      JSON.stringify({
        debug: false,
        autoGen: true,
        autoGen3D: false,
        kicanvasPreview: true,
        stlPreview: true,
        autorouting: false,
        sendUsageMetrics: false,
      })
    );
    const workers: Array<{
      postMessage: ReturnType<typeof vi.fn>;
      terminate: ReturnType<typeof vi.fn>;
      onmessage: ((event: { data: unknown }) => void) | null;
    }> = [];
    vi.resetModules();
    const workerFactory = await import('../features/generation/workerFactory');
    vi.spyOn(workerFactory, 'createErgogenWorker').mockImplementation(() => {
      const worker = {
        postMessage: vi.fn(),
        terminate: vi.fn(),
        onmessage: null as ((event: { data: unknown }) => void) | null,
      };
      workers.push(worker);
      return worker as unknown as Worker;
    });
    vi.spyOn(workerFactory, 'createJscadWorker').mockImplementation(
      () =>
        ({
          postMessage: vi.fn(),
          terminate: vi.fn(),
          onmessage: null,
        }) as unknown as Worker
    );
    const { default: App } = await import('./App');
    const pcbConfig = `${sharedConfig}\npcbs: {main: {}}`;
    const hash = encodeConfig(pcbConfig);
    window.history.replaceState({}, '', `/#${hash}`);

    // Act
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(
      await screen.findByRole('button', { name: 'Download configuration' })
    ).toBeInTheDocument();

    const worker = workers.at(-1)!;
    const generateCalls = () =>
      worker.postMessage.mock.calls
        .map(([msg]) => msg)
        .filter((msg) => msg?.type === 'generate');

    expect(generateCalls()).toHaveLength(1);
    const firstRequest = generateCalls()[0];
    expect(firstRequest.inputConfig).toMatchObject({
      pcbs: { main: {} },
    });

    act(() => {
      worker.onmessage?.({
        data: {
          type: 'success',
          requestId: firstRequest.requestId,
          warnings: [],
          results: {
            demo: { svg: '<svg></svg>', dxf: 'demo dxf' },
            pcbs: {
              main: '(kicad_pcb)',
            },
          },
        },
      });
    });

    // Wait past the 300ms auto-generation debounce window
    await new Promise((resolve) => setTimeout(resolve, 450));

    // Assert: no points-only downgrade request was sent and main.kicad_pcb remains
    expect(generateCalls()).toHaveLength(1);
    expect(await screen.findByText('main.kicad_pcb')).toBeInTheDocument();
  });
}, 20000);
