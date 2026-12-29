// @vitest-environment node
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createServer as createHttpServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, createServer, loadConfigFromFile, type Plugin } from 'vite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ENGINE_HEADING,
  type EngineLink,
  engineLinkOf,
  withEngineLink,
} from '../scripts/llms/engine-link.mts';
import {
  ENGINE_OVERRIDE_KEYS,
  canonicalEngineLink,
  engineOverridden,
  installedEngineVersion,
} from './llms-engine';

/**
 * Checks the link to the Ergogen engine in llms.txt: the link of each kind of
 * engine specifier, and that the dev server and the build of vite.config.mts
 * serve llms.txt with the link of the engine that ERGOGEN_VERSION selects.
 * Only the build for the canonical engine reads the version of the installed
 * engine, which is the version of the override's engine when the tests run
 * with an engine override, as the deploy workflow runs them.
 */

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const committed = readFileSync(join(projectRoot, 'public/llms.txt'), 'utf8');
const commit = '0123456789abcdef0123456789abcdef01234567';
const canonicalSpecifier: string = JSON.parse(
  readFileSync(join(projectRoot, 'package.json'), 'utf8')
).dependencies.ergogen;
// Read before the tests below stub the override variables.
const overridden = engineOverridden();

describe('engineLinkOf', () => {
  it.each([
    [
      'a release tag of ergogen/ergogen',
      'github:ergogen/ergogen#v4.3.0',
      'Ergogen v4.3.0',
      'https://github.com/ergogen/ergogen/releases/tag/v4.3.0',
    ],
    [
      'a release tag of ergogen/ergogen without the github: prefix',
      'ergogen/ergogen#v4.2.1',
      'Ergogen v4.2.1',
      'https://github.com/ergogen/ergogen/releases/tag/v4.2.1',
    ],
    [
      'a commit of a fork, as the deploy workflow pins it',
      `github:ceoloide/ergogen#${commit}`,
      'Ergogen 4.3.1 from ceoloide/ergogen',
      `https://github.com/ceoloide/ergogen/commit/${commit}`,
    ],
    [
      'a commit of ergogen/ergogen',
      `github:ergogen/ergogen#${commit}`,
      'Ergogen 4.3.1 from ergogen/ergogen',
      `https://github.com/ergogen/ergogen/commit/${commit}`,
    ],
    [
      'a branch of a fork',
      'github:ceoloide/ergogen#develop',
      'Ergogen 4.3.1 from ceoloide/ergogen',
      'https://github.com/ceoloide/ergogen/tree/develop',
    ],
    [
      'a tag of a fork, which is no release of ergogen/ergogen',
      'github:ceoloide/ergogen#v4.3.1',
      'Ergogen 4.3.1 from ceoloide/ergogen',
      'https://github.com/ceoloide/ergogen/tree/v4.3.1',
    ],
    [
      'a branch of ergogen/ergogen with a slash and parentheses',
      'github:ergogen/ergogen#fix/arcs(v2)',
      'Ergogen 4.3.1 from ergogen/ergogen',
      'https://github.com/ergogen/ergogen/tree/fix/arcs%28v2%29',
    ],
    [
      'a repository without a ref',
      'github:ceoloide/ergogen',
      'Ergogen 4.3.1 from ceoloide/ergogen',
      'https://github.com/ceoloide/ergogen',
    ],
    [
      'an npm version of ergogen',
      'ergogen@4.3.1',
      'Ergogen v4.3.1',
      'https://github.com/ergogen/ergogen/releases/tag/v4.3.1',
    ],
    [
      'a bare npm range, which names the ergogen package',
      '^4.3.0',
      'Ergogen v4.3.1',
      'https://github.com/ergogen/ergogen/releases/tag/v4.3.1',
    ],
    [
      'an npm version of another package',
      '@acme/ergogen@4.3.1',
      'Ergogen 4.3.1 from @acme/ergogen',
      'https://www.npmjs.com/package/@acme/ergogen/v/4.3.1',
    ],
    [
      'a specifier of another kind',
      'file:../ergogen',
      'Ergogen 4.3.1',
      'https://github.com/ergogen/ergogen',
    ],
  ])('links %s', (_label, specifier, title, url) => {
    // Act
    const link = engineLinkOf(specifier, '4.3.1');

    // Assert
    expect(link).toEqual({
      title,
      url,
      note: `The Ergogen engine that this site runs, installed from \`${specifier}\`.`,
    });
  });
});

describe('withEngineLink', () => {
  const link: EngineLink = {
    title: 'Ergogen 4.3.1 from ceoloide/ergogen',
    url: `https://github.com/ceoloide/ergogen/commit/${commit}`,
    note: 'Note.',
  };
  const item = `- [${link.title}](${link.url}): Note.`;

  it('replaces only the items of the engine section and changes nothing on a second run', () => {
    // Arrange
    const document = [
      '# Title',
      '',
      '## Before',
      '',
      '- [Kept](https://example.com/)',
      '',
      ENGINE_HEADING,
      '',
      '- [Old](https://example.com/old): Old.',
      '',
      '## After',
      '',
      '- [Kept too](https://example.com/too)',
      '',
    ].join('\n');

    // Act
    const updated = withEngineLink(document, link);

    // Assert
    expect(updated).toBe(
      document.replace('- [Old](https://example.com/old): Old.', item)
    );
    expect(withEngineLink(updated, link)).toBe(updated);
  });

  it('ends the document with one newline when the engine section is last', () => {
    // Act
    const updated = withEngineLink(
      `# Title\n\n${ENGINE_HEADING}\n\n- [Old](https://example.com/old)\n`,
      link
    );

    // Assert
    expect(updated).toBe(`# Title\n\n${ENGINE_HEADING}\n\n${item}\n`);
  });

  it('fails when the document has no engine section', () => {
    // Act / Assert
    expect(() => withEngineLink('# Title\n', link)).toThrow(ENGINE_HEADING);
  });
});

describe('engineOverridden', () => {
  it.each(ENGINE_OVERRIDE_KEYS)('is true when %s selects an engine', (key) => {
    // Act / Assert
    expect(
      engineOverridden({ [key]: `github:ceoloide/ergogen#${commit}` })
    ).toBe(true);
  });

  it('is false when no variable selects an engine', () => {
    // Act / Assert
    expect(
      engineOverridden({ ERGOGEN_VERSION: '', VITE_ERGOGEN_VERSION: '' })
    ).toBe(false);
  });
});

describe('canonicalEngineLink', () => {
  // A document whose engine section links `specifier` at version 4.3.1, as
  // public/llms.txt does when 4.3.1 is the canonical engine.
  const committedFor = (specifier: string) =>
    withEngineLink(
      `# Title\n\n${ENGINE_HEADING}\n\n- [Old](https://example.com/old)\n`,
      engineLinkOf(specifier, '4.3.1')
    );

  describe.each([
    ['a release tag of ergogen/ergogen', 'github:ergogen/ergogen#v4.3.0'],
    ['a tag of a fork', 'github:ceoloide/ergogen#v4.3.1'],
    ['a branch of a fork', 'github:ceoloide/ergogen#develop'],
    ['a commit of a fork', `github:ceoloide/ergogen#${commit}`],
    ['an npm range', '^4.3.0'],
  ])('for %s', (_label, specifier) => {
    const document = committedFor(specifier);

    it('links the installed engine without an override', () => {
      // Act
      const link = canonicalEngineLink({
        document,
        specifier,
        installedVersion: '4.3.1',
        overridden: false,
      });

      // Assert
      expect(link).toEqual(engineLinkOf(specifier, '4.3.1'));
      expect(withEngineLink(document, link)).toBe(document);
    });

    it('keeps the committed version when an override installs another engine', () => {
      // Act: the override's engine has another version
      const link = canonicalEngineLink({
        document,
        specifier,
        installedVersion: '9.9.9',
        overridden: true,
      });

      // Assert
      expect(withEngineLink(document, link)).toBe(document);
    });

    it('rejects a document that links another repository under an override', () => {
      // Arrange
      const other = withEngineLink(
        document,
        engineLinkOf('github:someone/ergogen#main', '4.3.1')
      );

      // Act
      const link = canonicalEngineLink({
        document: other,
        specifier,
        installedVersion: '9.9.9',
        overridden: true,
      });

      // Assert
      expect(withEngineLink(other, link)).not.toBe(other);
    });
  });

  it.each([
    ['a fork', `github:ceoloide/ergogen#${commit}`],
    ['an npm range', '^4.3.0'],
  ])(
    'rejects the link of an older engine of %s without an override',
    (_label, specifier) => {
      // Arrange: the committed link names 4.3.1, the installed engine is newer
      const document = committedFor(specifier);

      // Act
      const link = canonicalEngineLink({
        document,
        specifier,
        installedVersion: '4.4.0',
        overridden: false,
      });

      // Assert
      expect(withEngineLink(document, link)).not.toBe(document);
    }
  );

  it('fails when the engine section has no Ergogen link', () => {
    // Act / Assert
    expect(() =>
      canonicalEngineLink({
        document: `# Title\n\n${ENGINE_HEADING}\n\n## After\n`,
        specifier: '^4.3.0',
        installedVersion: '4.3.1',
        overridden: true,
      })
    ).toThrow(ENGINE_HEADING);
  });
});

// Each test loads vite.config.mts and runs a Vite build or dev server, which
// can take longer than the default timeout when other test files run alongside.
const viteTimeout = 20_000;

describe('the llms.txt of vite.config.mts', { timeout: viteTimeout }, () => {
  const versionKeys = ENGINE_OVERRIDE_KEYS;
  const release = 'github:ergogen/ergogen#v4.2.1';
  const releaseItem =
    '- [Ergogen v4.2.1](https://github.com/ergogen/ergogen/releases/tag/v4.2.1): The Ergogen engine that this site runs, installed from `github:ergogen/ergogen#v4.2.1`.';
  // Any link: two documents that differ only in their engine link are the
  // same once both carry this one.
  const neutral: EngineLink = { title: 'x', url: 'x', note: 'x' };
  let directory: string;

  // The plugin of the build config, as `pnpm build` and `pnpm dev` load it.
  const loadPlugin = async () => {
    const loaded = await loadConfigFromFile(
      { command: 'build', mode: 'test' },
      resolve(projectRoot, 'vite.config.mts')
    );
    const plugin = loaded!.config
      .plugins!.flat(2)
      .find(
        (candidate): candidate is Plugin =>
          !!candidate &&
          typeof candidate === 'object' &&
          'name' in candidate &&
          candidate.name === 'llms-engine-link'
      );
    expect(plugin).toBeDefined();
    return plugin!;
  };

  // A build of a one-line app whose public folder holds the committed
  // llms.txt, with only the plugin.
  const buildLlms = async () => {
    await build({
      configFile: false,
      root: directory,
      logLevel: 'silent',
      plugins: [await loadPlugin()],
      build: {
        outDir: join(directory, 'dist'),
        rolldownOptions: { input: join(directory, 'main.js') },
      },
    });
    return readFileSync(join(directory, 'dist/llms.txt'), 'utf8');
  };

  beforeEach(() => {
    for (const key of versionKeys) vi.stubEnv(key, '');
    directory = mkdtempSync(join(tmpdir(), 'llms-engine-link-'));
    mkdirSync(join(directory, 'public'));
    writeFileSync(join(directory, 'public/llms.txt'), committed);
    writeFileSync(join(directory, 'main.js'), 'console.log("app");\n');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    rmSync(directory, { recursive: true, force: true });
  });

  it('builds the committed llms.txt unchanged for the canonical engine', async () => {
    // Arrange: under an override, the installed engine is the override's
    // engine, so the canonical link names its version
    const expected = overridden
      ? withEngineLink(
          committed,
          engineLinkOf(canonicalSpecifier, installedEngineVersion())
        )
      : committed;

    // Act
    const built = await buildLlms();

    // Assert
    expect(built).toBe(expected);
  });

  it.each(versionKeys)(
    'builds llms.txt with the engine that %s selects',
    async (key) => {
      // Arrange
      vi.stubEnv(key, release);

      // Act
      const built = await buildLlms();

      // Assert
      expect(built.split('\n')).toContain(releaseItem);
      expect(withEngineLink(built, neutral)).toBe(
        withEngineLink(committed, neutral)
      );
    }
  );

  it('builds llms.txt with the commit and repository of a deployed fork', async () => {
    // Arrange: the specifier that the deploy workflow resolves a fork to
    vi.stubEnv('ERGOGEN_VERSION', `github:ceoloide/ergogen#${commit}`);

    // Act
    const built = await buildLlms();

    // Assert
    const item = built.split('\n').find((line) => line.includes(commit));
    expect(item).toMatch(
      new RegExp(
        `^- \\[Ergogen \\S+ from ceoloide/ergogen\\]\\(https://github\\.com/ceoloide/ergogen/commit/${commit}\\): `
      )
    );
    expect(withEngineLink(built, neutral)).toBe(
      withEngineLink(committed, neutral)
    );
  });

  it('serves llms.txt below the base path of the dev server with the engine that ERGOGEN_VERSION selects', async () => {
    // Arrange
    vi.stubEnv('ERGOGEN_VERSION', release);
    const vite = await createServer({
      configFile: false,
      root: directory,
      base: '/sub/',
      logLevel: 'silent',
      appType: 'custom',
      plugins: [await loadPlugin()],
      optimizeDeps: { noDiscovery: true },
      server: { middlewareMode: true, hmr: false, watch: null },
    });
    const http = createHttpServer(vite.middlewares);
    await new Promise<void>((done) => http.listen(0, '127.0.0.1', done));
    const { port } = http.address() as AddressInfo;

    try {
      // Act
      const response = await fetch(`http://127.0.0.1:${port}/sub/llms.txt`);
      const served = await response.text();

      // Assert
      expect(response.status).toBe(200);
      expect(response.headers.get('content-type')).toMatch(/^text\/plain\b/);
      expect(served.split('\n')).toContain(releaseItem);
      expect(withEngineLink(served, neutral)).toBe(
        withEngineLink(committed, neutral)
      );
    } finally {
      await new Promise((done) => http.close(done));
      await vite.close();
    }
  });
});
