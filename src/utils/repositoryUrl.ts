/** A provider that the user chooses in `Repository provider source`. */
export type RepositoryProvider = 'github' | 'codeberg' | 'forgejo';

const FORGEJO_HOST_REQUIRED_MESSAGE =
  'Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)';

/**
 * Turns the text that names a repository of the provider into the URL to
 * fetch, or into the error to show the user. Text with a scheme, github.com,
 * or codeberg.org is a URL already. GitHub and Codeberg add their host to
 * `owner/repo`. Forgejo and Gitea have no host of their own, so their text
 * must start with one, such as `git.example/owner/repo`.
 */
export function repositoryUrl(
  provider: RepositoryProvider,
  text: string
): { url: string } | { error: string } {
  const trimmed = text.trim();
  if (
    trimmed.includes('://') ||
    trimmed.includes('github.com') ||
    trimmed.includes('codeberg.org')
  ) {
    return { url: trimmed };
  }
  switch (provider) {
    case 'github':
      return { url: `https://github.com/${trimmed}` };
    case 'codeberg':
      return { url: `https://codeberg.org/${trimmed}` };
    case 'forgejo': {
      const segments = trimmed.split('/');
      return segments.length >= 2 && segments[0].includes('.')
        ? { url: `https://${trimmed}` }
        : { error: FORGEJO_HOST_REQUIRED_MESSAGE };
    }
  }
}
