import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ENGINE_HEADING,
  type EngineLink,
  engineLinkOf,
} from '../scripts/llms/engine-link.mts';

/**
 * Finds the link to the canonical engine that public/llms.txt must hold, for
 * the tests of llms.txt. They also run with an engine override, as the deploy
 * workflow runs them, and the installed engine is then the override's engine.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** The variables that select another engine, as vite.config.mts reads them. */
export const ENGINE_OVERRIDE_KEYS = [
  'VITE_ERGOGEN_VERSION',
  'ERGOGEN_VERSION',
  'REACT_APP_ERGOGEN_VERSION',
];

/** Whether `env` selects another engine than the canonical one. */
export const engineOverridden = (
  env: Record<string, string | undefined> = process.env
) => ENGINE_OVERRIDE_KEYS.some((key) => !!env[key]);

/** The version of the engine that the install prepared in node_modules. */
export const installedEngineVersion = (): string =>
  (
    JSON.parse(
      readFileSync(
        join(root, 'node_modules/.ergogen-engine/package.json'),
        'utf8'
      )
    ) as { version: string }
  ).version;

/**
 * The link to the engine that `specifier` installs, as `document` must hold
 * it. Without an override, the installed engine is that engine, so the link
 * names its version. With an override, the installed version belongs to
 * another engine, so the link names the version of the link in `document`:
 * the repository, the ref, and the kind of link must still match.
 */
export const canonicalEngineLink = ({
  document,
  specifier,
  installedVersion,
  overridden,
}: {
  document: string;
  specifier: string;
  installedVersion: string;
  overridden: boolean;
}): EngineLink => {
  if (!overridden) return engineLinkOf(specifier, installedVersion);

  const lines = document.split('\n');
  const heading = lines.indexOf(ENGINE_HEADING);
  const section = heading === -1 ? [] : lines.slice(heading + 1);
  const end = section.findIndex((line) => line.startsWith('## '));
  const committedVersion = (end === -1 ? section : section.slice(0, end))
    .map((line) => /^- \[Ergogen v?([^\s\]]+)/.exec(line)?.[1])
    .find((version) => version !== undefined);
  if (committedVersion === undefined) {
    throw new Error(`The "${ENGINE_HEADING}" section has no Ergogen link.`);
  }
  return engineLinkOf(specifier, committedVersion);
};
