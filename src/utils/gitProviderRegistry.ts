import type { GitProvider } from './gitProviderTypes';

const WEB_SCHEME = /^https?:\/\//i;
const OWNER_AND_REPOSITORY = /^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/;

/**
 * Reads a link to a repository as a URL. A link without a scheme, such as
 * `github.com/owner/repo`, is read as https, and `owner/repo` alone names a
 * repository on GitHub. Throws a TypeError for text that is no URL.
 */
export const parseLink = (link: string): URL => {
  const text = link.trim();
  if (OWNER_AND_REPOSITORY.test(text)) {
    return new URL(`https://github.com/${text}`);
  }
  return new URL(WEB_SCHEME.test(text) ? text : `https://${text}`);
};

// The class of the global registry of providers in `gitProvider.ts`.
export class GitProviderRegistry {
  private providersByHostname = new Map<string, GitProvider>();
  private otherHostsProvider: GitProvider | null = null;

  /**
   * Registers `provider` for the host names `hostnames`, or, with none, for a
   * link with a scheme to any host that no provider is registered for.
   */
  register(provider: GitProvider, hostnames: string[] = []) {
    if (hostnames.length === 0) this.otherHostsProvider = provider;
    for (const hostname of hostnames) {
      this.providersByHostname.set(hostname, provider);
    }
  }

  /** The provider that serves `hostname`, a host name in lower case. */
  resolveHostname(hostname: string): GitProvider | null {
    return this.providersByHostname.get(hostname) ?? null;
  }

  /**
   * The provider registered for the host name that `parseLink` reads from a
   * link to a repository. A link with a scheme to any other host goes to the
   * provider of other hosts, and any other link to none.
   */
  resolve(url: string): GitProvider | null {
    let hostname: string;
    try {
      hostname = parseLink(url).hostname;
    } catch {
      return null;
    }
    return (
      this.resolveHostname(hostname) ??
      (WEB_SCHEME.test(url.trim()) ? this.otherHostsProvider : null)
    );
  }
}
