// Writes the footprint reference at the end of public/llms-full.txt.
//
//   pnpm generate-llms [file]
//
// The reference starts at the heading `## Bundled footprint reference` and
// runs to the end of the file. The script replaces only that part, from the
// registry of the community footprints (src/features/generation/communityFootprints.ts) and
// the footprint index of the prepared engine (node_modules/.ergogen-engine, see
// patch/patch_ergogen.sh), and fails when the file has no such heading. It
// reads the params of each footprint and the header comment of its source
// file, and never calls a footprint's body. It formats the reference with
// Prettier, as `pnpm format:check` checks public/llms-full.txt, so a second
// run changes nothing. The file defaults to public/llms-full.txt.

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import yaml from 'js-yaml';
import { format, resolveConfig } from 'prettier';

export const REFERENCE_HEADING = '## Bundled footprint reference';

const CEOLOIDE_PREFIX = 'ceoloide/';
const INFUSED_KIM_PREFIX = 'infused-kim/';
const CEOLOIDE_REPOSITORY = 'https://github.com/ceoloide/ergogen-footprints';

export type CeoloideFootprint = {
  /** The key in the registry, such as `ceoloide/switch_mx`. */
  name: string;
  params: Record<string, unknown>;
  /** The text of the footprint's source file. */
  source: string;
};

export type FootprintIndex = {
  /** The commit of @ceoloide's footprint library that the engine bundles. */
  commit: string;
  ceoloide: CeoloideFootprint[];
  builtIn: string[];
  infusedKim: string[];
};

/** The exports of scripts/community-footprints.js, which is CommonJS. */
type CommunityFootprintsLoader = {
  loadCommunityFootprints: (
    engineDir: string
  ) => typeof import('../../src/features/generation/communityFootprints.ts');
};

type Param = { type: string; shown: string };

const isPlainNumber = (text: string) =>
  text.trim() !== '' && Number.isFinite(Number(text));

const asYaml = (value: unknown) =>
  yaml.dump(value, { flowLevel: 0, lineWidth: -1 }).trimEnd();

const cell = (value: unknown) => `\`${asYaml(value).replaceAll('|', '\\|')}\``;

// The type and default of a param, with the shorthand rules of the engine's
// src/pcbs.js: the type of the default gives the type of the param, an object
// with exactly the keys `type` and `value` states both, and a param without a
// default is a net that the config must set. A string default that is a
// number counts as a number, as the engine evaluates it.
function describeParam(definition: unknown): Param {
  if (typeof definition === 'number') {
    return { type: 'number', shown: cell(definition) };
  }
  if (typeof definition === 'string') {
    return isPlainNumber(definition)
      ? { type: 'number', shown: `\`${definition}\`` }
      : { type: 'string', shown: cell(definition) };
  }
  if (typeof definition === 'boolean') {
    return { type: 'boolean', shown: cell(definition) };
  }
  if (Array.isArray(definition)) {
    return { type: 'array', shown: cell(definition) };
  }
  if (typeof definition === 'object' && definition !== null) {
    const keys = Object.keys(definition);
    const expanded =
      keys.length === 2 && keys.includes('type') && keys.includes('value');
    if (!expanded) return { type: 'object', shown: cell(definition) };
    const { type, value } = definition as { type: string; value: unknown };
    return { type, shown: value === undefined ? 'required' : cell(value) };
  }
  return { type: 'net', shown: 'required' };
}

// The leading comment of a source file, without its comment markers.
function headerCommentOf(source: string): string[] {
  const lines = source.split('\n');
  const [firstLine = ''] = lines;
  if (firstLine.trimStart().startsWith('/*')) {
    const end = lines.findIndex((line) => line.includes('*/'));
    return lines
      .slice(0, end === -1 ? lines.length : end + 1)
      .join('\n')
      .replace(/^\s*\/\*/, '')
      .replace(/\*\/.*$/, '')
      .split('\n');
  }
  const end = lines.findIndex((line) => !line.trimStart().startsWith('//'));
  return lines
    .slice(0, end === -1 ? lines.length : end)
    .map((line) => line.replace(/^\s*\/\/ ?/, ''));
}

// The header comment from its `Description:` line on, in a fence that is
// longer than any run of backticks inside it.
function descriptionOf({ name, source }: CeoloideFootprint): string {
  const comment = headerCommentOf(source).map((line) => line.trimEnd());
  const start = comment.findIndex((line) =>
    line.trimStart().startsWith('Description:')
  );
  if (start === -1) {
    throw new Error(
      `${name}: the header comment of its source file has no "Description:" line.`
    );
  }
  const description = comment.slice(start);
  while (description.at(-1) === '') description.pop();
  const text = description.join('\n');
  const longestRun = Math.max(
    0,
    ...[...text.matchAll(/`+/g)].map(([run]) => run.length)
  );
  const fence = '`'.repeat(Math.max(3, longestRun + 1));
  return `${fence}text\n${text}\n${fence}`;
}

function renderCeoloide(footprint: CeoloideFootprint, commit: string): string {
  const file = `${footprint.name.slice(CEOLOIDE_PREFIX.length)}.js`;
  const rows = Object.entries(footprint.params).map(([name, definition]) => {
    const { type, shown } = describeParam(definition);
    return `| \`${name}\` | ${type} | ${shown} |`;
  });
  return [
    `### ${footprint.name}`,
    `Source: ${CEOLOIDE_REPOSITORY}/blob/${commit}/${file}`,
    descriptionOf(footprint),
    ['| Param | Type | Default |', '| --- | --- | --- |', ...rows].join('\n'),
  ].join('\n\n');
}

const nameList = (names: string[]) =>
  names.map((name) => `- \`${name}\``).join('\n');

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const llmsFull = join(projectRoot, 'public/llms-full.txt');

// Formats Markdown with the options that `pnpm format:check` uses for
// public/llms-full.txt, whatever file the reference goes into.
async function formatAsLlmsFull(markdown: string): Promise<string> {
  const options = await resolveConfig(llmsFull, { editorconfig: true });
  return format(markdown, { ...options, filepath: llmsFull });
}

/**
 * The footprint reference, from its heading to the end of the file, formatted
 * as Prettier formats public/llms-full.txt.
 */
export async function renderFootprintReference(
  index: FootprintIndex
): Promise<string> {
  const markdown = `${[
    REFERENCE_HEADING,
    'Generated by `pnpm generate-llms` from the footprints that Ergogen Web UI ' +
      'bundles. Each footprint of @ceoloide lists its description and every ' +
      'param with its type and default. A param whose default is `required` ' +
      'has no default, so the configuration must set it. The other ' +
      'footprints are listed by name.',
    ...index.ceoloide.map((footprint) =>
      renderCeoloide(footprint, index.commit)
    ),
    '### Built-in footprints of Ergogen',
    nameList(index.builtIn),
    '### Footprints of @infused-kim',
    nameList(index.infusedKim),
  ].join('\n\n')}\n`;
  return formatAsLlmsFull(markdown);
}

/** The document with its text from the reference heading on replaced. */
export function withFootprintReference(
  document: string,
  reference: string
): string {
  const lines = document.split('\n');
  const start = lines.indexOf(REFERENCE_HEADING);
  if (start === -1) {
    throw new Error(
      `The file has no line "${REFERENCE_HEADING}", where the generated reference starts.`
    );
  }
  return [...lines.slice(0, start), reference].join('\n');
}

/** Reads the community footprints and the index of the prepared engine. */
function readFootprintIndex(): FootprintIndex {
  const patch = readFileSync(
    join(projectRoot, 'patch/patch_ergogen.sh'),
    'utf8'
  );
  const commit = /CEOLOIDE_FOOTPRINTS_COMMIT:-([0-9a-f]{40})/.exec(patch)?.[1];
  if (commit === undefined) {
    throw new Error(
      'patch/patch_ergogen.sh has no default for CEOLOIDE_FOOTPRINTS_COMMIT.'
    );
  }
  const engine = join(projectRoot, 'node_modules/.ergogen-engine');
  const footprints = join(engine, 'src/footprints');
  const load = createRequire(import.meta.url);
  const { loadCommunityFootprints } = load(
    '../community-footprints.js'
  ) as CommunityFootprintsLoader;
  const { communityFootprints } = loadCommunityFootprints(engine);
  return {
    commit,
    ceoloide: Object.entries(communityFootprints)
      .filter(([name]) => name.startsWith(CEOLOIDE_PREFIX))
      .map(([name, { params }]) => ({
        name,
        params,
        source: readFileSync(join(footprints, `${name}.js`), 'utf8'),
      })),
    builtIn: Object.keys(load(footprints) as object),
    infusedKim: Object.keys(communityFootprints).filter((name) =>
      name.startsWith(INFUSED_KIM_PREFIX)
    ),
  };
}

async function main(args: readonly string[]): Promise<number> {
  const file = resolve(args[0] ?? llmsFull);
  try {
    const document = readFileSync(file, 'utf8');
    const reference = await renderFootprintReference(readFootprintIndex());
    writeFileSync(file, withFootprintReference(document, reference));
  } catch (error) {
    console.error(
      `[generate-llms] ${error instanceof Error ? error.message : String(error)}`
    );
    return 1;
  }
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = await main(process.argv.slice(2));
}
