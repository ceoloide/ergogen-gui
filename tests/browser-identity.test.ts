// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import verifyProductionBuild from '../e2e/global-setup';

vi.mock('@playwright/test', () => ({
  defineConfig: <T>(cfg: T): T => cfg,
  devices: { 'Desktop Chrome': { defaultBrowserType: 'chromium' } },
}));

vi.mock('node:net', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:net')>();
  let port = 43000;
  const createServer = () => {
    const assigned = ++port;
    return {
      on: vi.fn(),
      listen: (_p: number, _host: string, cb: () => void) => cb(),
      address: () => ({
        port: assigned,
        family: 'IPv4',
        address: '127.0.0.1',
      }),
      close: (cb: (err?: Error) => void) => cb(),
    };
  };
  return {
    ...actual,
    createServer,
    default: { ...actual, createServer },
  };
});

const config = {
  projects: [
    {
      metadata: { baseURL: 'http://127.0.0.1:43123', buildId: 'root-build' },
    },
    {
      metadata: {
        baseURL: 'http://127.0.0.1:43124/ergogen-gui/',
        buildId: 'subpath-build',
      },
    },
  ],
};
const responses = (...bodies: Response[]) => {
  const fetchBuild = vi.fn();
  for (const body of bodies) fetchBuild.mockResolvedValueOnce(body);
  vi.stubGlobal('fetch', fetchBuild);
  return fetchBuild;
};
afterEach(() => vi.unstubAllGlobals());

describe('production browser acceptance identity', () => {
  it('accepts only the expected build of every project, below its base', async () => {
    // Arrange
    const fetchBuild = responses(
      new Response('root-build\n'),
      new Response('subpath-build')
    );
    // Act
    await verifyProductionBuild(config);
    // Assert
    expect(fetchBuild.mock.calls).toEqual([
      ['http://127.0.0.1:43123/build-id.txt'],
      ['http://127.0.0.1:43124/ergogen-gui/build-id.txt'],
    ]);
  });

  it('rejects a stale server even when it returns HTTP 200', async () => {
    // Arrange: the root build matches, the subpath server is another build
    responses(new Response('root-build'), new Response('other-build'));
    // Act / Assert
    await expect(verifyProductionBuild(config)).rejects.toThrow(
      'wrong build at http://127.0.0.1:43124/ergogen-gui/build-id.txt'
    );
  });

  it('rejects an unsuccessful response with matching text', async () => {
    // Arrange
    responses(new Response('root-build', { status: 503 }));
    // Act / Assert
    await expect(verifyProductionBuild(config)).rejects.toThrow('wrong build');
  });
});

describe('playwright configuration modes', () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    vi.resetModules();
    for (const key of Object.keys(process.env)) {
      if (!(key in savedEnv)) {
        delete process.env[key];
      }
    }
    Object.assign(process.env, savedEnv);
  });

  const loadConfig = async (overrides: Record<string, string | undefined>) => {
    vi.resetModules();
    delete process.env.PLAYWRIGHT_PROJECTS;
    delete process.env.PLAYWRIGHT_TEST_PORT;
    delete process.env.PLAYWRIGHT_SUBPATH_PORT;
    delete process.env.PLAYWRIGHT_UPDATE_PORT;
    delete process.env.PLAYWRIGHT_DEV_PORT;
    delete process.env.CI;
    for (const [k, v] of Object.entries(overrides)) {
      if (v === undefined) {
        delete process.env[k];
      } else {
        process.env[k] = v;
      }
    }
    const mod = await import('../playwright.config.mts');
    return mod.default;
  };

  const allProjects = [
    'chromium',
    'chromium-subpath',
    'chromium-subpath-update',
    'chromium-dev',
  ];
  const commandsOf = (cfg: Awaited<ReturnType<typeof loadConfig>>) =>
    [cfg.webServer ?? []].flat().map(({ command }) => command);

  it.each([
    ['unset', undefined],
    ['empty', ''],
  ])(
    'runs all four projects and starts all servers when PLAYWRIGHT_PROJECTS is %s',
    async (_label, value) => {
      // Act
      const cfg = await loadConfig({ PLAYWRIGHT_PROJECTS: value });
      // Assert
      expect(cfg.projects?.map((p) => p.name)).toEqual(allProjects);
      const commands = commandsOf(cfg);
      expect(commands).toHaveLength(4);
      expect(commands[0]).toMatch(
        /^node scripts\/ci\/e2e-build-cache\.mts && /
      );
      expect(commands.slice(1).join('\n')).not.toContain('build-ergogen');
    }
  );

  it.each([
    [
      'locally',
      undefined,
      /^node scripts\/ci\/e2e-build-cache\.mts && .* --outDir dist /,
    ],
    ['under CI', 'true', /^pnpm build && .* --outDir dist /],
  ])(
    'runs only the root project and server with PLAYWRIGHT_PROJECTS=root %s',
    async (_label, ci, firstCommand) => {
      // Act
      const cfg = await loadConfig({ PLAYWRIGHT_PROJECTS: 'root', CI: ci });
      // Assert
      expect(cfg.projects?.map((p) => p.name)).toEqual(['chromium']);
      const commands = commandsOf(cfg);
      expect(commands).toHaveLength(1);
      expect(commands[0]).toMatch(firstCommand);
      expect(process.env.PLAYWRIGHT_SUBPATH_PORT).toBeUndefined();
    }
  );

  it.each([
    [
      'locally',
      undefined,
      /^node scripts\/ci\/e2e-build-cache\.mts && .* --outDir dist-subpath /,
    ],
    [
      'under CI',
      'true',
      /^pnpm run build-ergogen && pnpm exec vite build --outDir dist-subpath /,
    ],
  ])(
    'runs only the extra projects and servers with PLAYWRIGHT_PROJECTS=extras %s',
    async (_label, ci, firstCommand) => {
      // Act
      const cfg = await loadConfig({ PLAYWRIGHT_PROJECTS: 'extras', CI: ci });
      // Assert
      expect(cfg.projects?.map((p) => p.name)).toEqual(allProjects.slice(1));
      const commands = commandsOf(cfg);
      expect(commands).toHaveLength(3);
      expect(commands[0]).toMatch(firstCommand);
      expect(commands.join('\n')).not.toMatch(/pnpm build|--outDir dist /);
      expect(process.env.PLAYWRIGHT_TEST_PORT).toBeUndefined();
    }
  );

  it('rejects an unknown PLAYWRIGHT_PROJECTS value when the config loads', async () => {
    // Act / Assert
    await expect(
      loadConfig({ PLAYWRIGHT_PROJECTS: 'subpath' })
    ).rejects.toThrow(
      "PLAYWRIGHT_PROJECTS must be root, extras, or empty, got 'subpath'"
    );
  });
});
