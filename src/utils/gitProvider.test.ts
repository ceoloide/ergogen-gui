import type { MockInstance } from 'vitest';
import {
  gitProviderRegistry,
  RateLimitError,
  type GitFileItem,
} from './gitProvider';
import { fetchConfigFromUrl } from './github';
import './codeberg';
import './forgejo';

// The files of each repository on one branch, by the address of the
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

// The entry of a submodule in the listing of its folder, as the host of
// `repository` gives it. Its sha is the commit that `repository` pins.
const submoduleEntry = (repository: string, path: string, commit: string) => ({
  name: path.split('/').pop(),
  path,
  sha: commit,
  ...(repository.startsWith('https://github.com/')
    ? { type: 'file', download_url: null }
    : { type: 'submodule' }),
});

// Replaces fetch with a server of the repositories on their branch main, of
// `master` on their branch master, and of `commits` at the commit that names
// them, that answers as GitHub does, and as the API of Forgejo does on any
// other host. `pins` lists, by the address of a repository, the commit that it
// pins for each submodule path. `answers` replaces the answer to the request
// for an address. Returns the address of each request, in order.
const serveRepositories = (
  main: Repositories,
  {
    master = {},
    commits = {},
    pins = {},
    answers = {},
  }: {
    master?: Repositories;
    commits?: Record<string, Repositories>;
    pins?: Record<string, Record<string, string>>;
    answers?: Record<string, () => Response>;
  } = {}
) => {
  const requests: string[] = [];
  const answer = (
    repository: string,
    kind: string,
    path: string,
    ref: string | null
  ) => {
    const branch =
      ref === 'main'
        ? main
        : ref === 'master'
          ? master
          : (commits[ref ?? ''] ?? {});
    const files = branch[repository];
    if (!files) return notFound();
    if (kind === 'raw') {
      return path in files ? new Response(files[path]) : notFound();
    }
    const submodules = Object.entries(pins[repository] ?? {})
      .filter(([submodulePath]) => {
        const folder = submodulePath.includes('/')
          ? submodulePath.slice(0, submodulePath.lastIndexOf('/'))
          : '';
        return folder === path;
      })
      .map(([submodulePath, commit]) =>
        submoduleEntry(repository, submodulePath, commit)
      );
    const items = [...listFolder(files, path), ...submodules];
    return items.length ? new Response(JSON.stringify(items)) : notFound();
  };
  vi.stubGlobal('fetch', async (address: string) => {
    requests.push(address);
    if (address in answers) return answers[address]();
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

// A keyboard with a footprint, an outline, a template, and one submodule
// `shared` below `folder`, whose URL is `submoduleUrl`.
const keyboard = (submoduleUrl: string, folder = 'footprints') => ({
  'config.yaml': 'points: {}',
  'footprints/switch.js': 'switch footprint',
  'outlines/plate.svg': 'plate outline',
  'templates/case.js': 'case template',
  '.gitmodules': `[submodule "${folder}/shared"]\n\tpath = ${folder}/shared\n\turl = ${submoduleUrl}\n`,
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
    expect(provider).not.toBeNull();
    expect(provider).toBe(gitProviderRegistry.resolveHostname('github.com'));
  });

  it('should resolve simple owner/repo paths to GitHubProvider by default', () => {
    const url = 'ceoloide/ergogen-gui';
    const provider = gitProviderRegistry.resolve(url);
    expect(provider).not.toBeNull();
    expect(provider).toBe(gitProviderRegistry.resolveHostname('github.com'));
  });

  it('should resolve codeberg.org URLs to CodebergProvider', () => {
    const url = 'https://codeberg.org/ceoloide/ergogen-gui';
    const provider = gitProviderRegistry.resolve(url);
    expect(provider).not.toBeNull();
    expect(provider).toBe(gitProviderRegistry.resolveHostname('codeberg.org'));
    expect(
      gitProviderRegistry.resolve('https://github.com/ceoloide/ergogen-gui')
    ).not.toBe(provider);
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
      expect(provider).not.toBeNull();
      expect(gitProviderRegistry.resolve('https://git.example/o/r')).toBe(
        provider
      );
      expect(
        gitProviderRegistry.resolve('https://github.com/owner/repo')
      ).not.toBe(provider);
      expect(
        gitProviderRegistry.resolve('https://codeberg.org/owner/repo')
      ).not.toBe(provider);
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
});

// The address of the user `owner` on each host, and the origins that serve
// the files of their repositories.
const parents = {
  GitHub: {
    owner: 'https://github.com/owner',
    origins: ['https://api.github.com', 'https://raw.githubusercontent.com'],
  },
  Codeberg: {
    owner: 'https://codeberg.org/owner',
    origins: ['https://codeberg.org'],
  },
  Forgejo: { owner: `${forgejoHost}/owner`, origins: [forgejoHost] },
};
type Parent = keyof typeof parents;
const requestsToOtherHosts = (requests: string[], parent: Parent) =>
  requests.filter(
    (address) => !parents[parent].origins.includes(new URL(address).origin)
  );

describe('a submodule with a relative or unknown URL', () => {
  let warn: MockInstance<typeof console.warn>;
  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each<Parent>(['GitHub', 'Forgejo', 'Codeberg'])(
    'reads ../shared.git beside a repository on %s from that host',
    async (parent) => {
      // Arrange
      const owner = parents[parent].owner;
      const requests = serveRepositories({
        [`${owner}/keyboard`]: keyboard('../shared.git'),
        [`${owner}/shared`]: shared,
      });

      // Act
      const bundle = await fetchConfigFromUrl(`${owner}/keyboard`);

      // Assert
      expect(requestsToOtherHosts(requests, parent)).toEqual([]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
      expect(warn).not.toHaveBeenCalled();
    }
  );

  it.each([
    ['../shared.git', 'keyboard', 'owner/shared'],
    ['../shared', 'keyboard', 'owner/shared'],
    ['../shared/', 'keyboard', 'owner/shared'],
    ['../shared.git/', 'keyboard', 'owner/shared'],
    ['./../shared.git', 'keyboard', 'owner/shared'],
    ['../../other/shared', 'keyboard', 'other/shared'],
    ['../../other/shared.git', 'keyboard', 'other/shared'],
    ['../shared.git', 'keyboard.git', 'owner/shared'],
    ['../shared.git', 'keyboard/', 'owner/shared'],
    ['../shared.git', 'keyboard.git/', 'owner/shared'],
    ['../shared.git', 'keyboard/src/branch/main/config.yaml', 'owner/shared'],
  ])(
    'reads %s beside the link %s from %s on the same host',
    async (url, link, sibling) => {
      // Arrange
      const requests = serveRepositories({
        [`${forgejoHost}/owner/keyboard`]: keyboard(url),
        [`${forgejoHost}/${sibling}`]: shared,
      });

      // Act
      const bundle = await fetchConfigFromUrl(`${forgejoHost}/owner/${link}`);

      // Assert
      expect(requestsToOtherHosts(requests, 'Forgejo')).toEqual([]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
    }
  );

  it.each<[string, Parent]>(
    [
      './footprints.git',
      '../../x',
      '../../../../x',
      '..//evil.example/x',
      '../@evil.example/x',
      '../../@evil.example/x',
      '../shared.git?ref=x',
      '../sha%2Fred',
      '../sha\\red',
      '..\\shared.git',
      '../',
      'git@example.com:owner/shared.git',
    ].flatMap((url) => [
      [url, 'GitHub'],
      [url, 'Forgejo'],
    ])
  )(
    'warns about %s beside a repository on %s and reads only that repository',
    async (url, parent) => {
      // Arrange
      const owner = parents[parent].owner;
      const requests = serveRepositories({
        [`${owner}/keyboard`]: keyboard(url),
      });

      // Act
      const bundle = await fetchConfigFromUrl(`${owner}/keyboard`);

      // Assert
      expect(
        requests.filter((address) => !address.includes('/owner/keyboard/'))
      ).toEqual([]);
      expect(requestsToOtherHosts(requests, parent)).toEqual([]);
      expect(bundle.footprints).toEqual([switchFootprint]);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('footprints/shared')
      );
    }
  );
});

// A keyboard with a footprint and, for each name of `submoduleUrls`, a
// submodule `footprints/<name>` whose URL is the value of that name.
const keyboardWithSubmodules = (submoduleUrls: Record<string, string>) => ({
  'config.yaml': 'points: {}',
  'footprints/switch.js': 'switch footprint',
  '.gitmodules': Object.entries(submoduleUrls)
    .map(
      ([name, url]) =>
        `[submodule "footprints/${name}"]\n\tpath = footprints/${name}\n\turl = ${url}\n`
    )
    .join(''),
});
// The repository of the submodule `name`, and the footprint that it loads.
const footprintRepository = (name: string) => ({ 'diode.js': `${name} diode` });
const submoduleFootprint = (name: string) => ({
  name: `${name}/diode`,
  content: `${name} diode`,
});

describe('a submodule with an SSH URL', () => {
  let warn: MockInstance<typeof console.warn>;
  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  // Serves a keyboard on the host of `parent` whose submodules `first`,
  // `second`, and `third` have the URLs `urls`, and the repository of each
  // submodule beside it.
  const serveKeyboard = (parent: Parent, urls: Record<string, string>) => {
    const owner = parents[parent].owner;
    return serveRepositories({
      [`${owner}/keyboard`]: keyboardWithSubmodules(urls),
      [`${owner}/first`]: footprintRepository('first'),
      [`${owner}/second`]: footprintRepository('second'),
      [`${owner}/third`]: footprintRepository('third'),
    });
  };
  const hostOf = (parent: Parent) => new URL(parents[parent].owner).host;

  it.each<Parent>(['GitHub', 'Codeberg', 'Forgejo'])(
    'reads two SSH submodules and an HTTPS submodule beside a repository on %s from that host over HTTPS',
    async (parent) => {
      // Arrange
      const host = hostOf(parent);
      const requests = serveKeyboard(parent, {
        first: `git@${host}:owner/first.git`,
        second: `ssh://git@${host}/owner/second.git`,
        third: `${parents[parent].owner}/third.git`,
      });

      // Act
      const bundle = await fetchConfigFromUrl(
        `${parents[parent].owner}/keyboard`
      );

      // Assert
      expect(bundle.footprints).toEqual([
        switchFootprint,
        submoduleFootprint('first'),
        submoduleFootprint('second'),
        submoduleFootprint('third'),
      ]);
      expect(requestsToOtherHosts(requests, parent)).toEqual([]);
      expect(warn).not.toHaveBeenCalled();
    }
  );

  // URLs that name no repository that the app can read, beside a repository
  // on `host`.
  const unreadableUrls = (host: string) => [
    `git@${host}:/owner/first.git`,
    `git@${host}:owner/group/first.git`,
    `ssh://git@${host}/owner/group/first.git`,
    `git@${host}:owner`,
    `git@${host}:owner/.git`,
    `ssh://git@${host}//first.git`,
    `${host}:owner/first.git`,
    `ssh://git:secret@${host}/owner/first.git`,
    `git@${host}:own%20er/first.git`,
    `https://user:secret@${host}/owner`,
    'git@example.org:owner/first.git',
    'git@example.org:owner/github.com.git',
  ];

  it.each<[string, Parent]>(
    (['GitHub', 'Codeberg', 'Forgejo'] as const).flatMap((parent) =>
      unreadableUrls(hostOf(parent)).map((url): [string, Parent] => [
        url,
        parent,
      ])
    )
  )(
    'skips a first submodule with the URL %s beside a repository on %s with one warning and reads the two after it',
    async (url, parent) => {
      // Arrange
      const host = hostOf(parent);
      const requests = serveKeyboard(parent, {
        first: url,
        second: `ssh://git@${host}/owner/second.git`,
        third: `${parents[parent].owner}/third.git`,
      });

      // Act
      const bundle = await fetchConfigFromUrl(
        `${parents[parent].owner}/keyboard`
      );

      // Assert
      expect(bundle.footprints).toEqual([
        switchFootprint,
        submoduleFootprint('second'),
        submoduleFootprint('third'),
      ]);
      expect(requests.filter((address) => address.includes('first'))).toEqual(
        []
      );
      expect(warn).toHaveBeenCalledOnce();
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('footprints/first')
      );
      expect(String(warn.mock.calls)).not.toContain('secret');
    }
  );

  // The requests that read the submodule `owner/shared` from GitHub, and from
  // the API of Forgejo at `origin`.
  const githubReads = [
    'https://api.github.com/repos/owner/shared/contents/?ref=main',
    'https://raw.githubusercontent.com/owner/shared/main/diode.js',
  ];
  const forgejoReads = (origin: string) => [
    `${origin}/api/v1/repos/owner/shared/contents?ref=main`,
    `${origin}/api/v1/repos/owner/shared/raw/diode.js?ref=main`,
  ];

  it.each([
    {
      url: 'git@codeberg.org:github.com/shared.git',
      parent: 'https://github.com/owner/keyboard',
      repository: 'https://codeberg.org/github.com/shared',
      reads: [
        'https://codeberg.org/api/v1/repos/github.com/shared/contents?ref=main',
        'https://codeberg.org/api/v1/repos/github.com/shared/raw/diode.js?ref=main',
      ],
    },
    {
      url: 'git@GitHub.COM:owner/shared.git',
      parent: `${forgejoHost}/owner/keyboard`,
      repository: 'https://github.com/owner/shared',
      reads: githubReads,
    },
    {
      url: 'ssh://git@CODEBERG.org/owner/shared.git',
      parent: 'https://github.com/owner/keyboard',
      repository: 'https://codeberg.org/owner/shared',
      reads: forgejoReads('https://codeberg.org'),
    },
    {
      url: 'git@FORGEJO.test:owner/shared.git',
      parent: `${forgejoHost}/owner/keyboard`,
      repository: `${forgejoHost}/owner/shared`,
      reads: forgejoReads(forgejoHost),
    },
    {
      url: 'ssh://git@forgejo.test:2222/owner/shared.git',
      parent: `${forgejoHost}/owner/keyboard`,
      repository: `${forgejoHost}/owner/shared`,
      reads: forgejoReads(forgejoHost),
    },
    {
      url: 'ssh://git@forgejo.test:2222/owner/shared.git',
      parent: 'https://forgejo.test:3000/owner/keyboard',
      repository: 'https://forgejo.test:3000/owner/shared',
      reads: forgejoReads('https://forgejo.test:3000'),
    },
    {
      url: 'ssh://git@github.com:22/owner/shared.git',
      parent: 'https://codeberg.org/owner/keyboard',
      repository: 'https://github.com/owner/shared',
      reads: githubReads,
    },
    {
      url: 'forgejo@forgejo.test:owner/shared.git',
      parent: `${forgejoHost}/owner/keyboard`,
      repository: `${forgejoHost}/owner/shared`,
      reads: forgejoReads(forgejoHost),
    },
    {
      url: 'git@github.com:owner/shared',
      parent: 'https://codeberg.org/owner/keyboard',
      repository: 'https://github.com/owner/shared',
      reads: githubReads,
    },
    {
      url: 'git@github.com:owner/shared.git/',
      parent: 'https://codeberg.org/owner/keyboard',
      repository: 'https://github.com/owner/shared',
      reads: githubReads,
    },
    {
      url: 'ssh://git@codeberg.org/owner/shared/',
      parent: 'https://github.com/owner/keyboard',
      repository: 'https://codeberg.org/owner/shared',
      reads: forgejoReads('https://codeberg.org'),
    },
  ])(
    'reads $url beside $parent with these requests',
    async ({ url, parent, repository, reads }) => {
      // Arrange
      const requests = serveRepositories({
        [parent]: keyboard(url),
        [repository]: shared,
      });

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      const gitmodules = requests.findIndex((address) =>
        address.includes('.gitmodules')
      );
      expect(requests.slice(gitmodules + 1)).toEqual(reads);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
      expect(warn).not.toHaveBeenCalled();
    }
  );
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

describe('the files of a submodule', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['GitHub', 'https://github.com'],
    ['Forgejo', forgejoHost],
  ])(
    'on %s are .js and .svg below outlines, and .js alone below footprints and templates',
    async (_name, host) => {
      // Arrange
      const folders = ['footprints', 'outlines', 'templates'];
      serveRepositories({
        [`${host}/owner/keyboard`]: {
          'config.yaml': 'points: {}',
          'outlines/plate.svg': 'plate outline',
          '.gitmodules': folders
            .map(
              (folder) =>
                `[submodule "${folder}/shared"]\n\tpath = ${folder}/shared\n\turl = ${host}/owner/${folder}.git\n`
            )
            .join(''),
        },
        [`${host}/owner/footprints`]: {
          'diode.js': 'diode footprint',
          'diode.svg': 'diode drawing',
        },
        [`${host}/owner/outlines`]: {
          'bracket.js': 'bracket outline',
          'frame.svg': 'frame outline',
        },
        [`${host}/owner/templates`]: {
          'lid.js': 'lid template',
          'lid.svg': 'lid drawing',
        },
      });

      // Act
      const bundle = await fetchConfigFromUrl(`${host}/owner/keyboard`);

      // Assert
      expect(bundle.outlines).toEqual([
        plateOutline,
        { name: 'shared/bracket', content: 'bracket outline' },
        { name: 'shared/frame', content: 'frame outline' },
      ]);
      expect(bundle.footprints).toEqual([sharedFootprint]);
      expect(bundle.templates).toEqual([
        { name: 'shared/lid', content: 'lid template' },
      ]);
    }
  );
});

describe('the host of a link', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each(
    ['github.com', 'codeberg.org'].flatMap((name) => [
      [
        `https://git.example/owner/${name}-keyboard`,
        `https://git.example/owner/${name}-keyboard`,
      ],
      [
        `https://git.example/${name}/keyboard`,
        `https://git.example/${name}/keyboard`,
      ],
      [
        `https://${name}.git.example/owner/keyboard`,
        `https://${name}.git.example/owner/keyboard`,
      ],
      [
        `https://git.example/owner/keyboard?from=${name}`,
        'https://git.example/owner/keyboard',
      ],
      [
        `https://${name}@git.example/owner/keyboard`,
        'https://git.example/owner/keyboard',
      ],
    ])
  )('%s reads every file from %s', async (link, repository) => {
    // Arrange
    const { origin, pathname } = new URL(repository);
    const owner = pathname.split('/')[1];
    const requests = serveRepositories({
      [repository]: keyboard('../shared.git'),
      [`${origin}/${owner}/shared`]: shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(link);

    // Assert
    expect(
      requests.filter((address) => new URL(address).origin !== origin)
    ).toEqual([]);
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
  });

  it.each<[string, Parent]>([
    ['https://github.com/owner/keyboard', 'GitHub'],
    ['http://github.com/owner/keyboard', 'GitHub'],
    ['github.com/owner/keyboard', 'GitHub'],
    ['https://www.github.com/owner/keyboard', 'GitHub'],
    ['https://GitHub.com/owner/keyboard', 'GitHub'],
    ['https://github.com/owner/keyboard/', 'GitHub'],
    ['https://github.com/owner/keyboard.git', 'GitHub'],
    ['https://github.com/owner/keyboard/tree/main', 'GitHub'],
    ['https://github.com/owner/keyboard/blob/main/config.yaml', 'GitHub'],
    ['owner/keyboard', 'GitHub'],
    ['https://codeberg.org/owner/keyboard', 'Codeberg'],
    ['http://codeberg.org/owner/keyboard', 'Codeberg'],
    ['codeberg.org/owner/keyboard', 'Codeberg'],
    ['https://www.codeberg.org/owner/keyboard', 'Codeberg'],
    ['https://Codeberg.org/owner/keyboard', 'Codeberg'],
    ['https://codeberg.org/owner/keyboard.git/', 'Codeberg'],
    ['https://codeberg.org/owner/keyboard/src/branch/main', 'Codeberg'],
    [
      'https://codeberg.org/owner/keyboard/src/branch/main/config.yaml',
      'Codeberg',
    ],
  ])('%s reads every file from %s', async (link, parent) => {
    // Arrange
    const owner = parents[parent].owner;
    const requests = serveRepositories({
      [`${owner}/keyboard`]: keyboard('../shared.git'),
      [`${owner}/shared`]: shared,
    });

    // Act
    const bundle = await fetchConfigFromUrl(link);

    // Assert
    expect(requestsToOtherHosts(requests, parent)).toEqual([]);
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
  });

  it.each([
    'https://reader:secret@git.example/owner/keyboard',
    'reader:secret@git.example/owner/keyboard',
  ])('prints neither the user name nor the password of %s', async (link) => {
    // Arrange
    const consoleMethods = ['log', 'info', 'warn', 'error'] as const;
    const printers = consoleMethods.map((method) =>
      vi.spyOn(console, method).mockImplementation(() => {})
    );
    serveRepositories({
      'https://git.example/owner/keyboard': keyboard(
        'https://reader:secret@git.example/owner/missing.git'
      ),
    });

    // Act
    const failure = await fetchConfigFromUrl(link).then(
      () => '',
      (error: Error) => error.message
    );

    // Assert
    const printed = printers.flatMap((printer) => printer.mock.calls.flat());
    expect([failure, ...printed].join('\n')).not.toMatch(/reader|secret/);
  });
});

describe('the branch of a submodule', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const hosts = {
    GitHub: 'https://github.com',
    Codeberg: 'https://codeberg.org',
    Forgejo: forgejoHost,
  };
  type Host = keyof typeof hosts;

  // The request that lists the root of the submodule `shared` on main.
  const mainListing: Record<Host, string> = {
    GitHub: 'https://api.github.com/repos/owner/shared/contents/?ref=main',
    Codeberg:
      'https://codeberg.org/api/v1/repos/owner/shared/contents?ref=main',
    Forgejo: `${forgejoHost}/api/v1/repos/owner/shared/contents?ref=main`,
  };
  // The requests that read `shared` from master after main answered 404.
  const masterReads: Record<Host, string[]> = {
    GitHub: [
      mainListing.GitHub,
      'https://api.github.com/repos/owner/shared/contents/?ref=master',
      'https://raw.githubusercontent.com/owner/shared/master/diode.js',
    ],
    Codeberg: [
      mainListing.Codeberg,
      'https://codeberg.org/api/v1/repos/owner/shared/contents?ref=master',
      'https://codeberg.org/api/v1/repos/owner/shared/raw/diode.js?ref=master',
    ],
    Forgejo: [
      mainListing.Forgejo,
      `${forgejoHost}/api/v1/repos/owner/shared/contents?ref=master`,
      `${forgejoHost}/api/v1/repos/owner/shared/raw/diode.js?ref=master`,
    ],
  };
  const sharedRequests = (requests: string[]) =>
    requests.filter((address) => address.includes('/owner/shared/'));

  it.each<[Host, Host]>([
    ['GitHub', 'GitHub'],
    ['Codeberg', 'Codeberg'],
    ['Forgejo', 'Forgejo'],
    ['GitHub', 'Forgejo'],
    ['Forgejo', 'GitHub'],
  ])(
    'is master for a submodule on %s without main, under a parent on %s',
    async (submoduleHost, parentHost) => {
      // Arrange
      const parent = `${hosts[parentHost]}/owner/keyboard`;
      const submodule = `${hosts[submoduleHost]}/owner/shared`;
      const requests = serveRepositories(
        { [parent]: keyboard(`${submodule}.git`) },
        { master: { [submodule]: shared } }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual(masterReads[submoduleHost]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
    }
  );

  it.each<Host>(['GitHub', 'Codeberg', 'Forgejo'])(
    'is master for a submodule with a relative URL on %s without main',
    async (host) => {
      // Arrange
      const requests = serveRepositories(
        { [`${hosts[host]}/owner/keyboard`]: keyboard('../shared.git') },
        { master: { [`${hosts[host]}/owner/shared`]: shared } }
      );

      // Act
      const bundle = await fetchConfigFromUrl(`${hosts[host]}/owner/keyboard`);

      // Assert
      expect(sharedRequests(requests)).toEqual(masterReads[host]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
    }
  );

  it.each([
    ['outlines', plateOutline],
    ['templates', caseTemplate],
  ] as const)(
    'is master for a submodule below %s without main',
    async (folder, ownInjection) => {
      // Arrange
      const requests = serveRepositories(
        {
          'https://github.com/owner/keyboard': keyboard(
            'https://github.com/owner/shared.git',
            folder
          ),
        },
        { master: { 'https://github.com/owner/shared': shared } }
      );

      // Act
      const bundle = await fetchConfigFromUrl(
        'https://github.com/owner/keyboard'
      );

      // Assert
      expect(sharedRequests(requests)).toEqual(masterReads.GitHub);
      expect(bundle[folder]).toEqual([ownInjection, sharedFootprint]);
    }
  );

  it.each<Host>(['GitHub', 'Codeberg', 'Forgejo'])(
    'stays main for a submodule on %s whose main has no footprints',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: { 'README.md': 'shared footprints' },
        },
        { master: { [submodule]: shared } }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([mainListing[host]]);
      expect(bundle.footprints).toEqual([switchFootprint]);
    }
  );

  it('stays main for a parent whose main has no footprints folder', async () => {
    // Arrange
    const requests = serveRepositories(
      { 'https://github.com/owner/keyboard': { 'config.yaml': 'points: {}' } },
      {
        master: {
          'https://github.com/owner/keyboard': keyboard(
            'https://github.com/owner/shared.git'
          ),
        },
      }
    );

    // Act
    const bundle = await fetchConfigFromUrl(
      'https://github.com/owner/keyboard'
    );

    // Assert
    expect(requests.filter((address) => address.includes('master'))).toEqual(
      []
    );
    expect(bundle.footprints).toEqual([]);
  });

  it('stops the load at a rate limit on main, with no request after it', async () => {
    // Arrange
    const requests = serveRepositories(
      {
        'https://github.com/owner/keyboard': keyboard(
          'https://github.com/owner/shared.git'
        ),
      },
      {
        master: { 'https://github.com/owner/shared': shared },
        answers: {
          [mainListing.GitHub]: () =>
            new Response('API rate limit exceeded', {
              status: 403,
              headers: {
                'X-RateLimit-Limit': '60',
                'X-RateLimit-Remaining': '0',
              },
            }),
        },
      }
    );

    // Act
    const load = fetchConfigFromUrl('https://github.com/owner/keyboard');

    // Assert
    await expect(load).rejects.toBeInstanceOf(RateLimitError);
    expect(requests.at(-1)).toBe(mainListing.GitHub);
    expect(sharedRequests(requests)).toEqual([mainListing.GitHub]);
  });

  it('stays main for a submodule whose main fails with a server error', async () => {
    // Arrange
    const requests = serveRepositories(
      {
        'https://github.com/owner/keyboard': keyboard(
          'https://github.com/owner/shared.git'
        ),
      },
      {
        master: { 'https://github.com/owner/shared': shared },
        answers: {
          [mainListing.GitHub]: () =>
            new Response('Server Error', { status: 500 }),
        },
      }
    );

    // Act
    const bundle = await fetchConfigFromUrl(
      'https://github.com/owner/keyboard'
    );

    // Assert
    expect(sharedRequests(requests)).toEqual([mainListing.GitHub]);
    expect(bundle.footprints).toEqual([switchFootprint]);
  });
});

describe('the commit that a repository pins for a submodule', () => {
  let log: MockInstance<typeof console.log>;
  let warn: MockInstance<typeof console.warn>;
  beforeEach(() => {
    log = vi.spyOn(console, 'log').mockImplementation(() => {});
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const hosts = {
    GitHub: 'https://github.com',
    Codeberg: 'https://codeberg.org',
    Forgejo: forgejoHost,
  };
  type Host = keyof typeof hosts;

  const pinned = '9217fe6fda18e09b70784f53fece9e0cdea5573d';
  // The submodule `shared` on main, newer than the commit that is pinned.
  const sharedOnMain = { 'diode.js': 'newer diode footprint' };

  // The requests that list the root of the submodule `shared` at `ref` and
  // read its footprint.
  const sharedReads = (host: Host, ref: string) =>
    ({
      GitHub: [
        `https://api.github.com/repos/owner/shared/contents/?ref=${ref}`,
        `https://raw.githubusercontent.com/owner/shared/${ref}/diode.js`,
      ],
      Codeberg: [
        `https://codeberg.org/api/v1/repos/owner/shared/contents?ref=${ref}`,
        `https://codeberg.org/api/v1/repos/owner/shared/raw/diode.js?ref=${ref}`,
      ],
      Forgejo: [
        `${forgejoHost}/api/v1/repos/owner/shared/contents?ref=${ref}`,
        `${forgejoHost}/api/v1/repos/owner/shared/raw/diode.js?ref=${ref}`,
      ],
    })[host];
  const sharedRequests = (requests: string[]) =>
    requests.filter((address) => address.includes('/owner/shared/'));

  it.each<[Host, Host]>([
    ['GitHub', 'GitHub'],
    ['Codeberg', 'Codeberg'],
    ['Forgejo', 'Forgejo'],
    ['GitHub', 'Forgejo'],
    ['Forgejo', 'GitHub'],
  ])(
    'reads a submodule on %s, under a parent on %s, at that commit',
    async (submoduleHost, parentHost) => {
      // Arrange
      const parent = `${hosts[parentHost]}/owner/keyboard`;
      const submodule = `${hosts[submoduleHost]}/owner/shared`;
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: sharedOnMain,
        },
        {
          commits: { [pinned]: { [submodule]: shared } },
          pins: { [parent]: { 'footprints/shared': pinned } },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual(
        sharedReads(submoduleHost, pinned)
      );
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
      expect(warn).not.toHaveBeenCalled();
      expect(log).toHaveBeenCalledWith(
        `[GitHub] Read submodule footprints/shared at its pinned commit ${pinned}`
      );
    }
  );

  it.each([
    ['outlines', plateOutline],
    ['templates', caseTemplate],
  ] as const)(
    'reads a submodule below %s at that commit',
    async (folder, ownInjection) => {
      // Arrange
      const submodule = 'https://github.com/owner/shared';
      serveRepositories(
        {
          'https://github.com/owner/keyboard': keyboard(
            `${submodule}.git`,
            folder
          ),
          [submodule]: sharedOnMain,
        },
        {
          commits: { [pinned]: { [submodule]: shared } },
          pins: {
            'https://github.com/owner/keyboard': {
              [`${folder}/shared`]: pinned,
            },
          },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(
        'https://github.com/owner/keyboard'
      );

      // Assert
      expect(bundle[folder]).toEqual([ownInjection, sharedFootprint]);
    }
  );

  it('reads a submodule at that commit for a link to config.yaml', async () => {
    // Arrange
    const submodule = `${forgejoHost}/owner/shared`;
    const requests = serveRepositories(
      {
        [`${forgejoHost}/owner/keyboard`]: keyboard(`${submodule}.git`),
        [submodule]: sharedOnMain,
      },
      {
        commits: { [pinned]: { [submodule]: shared } },
        pins: {
          [`${forgejoHost}/owner/keyboard`]: { 'footprints/shared': pinned },
        },
      }
    );

    // Act
    const bundle = await fetchConfigFromUrl(
      `${forgejoHost}/owner/keyboard/src/branch/main/config.yaml`
    );

    // Assert
    expect(sharedRequests(requests)).toEqual(sharedReads('Forgejo', pinned));
    expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
  });

  it.each<Host>(['GitHub', 'Forgejo'])(
    'reads main, and says so, when the listing on %s gives no commit',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const requests = serveRepositories({
        [parent]: keyboard(`${submodule}.git`),
        [submodule]: sharedOnMain,
      });

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual(sharedReads(host, 'main'));
      expect(bundle.footprints).toEqual([
        switchFootprint,
        { name: 'shared/diode', content: 'newer diode footprint' },
      ]);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining('gives no pinned commit')
      );
    }
  );

  it.each<Host>(['GitHub', 'Forgejo'])(
    'reads main, and says so, when the submodule on %s lacks that commit',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: sharedOnMain,
        },
        { pins: { [parent]: { 'footprints/shared': pinned } } }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([
        sharedReads(host, pinned)[0],
        ...sharedReads(host, 'main'),
      ]);
      expect(bundle.footprints).toEqual([
        switchFootprint,
        { name: 'shared/diode', content: 'newer diode footprint' },
      ]);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining(`has no commit ${pinned}`)
      );
    }
  );

  // Answers of a host whose read at a commit fails for another reason than a
  // missing commit.
  const failures: Record<string, () => Response> = {
    '400': () => new Response('Bad Request', { status: 400 }),
    '403': () => new Response('Forbidden', { status: 403 }),
    '422': () => new Response('Unprocessable Entity', { status: 422 }),
    '500': () => new Response('Internal Server Error', { status: 500 }),
    'a network error': () => {
      throw new TypeError('Failed to fetch');
    },
  };
  const newerSharedFootprint = {
    name: 'shared/diode',
    content: 'newer diode footprint',
  };

  it.each(
    (['GitHub', 'Codeberg', 'Forgejo'] as const).flatMap((host) =>
      Object.keys(failures).map((failure) => [host, failure] as const)
    )
  )(
    'reads main, and says so, when the listing on %s at that commit fails with %s',
    async (host, failure) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const [pinnedListing] = sharedReads(host, pinned);
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: sharedOnMain,
        },
        {
          commits: { [pinned]: { [submodule]: shared } },
          pins: { [parent]: { 'footprints/shared': pinned } },
          answers: { [pinnedListing]: failures[failure] },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([
        pinnedListing,
        ...sharedReads(host, 'main'),
      ]);
      expect(bundle.footprints).toEqual([
        switchFootprint,
        newerSharedFootprint,
      ]);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining(
          'Read submodule footprints/shared from its branch main'
        )
      );
    }
  );

  it.each<Host>(['GitHub', 'Forgejo'])(
    'reads master when the listing on %s at that commit fails and main is missing',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const [pinnedListing] = sharedReads(host, pinned);
      const requests = serveRepositories(
        { [parent]: keyboard(`${submodule}.git`) },
        {
          master: { [submodule]: sharedOnMain },
          commits: { [pinned]: { [submodule]: shared } },
          pins: { [parent]: { 'footprints/shared': pinned } },
          answers: { [pinnedListing]: failures['500'] },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([
        pinnedListing,
        sharedReads(host, 'main')[0],
        ...sharedReads(host, 'master'),
      ]);
      expect(bundle.footprints).toEqual([
        switchFootprint,
        newerSharedFootprint,
      ]);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining(
          'Read submodule footprints/shared from its branch master'
        )
      );
    }
  );

  it.each<Host>(['GitHub', 'Codeberg', 'Forgejo'])(
    'reads main, and says so, when no file on %s loads at that commit',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const [pinnedListing, pinnedFile] = sharedReads(host, pinned);
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: sharedOnMain,
        },
        {
          commits: { [pinned]: { [submodule]: shared } },
          pins: { [parent]: { 'footprints/shared': pinned } },
          answers: { [pinnedFile]: failures['500'] },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([
        pinnedListing,
        pinnedFile,
        ...sharedReads(host, 'main'),
      ]);
      expect(bundle.footprints).toEqual([
        switchFootprint,
        newerSharedFootprint,
      ]);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining(
          'Read submodule footprints/shared from its branch main'
        )
      );
    }
  );

  it.each<Host>(['GitHub', 'Forgejo'])(
    'keeps the files on %s that load at that commit, and reads no branch',
    async (host) => {
      // Arrange
      const parent = `${hosts[host]}/owner/keyboard`;
      const submodule = `${hosts[host]}/owner/shared`;
      const [pinnedListing, pinnedDiode] = sharedReads(host, pinned);
      const pinnedLed = pinnedDiode.replace('diode.js', 'led.js');
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: { ...sharedOnMain, 'led.js': 'newer led footprint' },
        },
        {
          commits: {
            [pinned]: { [submodule]: { ...shared, 'led.js': 'led footprint' } },
          },
          pins: { [parent]: { 'footprints/shared': pinned } },
          answers: { [pinnedLed]: failures['500'] },
        }
      );

      // Act
      const bundle = await fetchConfigFromUrl(parent);

      // Assert
      expect(sharedRequests(requests)).toEqual([
        pinnedListing,
        pinnedDiode,
        pinnedLed,
      ]);
      expect(bundle.footprints).toEqual([switchFootprint, sharedFootprint]);
      expect(log).toHaveBeenCalledWith(
        `[GitHub] Read submodule footprints/shared at its pinned commit ${pinned}`
      );
    }
  );

  it.each([
    [
      'listing',
      0,
      () =>
        new Response('API rate limit exceeded', {
          status: 403,
          headers: { 'X-RateLimit-Limit': '60', 'X-RateLimit-Remaining': '0' },
        }),
    ],
    ['file', 1, () => new Response('Too Many Requests', { status: 429 })],
  ] as const)(
    'stops the load at a rate limit on the %s at that commit, with no request after it',
    async (_read, index, answer) => {
      // Arrange
      const parent = 'https://github.com/owner/keyboard';
      const submodule = 'https://github.com/owner/shared';
      const pinnedReads = sharedReads('GitHub', pinned);
      const requests = serveRepositories(
        {
          [parent]: keyboard(`${submodule}.git`),
          [submodule]: sharedOnMain,
        },
        {
          commits: { [pinned]: { [submodule]: shared } },
          pins: { [parent]: { 'footprints/shared': pinned } },
          answers: { [pinnedReads[index]]: answer },
        }
      );

      // Act
      const load = fetchConfigFromUrl(parent);

      // Assert
      await expect(load).rejects.toBeInstanceOf(RateLimitError);
      expect(requests.at(-1)).toBe(pinnedReads[index]);
      expect(sharedRequests(requests)).toEqual(pinnedReads.slice(0, index + 1));
    }
  );
});

describe('a rate limit of the host', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  const parents = {
    Codeberg: 'https://codeberg.org/owner/keyboard',
    Forgejo: `${forgejoHost}/owner/keyboard`,
    GitHub: 'https://github.com/owner/keyboard',
  };
  type Host = keyof typeof parents;

  const pinned = '9217fe6fda18e09b70784f53fece9e0cdea5573d';
  const codeberg = 'https://codeberg.org/api/v1/repos/owner';
  const forgejo = `${forgejoHost}/api/v1/repos/owner`;
  const githubApi = 'https://api.github.com/repos/owner';
  const githubRaw = 'https://raw.githubusercontent.com/owner';

  // Serves the repository `keyboard` on `host`, with the submodule `shared`
  // pinned to a commit, and answers `limited` with `answer`.
  const serveKeyboard = (
    host: Host,
    limited: string,
    answer: () => Response
  ) => {
    const parent = parents[host];
    const submodule = parent.replace('keyboard', 'shared');
    return serveRepositories(
      { [parent]: keyboard(`${submodule}.git`), [submodule]: shared },
      {
        commits: { [pinned]: { [submodule]: shared } },
        pins: { [parent]: { 'footprints/shared': pinned } },
        answers: { [limited]: answer },
      }
    );
  };
  const tooManyRequests = (headers: Record<string, string> = {}) =>
    new Response('Too Many Requests', { status: 429, headers });

  // Each read that a host can limit, and the name of the host that the
  // message gives. raw.githubusercontent.com keeps the message that it gave
  // before, which names GitHub.
  it.each<[Host, string, string, string]>([
    [
      'Codeberg',
      'the listing of the footprints folder',
      `${codeberg}/keyboard/contents/footprints?ref=main`,
      'codeberg.org',
    ],
    [
      'Codeberg',
      'the raw config file',
      `${codeberg}/keyboard/raw/config.yaml?ref=main`,
      'codeberg.org',
    ],
    [
      'Codeberg',
      'a raw footprint file',
      `${codeberg}/keyboard/raw/footprints/switch.js?ref=main`,
      'codeberg.org',
    ],
    [
      'Codeberg',
      'the read of a submodule',
      `${codeberg}/shared/contents?ref=${pinned}`,
      'codeberg.org',
    ],
    [
      'Forgejo',
      'the listing of the footprints folder',
      `${forgejo}/keyboard/contents/footprints?ref=main`,
      'forgejo.test',
    ],
    [
      'Forgejo',
      'the raw config file',
      `${forgejo}/keyboard/raw/config.yaml?ref=main`,
      'forgejo.test',
    ],
    [
      'Forgejo',
      'a raw footprint file',
      `${forgejo}/keyboard/raw/footprints/switch.js?ref=main`,
      'forgejo.test',
    ],
    [
      'Forgejo',
      'the read of a submodule',
      `${forgejo}/shared/contents?ref=${pinned}`,
      'forgejo.test',
    ],
    [
      'GitHub',
      'the listing of the footprints folder',
      `${githubApi}/keyboard/contents/footprints?ref=main`,
      'api.github.com',
    ],
    [
      'GitHub',
      'the raw config file',
      `${githubRaw}/keyboard/main/config.yaml`,
      'GitHub',
    ],
    [
      'GitHub',
      'a raw footprint file',
      `${githubRaw}/keyboard/main/footprints/switch.js`,
      'GitHub',
    ],
    [
      'GitHub',
      'the read of a submodule',
      `${githubApi}/shared/contents/?ref=${pinned}`,
      'api.github.com',
    ],
  ])(
    'on %s, a 429 on %s stops the load with no request after it, and names the host',
    async (host, _read, limited, hostName) => {
      // Arrange
      const requests = serveKeyboard(host, limited, () => tooManyRequests());

      // Act
      const error = await fetchConfigFromUrl(parents[host]).catch(
        (e: unknown) => e
      );

      // Assert
      expect(error).toBeInstanceOf(RateLimitError);
      expect((error as Error).message).toContain(hostName);
      expect(requests.indexOf(limited)).toBe(requests.length - 1);
    }
  );

  const footprintsListing: Record<Host, string> = {
    Codeberg: `${codeberg}/keyboard/contents/footprints?ref=main`,
    Forgejo: `${forgejo}/keyboard/contents/footprints?ref=main`,
    GitHub: `${githubApi}/keyboard/contents/footprints?ref=main`,
  };
  const limitedHost: Record<Host, string> = {
    Codeberg: 'codeberg.org',
    Forgejo: 'forgejo.test',
    GitHub: 'api.github.com',
  };

  it.each(
    (['Codeberg', 'Forgejo', 'GitHub'] as const).flatMap((host) =>
      [
        ['a number of seconds', '120', 'Please wait 2 minutes'],
        [
          'an HTTP date',
          'Tue, 01 Dec 2026 12:00:45 GMT',
          'Please wait 45 seconds',
        ],
        ['a date that is past', 'Tue, 01 Dec 2026 11:59:00 GMT', 'Please wait'],
        ['a broken value', 'in a while', 'Please wait'],
        ['no value', null, 'Please wait'],
      ].map(([form, value, wait]) => [host, form, value, wait] as const)
    )
  )(
    'on %s, gives the wait of a Retry-After header with %s',
    async (host, _form, value, wait) => {
      // Arrange
      vi.useFakeTimers({
        now: new Date('2026-12-01T12:00:00Z'),
        toFake: ['Date'],
      });
      serveKeyboard(host, footprintsListing[host], () =>
        tooManyRequests(value === null ? {} : { 'Retry-After': value })
      );

      // Act
      const load = fetchConfigFromUrl(parents[host]);

      // Assert
      await expect(load).rejects.toThrow(
        `Too many requests to ${limitedHost[host]}. ${wait} and try again.`
      );
    }
  );

  it.each(
    (['Codeberg', 'Forgejo', 'GitHub'] as const).flatMap((host) =>
      [403, 404, 500].map((status) => [host, status] as const)
    )
  )(
    'on %s, a %i on the listing of the footprints folder skips the folder and is no rate limit',
    async (host, status) => {
      // Arrange
      serveKeyboard(
        host,
        footprintsListing[host],
        () => new Response('Failed', { status })
      );

      // Act
      const bundle = await fetchConfigFromUrl(parents[host]);

      // Assert
      expect(bundle.footprints).toEqual([sharedFootprint]);
      expect(bundle.outlines).toEqual([plateOutline]);
    }
  );
});
