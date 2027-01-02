// The link to the Ergogen engine in public/llms.txt. The committed file links
// the canonical engine of package.json. vite.config.mts serves and builds
// llms.txt with the link of the engine that the site runs instead, which
// ERGOGEN_VERSION can select (see DEVELOPMENT.md, "Reference for language
// models"). The links follow those of src/shared/platform/version.ts.

/** The heading of the section of llms.txt that holds the engine link. */
export const ENGINE_HEADING = '## Ergogen engine';

export interface EngineLink {
  title: string;
  url: string;
  note: string;
}

const OFFICIAL_REPOSITORY = 'ergogen/ergogen';
const RELEASE_TAG = /^v\d+\.\d+\.\d+$/;
const COMMIT = /^[0-9a-f]{40}$/i;
// github:<owner>/<repo>, with or without the prefix, and an optional #<ref>.
const GITHUB = /^(?:github:)?([A-Za-z0-9-]+\/[A-Za-z0-9._-]+)(?:#(.+))?$/;
// <package>@<version or range>, where the package may have a scope.
const NPM = /^((?:@[^/@\s]+\/)?[^/@\s]+)@(.+)$/;
// A version or range alone, such as ^4.3.0, names the ergogen package.
const NPM_RANGE = /^[^/@:\s]+$/;

// A ref as URL path segments. Parentheses are escaped too, because a
// parenthesis would end the Markdown link.
const refPath = (ref: string) =>
  ref
    .split('/')
    .map((segment) =>
      encodeURIComponent(segment).replace(/[()]/g, (character) =>
        character === '(' ? '%28' : '%29'
      )
    )
    .join('/');

/**
 * Links the engine that `specifier` installs, whose package.json has the
 * version `installedVersion`. A release tag of ergogen/ergogen names its own
 * version and links its release.
 */
export const engineLinkOf = (
  specifier: string,
  installedVersion: string
): EngineLink => {
  const note = `The Ergogen engine that this site runs, installed from \`${specifier}\`.`;

  const github = GITHUB.exec(specifier);
  if (github) {
    const [, repository, ref] = github;
    const home = `https://github.com/${repository}`;
    if (repository === OFFICIAL_REPOSITORY && ref && RELEASE_TAG.test(ref)) {
      return {
        title: `Ergogen ${ref}`,
        url: `${home}/releases/tag/${ref}`,
        note,
      };
    }
    const title = `Ergogen ${installedVersion} from ${repository}`;
    if (!ref) return { title, url: home, note };
    if (COMMIT.test(ref)) return { title, url: `${home}/commit/${ref}`, note };
    return { title, url: `${home}/tree/${refPath(ref)}`, note };
  }

  const npmPackage =
    NPM.exec(specifier)?.[1] ??
    (NPM_RANGE.test(specifier) ? 'ergogen' : undefined);
  if (npmPackage === 'ergogen') {
    return {
      title: `Ergogen v${installedVersion}`,
      url: `https://github.com/${OFFICIAL_REPOSITORY}/releases/tag/v${installedVersion}`,
      note,
    };
  }
  if (npmPackage) {
    return {
      title: `Ergogen ${installedVersion} from ${npmPackage}`,
      url: `https://www.npmjs.com/package/${npmPackage}/v/${installedVersion}`,
      note,
    };
  }

  return {
    title: `Ergogen ${installedVersion}`,
    url: `https://github.com/${OFFICIAL_REPOSITORY}`,
    note,
  };
};

/**
 * Replaces the items of the engine section of an llms.txt document with one
 * item that links `link`. Fails when the document has no engine section.
 */
export const withEngineLink = (document: string, link: EngineLink) => {
  const lines = document.split('\n');
  const heading = lines.indexOf(ENGINE_HEADING);
  if (heading === -1) {
    throw new Error(`llms.txt has no "${ENGINE_HEADING}" section.`);
  }
  const nextHeading = lines.findIndex(
    (line, index) => index > heading && line.startsWith('## ')
  );
  const rest = nextHeading === -1 ? [] : lines.slice(nextHeading);
  return [
    ...lines.slice(0, heading + 1),
    '',
    `- [${link.title}](${link.url}): ${link.note}`,
    '',
    ...rest,
  ].join('\n');
};
