import { vi } from 'vitest';
import type { GitFileItem } from '../src/features/repository/gitProvider';

// The files of each repository on one branch, by the address of the
// repository and then by path.
type Repositories = Record<string, Record<string, string>>;

const notFound = () => new Response('Not Found', { status: 404 });

// The files and folders right below `folder`, as a contents API lists them.
const listFolder = (files: Record<string, string>, folder: string) => {
  const prefix = folder ? `${folder}/` : '';
  const items = new Map<string, GitFileItem>();
  for (const path of Object.keys(files).filter((p) => p.startsWith(prefix))) {
    const [name = '', ...below] = path.slice(prefix.length).split('/');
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
export const serveRepositories = (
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
    const replacement = answers[address];
    if (replacement) return replacement();
    const url = new URL(address);
    const ref = url.searchParams.get('ref');
    if (url.origin === 'https://raw.githubusercontent.com') {
      const [owner, repo, branch, ...path] = url.pathname.slice(1).split('/');
      return answer(
        `https://github.com/${owner}/${repo}`,
        'raw',
        path.join('/'),
        branch ?? null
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
    const [, owner, repo, kind, path] =
      /^\/api\/v1\/repos\/([^/]+)\/([^/]+)\/(raw|contents)\/?(.*)$/.exec(
        url.pathname
      ) ?? [];
    if (kind === undefined || path === undefined) return notFound();
    return answer(`${url.origin}/${owner}/${repo}`, kind, path, ref);
  });
  return requests;
};
