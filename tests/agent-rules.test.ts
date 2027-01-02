// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ENGINE_FEATURES } from '../src/shared/platform/engineRequirements';
import { defined } from './defined';
import { codeSpansOf, withoutCodeBlocks } from './markdown';
import { clearGitRepositoryEnv } from './git-env';

clearGitRepositoryEnv();

/**
 * Executable checks for repository rules and architectural invariants
 * previously documented only as prose in AGENTS.md and DEVELOPMENT.md.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const listedFiles = (...paths: string[]): string[] =>
  execFileSync(
    'git',
    [
      'ls-files',
      '-z',
      '--cached',
      '--others',
      '--exclude-standard',
      ...(paths.length > 0 ? ['--', ...paths] : []),
    ],
    { cwd: root, encoding: 'utf8' }
  )
    .split('\0')
    .filter((file) => file !== '' && existsSync(join(root, file)));

const read = (relativePath: string) =>
  readFileSync(join(root, relativePath), 'utf8');

// Agents load these files into their context, so their size is capped.
const AGENTS_MD_MAX_BYTES = 2_500;
// All SKILL.md files together: their size on 2026-12-30, rounded up to the
// next 1,000 bytes, plus 1,000 bytes for the longer paths that they need once
// the files of src/ move into feature folders.
const SKILL_MD_TOTAL_MAX_BYTES = 25_000;

const PNPM_BUILTINS = new Set([
  'add',
  'dlx',
  'exec',
  'install',
  'remove',
  'run',
  'start',
  'test',
  'update',
]);

// Runtime-created or external-package paths that intentionally do not exist
// in a clean checkout.
const ALLOWED_NONEXISTENT_DOC_PATHS = new Set([
  'e2e/screenshots/',
  'src/svg.js',
]);

const REPO_PATH_PREFIX_RE =
  /^(?:src|tests|e2e|scripts|docs|patch|\.agents|\.github|\.husky)\/[^\s`'"<>(),;:]+$/;

const STATIC_AGENT_AND_CONTRIBUTOR_DOCS = [
  'AGENTS.md',
  'DEVELOPMENT.md',
  'README.md',
  'docs/diagnostics.md',
  'docs/rule-checks.md',
  '.agents/skills/ergogen-gui-changelog/SKILL.md',
  '.agents/skills/ergogen-gui-diagnostics/SKILL.md',
  '.agents/skills/ergogen-gui-release-image/SKILL.md',
  '.agents/skills/verify-ergogen-gui/SKILL.md',
  '.agents/skills/verify-ergogen-gui/features/README.md',
];

const agentAndContributorDocs = (): string[] => [
  ...new Set([
    ...STATIC_AGENT_AND_CONTRIBUTOR_DOCS,
    ...listedFiles('docs/internals').filter((f) => f.endsWith('.md')),
    ...listedFiles('.agents/skills/verify-ergogen-gui/features').filter((f) =>
      f.endsWith('.md')
    ),
  ]),
];

/** Extracts every `pnpm <cmd>` invocation from inline code spans and fenced code blocks. */
export function extractPnpmCommands(
  markdown: string
): { command: string; line: number }[] {
  const results: { command: string; line: number }[] = [];
  const checkCommandText = (text: string, baseLine: number) => {
    const lines = text.split('\n');
    lines.forEach((lineText, offset) => {
      // Match `pnpm <subcommand>` at start of snippet, after shell separators,
      // or after env-var assignments (e.g. `CI=1 pnpm validate`).
      for (const match of lineText.matchAll(
        /(?:^|[\s;&|(])pnpm\s+(?:(?:-[a-zA-Z0-9-]+\s+)*)(?:run\s+)?([a-zA-Z0-9:_-]+)(?=\s|$|[`'")|;&])/g
      )) {
        const command = defined(match[1], 'a pnpm command');
        if (command.startsWith('-')) continue;
        results.push({ command, line: baseLine + offset });
      }
    });
  };

  // Inline code spans (outside fenced blocks)
  for (const { text, line } of codeSpansOf(markdown)) {
    checkCommandText(text, line);
  }

  // Fenced code blocks
  let openFence: { marker: string; startLine: number } | undefined;
  let blockLines: string[] = [];
  markdown.split('\n').forEach((lineText, index) => {
    const opening = /^ {0,3}(`{3,}|~{3,})/.exec(lineText)?.[1];
    if (openFence === undefined) {
      if (opening !== undefined) {
        openFence = { marker: opening, startLine: index + 2 };
        blockLines = [];
      }
      return;
    }
    const closing = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(lineText)?.[1];
    if (
      closing !== undefined &&
      closing[0] === openFence.marker[0] &&
      closing.length >= openFence.marker.length
    ) {
      checkCommandText(blockLines.join('\n'), openFence.startLine);
      openFence = undefined;
      return;
    }
    blockLines.push(lineText);
  });

  return results;
}

describe('repository rules from AGENTS.md and DEVELOPMENT.md', () => {
  it('keeps AGENTS.md within its byte ceiling', () => {
    const agentsMd = read('AGENTS.md');

    const bytes = Buffer.byteLength(agentsMd, 'utf8');

    expect(bytes).toBeLessThanOrEqual(AGENTS_MD_MAX_BYTES);
  });

  it('keeps all SKILL.md files together within their byte ceiling', () => {
    const skills = listedFiles('.agents/skills').filter((file) =>
      /^\.agents\/skills\/[^/]+\/SKILL\.md$/.test(file)
    );

    const bytes = skills.reduce(
      (total, file) => total + Buffer.byteLength(read(file), 'utf8'),
      0
    );

    expect(skills).not.toEqual([]);
    expect(bytes).toBeLessThanOrEqual(SKILL_MD_TOTAL_MAX_BYTES);
  });

  it('uses only styled-components with no CSS files in src/', () => {
    const cssFiles = listedFiles('src').filter((file) =>
      /\.(?:css|scss|sass|less|styl)$/i.test(file)
    );

    expect(cssFiles).toEqual([]);
  });

  it('keeps ESLint configuration exclusively in root eslint.config.mjs', () => {
    const files = listedFiles();
    const pkg = JSON.parse(read('package.json')) as Record<string, unknown>;
    const legacyOrNestedConfigs = files.filter(
      (file) =>
        file !== 'eslint.config.mjs' &&
        /(?:^|\/)(?:\.eslintrc(?:\..+)?|\.eslintignore|eslint\.config\.[^/]+)$/.test(
          file
        )
    );

    expect(legacyOrNestedConfigs).toEqual([]);
    expect(pkg).not.toHaveProperty('eslintConfig');
    expect(existsSync(join(root, 'eslint.config.mjs'))).toBe(true);
  });

  it('uses only pnpm at pinned Node.js and pnpm versions with no competing root lockfiles', () => {
    const pkg = JSON.parse(read('package.json')) as {
      packageManager?: string;
      engines?: { node?: string; pnpm?: string };
      scripts?: Record<string, string>;
    };
    const nodeVersion = read('.node-version').trim();
    const nodeMajor = nodeVersion.split('.')[0];
    const pnpmMatch = pkg.packageManager?.match(/^pnpm@(\d+)\./);

    expect(existsSync(join(root, 'package-lock.json'))).toBe(false);
    expect(existsSync(join(root, 'yarn.lock'))).toBe(false);
    expect(pnpmMatch).not.toBeNull();
    expect(pkg.engines?.node).toBe(`${nodeMajor}.x`);
    expect(pkg.engines?.pnpm).toBe(`${pnpmMatch?.[1]}.x`);

    const nonPnpmScripts = Object.entries(pkg.scripts ?? {}).filter(([, cmd]) =>
      /\b(?:npm|npx|yarn)\s+/.test(cmd)
    );
    expect(nonPnpmScripts).toEqual([]);
  });

  it('exposes and documents every ENGINE_FEATURES flag in vite.config.mts and README.md', () => {
    const viteConfig = read('vite.config.mts');
    const readme = read('README.md');
    const missing: string[] = [];

    for (const feature of Object.keys(ENGINE_FEATURES)) {
      const envVar = `VITE_FEATURE_${feature.toUpperCase()}`;
      if (!viteConfig.includes(envVar)) {
        missing.push(`${envVar} missing from vite.config.mts`);
      }
      if (!readme.includes(envVar)) {
        missing.push(`${envVar} missing from README.md`);
      }
    }

    expect(missing).toEqual([]);
  });

  it('keeps each vendored bundle matching its size and SHA-256 in public/dependencies/SOURCES.json', () => {
    const { bundles } = JSON.parse(
      read('public/dependencies/SOURCES.json')
    ) as { bundles: Record<string, { bytes: number; sha256: string }> };

    const recorded = Object.fromEntries(
      Object.entries(bundles).map(([name, { bytes, sha256 }]) => [
        name,
        { bytes, sha256 },
      ])
    );
    const actual = Object.fromEntries(
      listedFiles('public/dependencies/*.js').map((file) => {
        const content = readFileSync(join(root, file));
        return [
          basename(file),
          {
            bytes: content.length,
            sha256: createHash('sha256').update(content).digest('hex'),
          },
        ];
      })
    );

    expect(Object.keys(actual).sort()).toEqual(['kicanvas.js', 'openjscad.js']);
    expect(actual).toEqual(recorded);
  });

  it('checks every docs/internals/*.md page for commands and repository paths', () => {
    const internalsDocs = listedFiles('docs/internals').filter((file) =>
      file.endsWith('.md')
    );

    const checkedDocs = agentAndContributorDocs();

    expect(internalsDocs).not.toEqual([]);
    expect(checkedDocs).toEqual(expect.arrayContaining(internalsDocs));
  });

  it('references only real package.json scripts in pnpm commands across agent and contributor docs', () => {
    const pkg = JSON.parse(read('package.json')) as {
      scripts: Record<string, string>;
    };
    const scripts = new Set(Object.keys(pkg.scripts));
    const unknown: string[] = [];

    for (const file of agentAndContributorDocs()) {
      for (const { command, line } of extractPnpmCommands(read(file))) {
        if (!scripts.has(command) && !PNPM_BUILTINS.has(command)) {
          unknown.push(
            `${file}:${line} references unknown script pnpm ${command}`
          );
        }
      }
    }

    expect(unknown).toEqual([]);
  });

  it('extracts pnpm commands from fenced code blocks and env-prefixed spans while ignoring flags', () => {
    const sample = [
      'Inline `CI=1 pnpm validate:fast` and `pnpm --version`.',
      '',
      '```sh',
      'VALIDATE_MAX_PARALLEL=2 pnpm validate:changed',
      'pnpm no-such-script',
      '```',
    ].join('\n');

    expect(extractPnpmCommands(sample)).toEqual([
      { command: 'validate:fast', line: 1 },
      { command: 'validate:changed', line: 4 },
      { command: 'no-such-script', line: 5 },
    ]);
  });

  it('references only existing repository paths in agent and contributor docs', () => {
    const missing: string[] = [];

    for (const file of agentAndContributorDocs()) {
      const prose = withoutCodeBlocks(read(file));
      for (const { text, line } of codeSpansOf(prose)) {
        const target = defined(text.trim().split('#')[0], 'a path');
        if (!REPO_PATH_PREFIX_RE.test(target)) continue;
        if (/[<>*{}]/.test(target)) continue;
        if (ALLOWED_NONEXISTENT_DOC_PATHS.has(target)) continue;
        if (!existsSync(join(root, target))) {
          missing.push(`${file}:${line} names ${target}, which does not exist`);
        }
      }
    }

    expect(missing).toEqual([]);
  });
});
