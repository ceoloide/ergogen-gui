// @vitest-environment node
import { createHash } from 'node:crypto';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prepareBuild } from '../scripts/ci/e2e-build-cache.mts';

describe('prepareBuild', () => {
  let root: string;
  let guiVersion: string;

  const write = (path: string, content: string) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  };
  const served = (name: string) =>
    readFileSync(join(root, 'dist', name), 'utf8');

  // Stands in for `vite build`: it writes src/app.ts and the three files that
  // hold the build ID.
  const writeBuild = async (outDir: string, env: NodeJS.ProcessEnv) => {
    const html = `<meta name="ergogen-build-id" content="${env.VITE_BUILD_ID}">`;
    const revision = createHash('md5').update(html).digest('hex');
    write(`${outDir}/app.js`, readFileSync(join(root, 'src/app.ts'), 'utf8'));
    write(`${outDir}/build-id.txt`, env.VITE_BUILD_ID!);
    write(`${outDir}/index.html`, html);
    write(
      `${outDir}/service-worker.js`,
      `[{"revision":"${revision}","url":"index.html"}]`
    );
  };
  const runBuild = vi.fn(writeBuild);
  const prepare = (buildId: string, baseEnv: NodeJS.ProcessEnv = {}) =>
    prepareBuild(
      { outDir: 'dist', env: { VITE_BUILD_ID: buildId } },
      { root, baseEnv, guiVersion: () => guiVersion, runBuild }
    );

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'e2e-build-cache-'));
    guiVersion = '0.1.0';
    write('src/app.ts', 'first');
    write('public/icon.svg', '<svg/>');
    write('package.json', '{}');
    write('node_modules/.ergogen-engine/src/ergogen.js', 'engine');
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
    runBuild.mockClear();
  });

  it('reuses the build of an earlier run, with the build ID of this run', async () => {
    // Arrange
    await prepare('run-1');
    // A file that a test left in the served folder must not stay there.
    write('dist/stale.js', '');

    // Act
    const result = await prepare('run-2');

    // Assert
    expect(result).toBe('reused');
    expect(runBuild).toHaveBeenCalledTimes(1);
    expect(served('app.js')).toBe('first');
    expect(served('build-id.txt')).toBe('run-2');
    expect(served('index.html')).toContain('content="run-2"');
    expect(() => served('stale.js')).toThrow('ENOENT');
  });

  it.each([
    ['a changed module', () => write('src/app.ts', 'second')],
    ['a new module', () => write('src/new/module.ts', '')],
    ['a removed asset', () => rmSync(join(root, 'public/icon.svg'))],
    ['a changed package.json', () => write('package.json', '{"a":1}')],
    ['a new version of the app', () => (guiVersion = '0.1.1')],
    ['a new .env file', () => write('.env.local', 'VITE_GTAG_ID=G-1')],
    [
      'a changed engine',
      () => write('node_modules/.ergogen-engine/src/ergogen.js', 'other'),
    ],
  ])('builds again after %s', async (_label, change) => {
    // Arrange
    await prepare('run-1');
    change();

    // Act
    const result = await prepare('run-2');

    // Assert
    expect(result).toBe('built');
    expect(runBuild).toHaveBeenCalledTimes(2);
    expect(served('app.js')).toBe(
      readFileSync(join(root, 'src/app.ts'), 'utf8')
    );
  });

  it('builds again when a variable that the build reads changes', async () => {
    // Arrange
    await prepare('run-1', { VITE_FEATURE_OUTLINES: 'true' });

    // Act and assert
    expect(await prepare('run-2', { VITE_FEATURE_OUTLINES: 'false' })).toBe(
      'built'
    );
    // Playwright sets this one only in a run that compiles a changed test.
    expect(
      await prepare('run-3', {
        VITE_FEATURE_OUTLINES: 'false',
        BROWSERSLIST_IGNORE_OLD_DATA: 'true',
      })
    ).toBe('reused');
  });

  it('builds again with PLAYWRIGHT_FORCE_BUILD=1, and replaces the copy', async () => {
    // Arrange: a build that depends on something that the hash misses
    await prepare('run-1');
    runBuild.mockImplementationOnce(async (outDir, env) => {
      await writeBuild(outDir, env);
      write(`${outDir}/app.js`, 'forced');
    });

    // Act
    const forced = await prepare('run-2', { PLAYWRIGHT_FORCE_BUILD: '1' });
    const next = await prepare('run-3');

    // Assert
    expect([forced, next]).toEqual(['built', 'reused']);
    expect(served('app.js')).toBe('forced');
  });

  it('does not reuse a build when a file changed while it ran', async () => {
    // Arrange
    runBuild.mockImplementationOnce(async (outDir, env) => {
      write('src/app.ts', 'edited');
      await writeBuild(outDir, env);
      write('src/app.ts', 'first');
      write('src/late.ts', '');
    });
    await prepare('run-1');
    rmSync(join(root, 'src/late.ts'));

    // Act
    const result = await prepare('run-2');

    // Assert
    expect(result).toBe('built');
    expect(served('app.js')).toBe('first');
  });
});

describe('the servers of playwright.config.mts', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  const commandsOf = async (projects: string, ci: string) => {
    vi.resetModules();
    vi.stubEnv('PLAYWRIGHT_PROJECTS', projects);
    vi.stubEnv('CI', ci);
    const config = (await import('../playwright.config.mts')).default;
    return [config.webServer ?? []].flat().map(({ command }) => command);
  };

  it.each(['', 'root', 'extras'])(
    'never reuse a build when CI is set, with PLAYWRIGHT_PROJECTS=%j',
    async (projects) => {
      // Act
      const commands = (await commandsOf(projects, 'true')).join('\n');

      // Assert
      expect(commands).not.toContain('e2e-build-cache');
      expect(commands.includes('pnpm build && ')).toBe(projects !== 'extras');
      expect(commands.includes('vite build --outDir dist-subpath ')).toBe(
        projects !== 'root'
      );
    }
  );

  it.each(['', 'root', 'extras'])(
    'prepare every build in the first server otherwise, with PLAYWRIGHT_PROJECTS=%j',
    async (projects) => {
      // Act
      const [first, ...others] = await commandsOf(projects, '');

      // Assert
      expect(first).toMatch(/^node scripts\/ci\/e2e-build-cache\.mts && /);
      expect(others.join('\n')).not.toMatch(/e2e-build-cache|vite build/);
    }
  );
});
