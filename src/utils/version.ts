import ergogenPkg from 'ergogen/package.json';

export interface VersionInfo {
  label: string;
  url: string;
  displayText: string;
  isCustom: boolean;
  isHash?: boolean;
  isTag?: boolean;
}

/**
 * Gets the Ergogen version label and GitHub URL for display in the UI.
 *
 * @param version The version string from the environment variable.
 * @returns An object containing the formatted label, URL, and metadata.
 */
export const getErgogenVersionInfo = (version?: string): VersionInfo => {
  const defaultVersionLabel = `v${ergogenPkg.version}`;
  const defaultVersion = ergogenPkg.version;

  const repoStr =
    typeof ergogenPkg.repository === 'string'
      ? ergogenPkg.repository
      : typeof ergogenPkg.repository === 'object' &&
          ergogenPkg.repository !== null &&
          'url' in ergogenPkg.repository
        ? (ergogenPkg.repository as { url: string }).url
        : 'https://github.com/ergogen/ergogen';

  const defaultUrl = repoStr.startsWith('github:')
    ? repoStr.replace('github:', 'https://github.com/')
    : repoStr.replace(/^git\+/, '').replace(/\.git$/, '');

  if (!version) {
    return {
      label: defaultVersionLabel,
      url: defaultUrl,
      displayText: defaultVersion,
      isCustom: false,
      isHash: false,
      isTag: false,
    };
  }

  // Handle NPM version (e.g., ergogen@4.2.0)
  if (version.includes('@')) {
    const parts = version.split('@');
    const verPart = parts[1] || version;
    return {
      label: version,
      url: version.startsWith('ergogen@')
        ? `${defaultUrl}/releases/tag/v${verPart}`
        : `https://www.npmjs.com/package/${parts[0]}`,
      displayText: verPart,
      isCustom: true,
      isHash: false,
      isTag: true,
    };
  }

  // Remove "github:" prefix if present for uniform processing
  const cleanVersion = version.startsWith('github:')
    ? version.slice(7)
    : version;

  // Split into repo and branch/ref
  const [repo, branch] = cleanVersion.split('#');
  const isOfficial = repo === 'ergogen/ergogen';
  const baseUrl = `https://github.com/${repo}`;

  if (isOfficial) {
    if (!branch) {
      return {
        label: 'latest',
        url: baseUrl,
        displayText: defaultVersion,
        isCustom: false,
        isHash: false,
        isTag: false,
      };
    }

    // A release tag such as v4.3.0 is the released engine, not a development
    // build, so it gets no custom marker.
    if (/^v\d+\.\d+\.\d+$/.test(branch)) {
      return {
        label: branch,
        url: `${baseUrl}/releases/tag/${branch}`,
        displayText: branch.slice(1),
        isCustom: false,
        isHash: false,
        isTag: true,
      };
    }

    const isHash = branch.length === 40 && /^[0-9a-fA-F]{40}$/.test(branch);
    const displayText = isHash ? defaultVersionLabel : branch;
    const url = isHash
      ? `${baseUrl}/commit/${branch}`
      : `${baseUrl}/tree/${branch}`;

    return {
      label: branch,
      url,
      displayText,
      isCustom: true,
      isHash,
      isTag: !isHash,
    };
  }

  // For custom repos:
  if (!branch) {
    return {
      label: cleanVersion,
      url: baseUrl,
      displayText: defaultVersion,
      isCustom: true,
      isHash: false,
      isTag: false,
    };
  }

  const isHash = branch.length === 40 && /^[0-9a-fA-F]{40}$/.test(branch);
  const displayText = isHash ? defaultVersionLabel : branch;
  const url = isHash
    ? `${baseUrl}/commit/${branch}`
    : `${baseUrl}/tree/${branch}`;

  return {
    label: cleanVersion,
    url,
    displayText,
    isCustom: true,
    isHash,
    isTag: !isHash,
  };
};

/**
 * Resolves the full Ergogen version string in the format github:user/repo#version-tag.
 * If the official ergogen is used, it returns github:ergogen/ergogen#v<version>.
 *
 * @param version The version string from the environment variable (or config).
 * @returns The formatted version string.
 */
export const getFullErgogenVersion = (version?: string): string => {
  if (!version || version === 'undefined' || version === 'null') {
    return `github:ergogen/ergogen#v${ergogenPkg.version}`;
  }

  // Handle NPM version (e.g., ergogen@4.2.0)
  if (version.includes('@')) {
    const parts = version.split('@');
    const verPart = parts[1] || version;
    const pkgName = parts[0];
    const repo = pkgName === 'ergogen' ? 'ergogen/ergogen' : pkgName;
    return `github:${repo}#v${verPart}`;
  }

  // Remove "github:" prefix if present for uniform processing
  const cleanVersion = version.startsWith('github:')
    ? version.slice(7)
    : version;

  // Split into repo and branch/ref
  const [repo, branch] = cleanVersion.split('#');

  if (!branch) {
    return `github:${repo}#v${ergogenPkg.version}`;
  }

  return `github:${repo}#${branch}`;
};

/**
 * Parses a version string into [major, minor, patch] numbers.
 * Returns null if the version string is not standard.
 */
export const parseVersion = (v: string): [number, number, number] | null => {
  const clean = v.replace(/^v/, '');
  const match = clean.match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

/**
 * Compares two parsed versions. Returns true if v1 >= v2.
 */
export const compareVersions = (
  v1: [number, number, number],
  v2: [number, number, number]
): boolean => {
  const [major1, minor1, patch1] = v1;
  const [major2, minor2, patch2] = v2;
  if (major1 !== major2) return major1 > major2;
  if (minor1 !== minor2) return minor1 > minor2;
  return patch1 >= patch2;
};

/**
 * Extracts a semver string (X.Y.Z) from an Ergogen version string.
 * Returns null if no semver pattern is found.
 */
export const getSemverFromErgogenVersion = (
  versionStr: string
): string | null => {
  const match = versionStr.match(/(?:^|#|@|v)(\d+\.\d+\.\d+)/);
  return match?.[1] ?? null;
};

/**
 * Checks if an Ergogen version string represents a custom/forked version.
 */
export const isCustomErgogenVersion = (versionStr: string): boolean => {
  const clean = versionStr.startsWith('github:')
    ? versionStr.slice(7)
    : versionStr;
  const [repo] = clean.split('#');
  if (!versionStr.startsWith('github:') && !versionStr.includes('/')) {
    return false;
  }
  return repo !== 'ergogen/ergogen';
};
