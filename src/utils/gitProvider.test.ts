import { gitProviderRegistry, type GitFileItem } from './gitProvider';
import { fetchConfigFromUrl } from './github';
import './codeberg';
import './forgejo';

// The files of each repository on its branch main, by the address of the
// repository and then by path.
type Repositories = Record<string, Record<string, string>>;

const notFound = () => new Response('Not Found', { status: 404 });

// The files and folders right below `folder`, as a contents API lists them.
const listFolder = (files: Record<string, string>, folder: string) => {
  const prefix = folder ? `${folder}/` : '';
  const items = new Map<string, GitFileItem>();
  for (const path of Object.keys(files).filter((p) => p.startsWith(prefix))) {
    const [name, ...below] = path.slice(prefix.length).split('/');
    items.set(name, {
      name,
      path: `${prefix}${name}`,
      type: below.length ? 'dir' : 'file',
    });
  }
  return [...items.values()];
};

// Replaces fetch with a server of the repositories that answers as GitHub
// does, and as the API of Forgejo does on any other host. Returns the address
// of each request, in order.
const serveRepositories = (repositories: Repositories) => {
  const requests: string[] = [];
  const answer = (
    repository: string,
    kind: string,
    path: string,
    ref: string | null
  ) => {
    const files = repositories[repository];
    if (!files || ref !== 'main') return notFound();
    if (kind === 'raw') {
      return path in files ? new Response(files[path]) : notFound();
    }
    const items = listFolder(files, path);
    return items.length ? new Response(JSON.stringify(items)) : notFound();
  };
  vi.stubGlobal('fetch', async (address: string) => {
    requests.push(address);
    const url = new URL(address);
    const ref = url.searchParams.get('ref');
    if (url.origin === 'https://raw.githubusercontent.com') {
      const [owner, repo, branch, ...path] = url.pathname.slice(1).split('/');
      return answer(
        `https://github.com/${owner}/${repo}`,
        'raw',
        path.join('/'),
        branch
      );
    }
    if (url.origin === 'https://api.github.com') {
      const [, owner, repo, , ...path] = url.pathname.slice(1).split('/');
      return answer(
        `https://github.com/${owner}/${repo}`,
        'contents',
        path.join('/'),
        ref
      );
    }
    const forgejo =
      /^\/api\/v1\/repos\/([^/]+)\/([^/]+)\/(raw|contents)\/?(.*)$/.exec(
        url.pathname
      );
    if (!forgejo) return notFound();
    const [, owner, repo, kind, path] = forgejo;
    return answer(`${url.origin}/${owner}/${repo}`, kind, path, ref);
  });
  return requests;
};

// A keyboard with a footprint, an outline, a template, and one submodule below
// footprints, whose URL is `submoduleUrl`.
const keyboard = (submoduleUrl: string) => ({
  'config.yaml': 'points: {}',
  'footprints/switch.js': 'switch footprint',
  'outlines/plate.svg': 'plate outline',
  'templates/case.js': 'case template',
  '.gitmodules': `[submodule "footprints/shared"]\n\tpath = footprints/shared\n\turl = ${submoduleUrl}\n`,
});
// The repository of the submodule.
const shared = { 'diode.js': 'diode footprint' };

const switchFootprint = { name: 'switch', content: 'switch footprint' };
const sharedFootprint = { name: 'shared/diode', content: 'diode footprint' };
const plateOutline = { name: 'plate', content: 'plate outline' };
const caseTemplate = { name: 'case', content: 'case template' };

const forgejoHost = 'https://forgejo.test';
const requestsOffHost = (requests: string[]) =>
  requests.filter((address) => new URL(address).origin !== forgejoHost);

describe('gitProviderRegistry', () => {
  it('should resolve github.com URLs to GitHubProvider', () => {
    const url = 'https://github.com/ceoloide/ergogen-gui';
    const provider = gitProviderRegistry.resolve(url);
    expect(provider).toBeDefined();
    expect(provider?.canHandle(url)).toBe(true);
  });

  it('should resolve simple owner/repo paths to GitHubProvider by default', () => {
    const url = 'ceoloide/ergogen-gui';
    const provider = gitProviderRegistry.resolve(url);
    expect(provider).toBeDefined();
    expect(provider?.canHandle(url)).toBe(true);
  });

  it('should resolve codeberg.org URLs to CodebergProvider', () => {
    const url = 'https://codeberg.org/ceoloide/ergogen-gui';
    const provider = gitProviderRegistry.resolve(url);
    expect(provider).toBeDefined();
    expect(provider?.canHandle(url)).toBe(true);
    expect(provider?.canHandle('https://github.com/ceoloide/ergogen-gui')).toBe(
      false
    );
  });

  it('should fetch direct file URLs from Codeberg without searching config.yaml', async () => {
    const provider = gitProviderRegistry.resolve(
      'https://codeberg.org/cerement/cinereus-pe/src/branch/main/cinereus-pe/cinereus-pe.yaml'
    );
    expect(provider).toBeDefined();

    // Mock global fetch
    const originalFetch = global.fetch;
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      text: () => Promise.resolve('test config content'),
    });
    global.fetch = mockFetch;

    try {
      const result = await provider?.fetchConfig(
        'https://codeberg.org/cerement/cinereus-pe/src/branch/main/cinereus-pe/cinereus-pe.yaml'
      );

      expect(mockFetch).toHaveBeenCalledWith(
        'https://codeberg.org/api/v1/repos/cerement/cinereus-pe/raw/cinereus-pe/cinereus-pe.yaml?ref=main'
      );
      expect(result?.config).toBe('test config content');
      expect(result?.footprints).toEqual([]);
      expect(result?.outlines).toEqual([]);
      expect(result?.templates).toEqual([]);
    } finally {
      global.fetch = originalFetch;
    }
  });

  it('should find quokka.yaml in root via BFS on Codeberg', async () => {
    const provider = gitProviderRegistry.resolve(
      'https://codeberg.org/dlford/quokka'
    );
    expect(provider).toBeDefined();

    const originalFetch = global.fetch;
    const mockFetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('/raw/quokka.yaml')) {
        return Promise.resolve({
          ok: true,
          text: () => Promise.resolve('quokka config content'),
        });
      }
      if (
        url.includes('/contents/config.yaml') ||
        url.includes('/contents/config.yml') ||
        url.includes('/contents/ergogen/')
      ) {
        return Promise.resolve({
          ok: false,
          status: 404,
        });
      }
      if (url.includes('/contents?ref=main')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              { name: 'quokka.yaml', type: 'file', path: 'quokka.yaml' },
              { name: 'src', type: 'dir', path: 'src' },
            ]),
        });
      }
      return Promise.resolve({
        ok: false,
        status: 404,
      });
    });
    global.fetch = mockFetch;

    try {
      const result = await provider?.fetchConfig(
        'https://codeberg.org/dlford/quokka'
      );
      expect(result?.config).toBe('quokka config content');
      expect(result?.configPath).toBe('');
    } finally {
      global.fetch = originalFetch;
    }
  });

  it('should ignore yaml/yml files starting with a dot during BFS', async () => {
    const provider = gitProviderRegistry.resolve(
      'https://codeberg.org/dlford/quokka'
    );
    expect(provider).toBeDefined();

    const originalFetch = global.fetch;
    const mockFetch = vi.fn().mockImplementation((url: string) => {
      if (url.includes('/raw/quokka.yaml')) {
        return Promise.resolve({
          ok: true,
          text: () => Promise.resolve('quokka config content'),
        });
      }
      if (
        url.includes('/contents/config.yaml') ||
        url.includes('/contents/config.yml') ||
        url.includes('/contents/ergogen/')
      ) {
        return Promise.resolve({
          ok: false,
          status: 404,
        });
      }
      if (url.includes('/contents?ref=main')) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve([
              { name: '.travis.yml', type: 'file', path: '.travis.yml' },
              { name: 'metadata.yaml', type: 'file', path: 'metadata.yaml' },
              {
                name: 'virtual_env.yml',
                type: 'file',
                path: 'virtual_env.yml',
              },
              { name: '.github', type: 'dir', path: '.github' },
              { name: 'quokka.yaml', type: 'file', path: 'quokka.yaml' },
            ]),
        });
      }
      return Promise.resolve({
        ok: false,
        status: 404,
      });
    });
    global.fetch = mockFetch;

    try {
      const result = await provider?.fetchConfig(
        'https://codeberg.org/dlford/quokka'
      );
      expect(result?.config).toBe('quokka config content');
      expect(result?.configPath).toBe('');
      // Verify we skipped excluded files and went straight to quokka.yaml
      const calledUrls = mockFetch.mock.calls.map((call) => call[0]);
      expect(calledUrls).not.toContain(
        'https://codeberg.org/api/v1/repos/dlford/quokka/raw/.travis.yml?ref=main'
      );
      expect(calledUrls).not.toContain(
        'https://codeberg.org/api/v1/repos/dlford/quokka/raw/metadata.yaml?ref=main'
      );
      expect(calledUrls).not.toContain(
        'https://codeberg.org/api/v1/repos/dlford/quokka/raw/virtual_env.yml?ref=main'
      );
      expect(calledUrls).not.toContain(
        'https://codeberg.org/api/v1/repos/dlford/quokka/contents/.github?ref=main'
      );
    } finally {
      global.fetch = originalFetch;
    }
  });

  describe('ForgejoProvider', () => {
    it('should resolve custom host Gitea/Forgejo URLs to ForgejoProvider', () => {
      const url = 'https://git.gay/MrsFreckles/lunera';
      const provider = gitProviderRegistry.resolve(url);
      expect(provider).toBeDefined();
      expect(provider?.canHandle(url)).toBe(true);
      expect(provider?.canHandle('https://github.com/owner/repo')).toBe(false);
      expect(provider?.canHandle('https://codeberg.org/owner/repo')).toBe(
        false
      );
    });

    it('should fetch config using the correct derived custom host API URL', async () => {
      const url =
        'https://git.gay/MrsFreckles/lunera/src/branch/main/config.yaml';
      const provider = gitProviderRegistry.resolve(url);
      expect(provider).toBeDefined();

      const originalFetch = global.fetch;
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        text: () => Promise.resolve('forgejo config content'),
      });
      global.fetch = mockFetch;

      try {
        const result = await provider?.fetchConfig(url);

        expect(mockFetch).toHaveBeenCalledWith(
          'https://git.gay/api/v1/repos/MrsFreckles/lunera/raw/config.yaml?ref=main'
        );
        expect(result?.config).toBe('forgejo config content');
      } finally {
        global.fetch = originalFetch;
      }
    });
  });
});

describe('a load from a Forgejo host', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['the repository', `${forgejoHost}/owner/keyboard`],
    [
      'its config.yaml',
      `${forgejoHost}/owner/keyboard/src/branch/main/config.yaml`,
    ],
  ])(
    'by a link to %s reads every file from that host',
    async (_target, link) => {
      // Arrange
      const requests = serveRepositories({
        [`${forgejoHost}/owner/keyboard`]: keyboard(
          `${forgejoHost}/owner/shared.git`
        ),
        [`${forgejoHost}/owner/shared`]: shared,
      });

      // Act
      const bundle = await fetchConfigFromUrl(link);

      // Assert
      expect(requestsOffHost(requests)).toEqual([]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
      expect(bundle.outlines).toEqual([plateOutline]);
      expect(bundle.templates).toEqual([caseTemplate]);
    }
  );

  it('reads a submodule whose URL names another host from that host', async () => {
    // Arrange
    const requests = serveRepositories({
      [`${forgejoHost}/owner/keyboard`]: keyboard(
        'https://github.com/owner/shared.git'
      ),
      'https://github.com/owner/shared': shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(`${forgejoHost}/owner/keyboard`);

    // Assert
    expect(requestsOffHost(requests)).toEqual([
      'https://api.github.com/repos/owner/shared/contents/?ref=main',
      'https://raw.githubusercontent.com/owner/shared/main/diode.js',
    ]);
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
  });

  it('skips a submodule whose URL is relative', async () => {
    // Arrange
    const requests = serveRepositories({
      [`${forgejoHost}/owner/keyboard`]: keyboard('../shared.git'),
      [`${forgejoHost}/owner/shared`]: shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(`${forgejoHost}/owner/keyboard`);

    // Assert
    expect(requestsOffHost(requests)).toEqual([]);
    expect(bundle.footprints).toEqual([switchFootprint]);
  });
});

describe('a load from GitHub or Codeberg', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reads a GitHub repository and its submodule with these requests', async () => {
    // Arrange
    const requests = serveRepositories({
      'https://github.com/owner/keyboard': keyboard(
        'https://github.com/owner/shared.git'
      ),
      'https://github.com/owner/shared': shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(
      'https://github.com/owner/keyboard'
    );

    // Assert
    expect(requests).toEqual([
      'https://raw.githubusercontent.com/owner/keyboard/main/config.yaml',
      'https://api.github.com/repos/owner/keyboard/contents/footprints?ref=main',
      'https://raw.githubusercontent.com/owner/keyboard/main/footprints/switch.js',
      'https://api.github.com/repos/owner/keyboard/contents/outlines?ref=main',
      'https://raw.githubusercontent.com/owner/keyboard/main/outlines/plate.svg',
      'https://api.github.com/repos/owner/keyboard/contents/templates?ref=main',
      'https://raw.githubusercontent.com/owner/keyboard/main/templates/case.js',
      'https://raw.githubusercontent.com/owner/keyboard/main/.gitmodules',
      'https://api.github.com/repos/owner/shared/contents/?ref=main',
      'https://raw.githubusercontent.com/owner/shared/main/diode.js',
    ]);
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
    expect(bundle.outlines).toEqual([plateOutline]);
    expect(bundle.templates).toEqual([caseTemplate]);
  });

  it('reads a Codeberg repository and its submodule with these requests', async () => {
    // Arrange
    const api = 'https://codeberg.org/api/v1/repos';
    const requests = serveRepositories({
      'https://codeberg.org/owner/keyboard': keyboard(
        'https://codeberg.org/owner/shared.git'
      ),
      'https://codeberg.org/owner/shared': shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(
      'https://codeberg.org/owner/keyboard'
    );

    // Assert
    expect(requests).toEqual([
      `${api}/owner/keyboard/raw/config.yaml?ref=main`,
      `${api}/owner/keyboard/contents/footprints?ref=main`,
      `${api}/owner/keyboard/raw/footprints/switch.js?ref=main`,
      `${api}/owner/keyboard/contents/outlines?ref=main`,
      `${api}/owner/keyboard/raw/outlines/plate.svg?ref=main`,
      `${api}/owner/keyboard/contents/templates?ref=main`,
      `${api}/owner/keyboard/raw/templates/case.js?ref=main`,
      `${api}/owner/keyboard/raw/.gitmodules?ref=main`,
      `${api}/owner/shared/contents?ref=main`,
      `${api}/owner/shared/raw/diode.js?ref=main`,
    ]);
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
    expect(bundle.outlines).toEqual([plateOutline]);
    expect(bundle.templates).toEqual([caseTemplate]);
  });
});
