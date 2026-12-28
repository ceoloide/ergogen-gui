// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { repositoryUrl } from './repositoryUrl';

const hostRequired = {
  error:
    'Forgejo/Gitea requires a URL including the host (e.g., host/owner/repo)',
};

describe('repositoryUrl', () => {
  it.each([
    ['github', 'owner/repo', { url: 'https://github.com/owner/repo' }],
    ['codeberg', 'owner/repo', { url: 'https://codeberg.org/owner/repo' }],
    [
      'forgejo',
      'git.example/owner/repo',
      { url: 'https://git.example/owner/repo' },
    ],
    [
      'forgejo',
      ' git.example/owner/repo/ ',
      { url: 'https://git.example/owner/repo/' },
    ],
    [
      'forgejo',
      'http://git.example/owner/repo',
      { url: 'http://git.example/owner/repo' },
    ],
    [
      'github',
      'https://git.example/owner/repo',
      { url: 'https://git.example/owner/repo' },
    ],
    ['forgejo', 'codeberg.org/owner/repo', { url: 'codeberg.org/owner/repo' }],
    ['forgejo', 'owner/repo', hostRequired],
    ['forgejo', 'git.example', hostRequired],
    ['forgejo', ' ', hostRequired],
  ] as const)('reads %s text "%s"', (provider, text, expected) => {
    expect(repositoryUrl(provider, text)).toEqual(expected);
  });
});
