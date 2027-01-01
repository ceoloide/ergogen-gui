// @vitest-environment node
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { loadConfigFromFile } from 'vite';
import { readGuiVersion } from '../scripts/ci/gui-version.mts';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(
  readFileSync(resolve(projectRoot, 'package.json'), 'utf8')
);
const versionKeys = ['VITE_ERGOGEN_VERSION', 'ERGOGEN_VERSION'];
// Spelled in parts, so that no tracked file holds the retired prefix.
const retiredName = (suffix: string) => ['REACT', 'APP', suffix].join('_');

beforeEach(() => {
  for (const key of [
    ...versionKeys,
    'VITE_FEATURE_TEMPLATES',
    'VITE_FEATURE_OUTLINES',
  ]) {
    vi.stubEnv(key, '');
  }
});
afterEach(() => vi.unstubAllEnvs());

it('keeps the canonical engine identity without repository-variable metadata', async () => {
  // Act: load the actual build config with no version overrides.
  const loaded = await loadConfigFromFile(
    { command: 'build', mode: 'test' },
    resolve(projectRoot, 'vite.config.mts')
  );
  // Assert: legacy share links and new builds identify the same fork.
  expect(
    JSON.parse(loaded!.config.define!['import.meta.env.VITE_ERGOGEN_VERSION'])
  ).toBe(manifest.dependencies.ergogen);
});

it('gives the app the version computed from Git, whatever the environment says', async () => {
  // Arrange
  vi.stubEnv('VITE_GUI_VERSION', '99.0.0');
  // Act
  const loaded = await loadConfigFromFile(
    { command: 'build', mode: 'test' },
    resolve(projectRoot, 'vite.config.mts')
  );
  // Assert
  expect(
    JSON.parse(loaded!.config.define!['import.meta.env.VITE_GUI_VERSION'])
  ).toBe(readGuiVersion(projectRoot));
});

const versionOfBuild = async () => {
  const loaded = await loadConfigFromFile(
    { command: 'build', mode: 'test' },
    resolve(projectRoot, 'vite.config.mts')
  );
  return JSON.parse(loaded!.config.define!['import.meta.env.VITE_GUI_VERSION']);
};

it('gives the app the version of VERIFY_GUI_VERSION in a run of pnpm verify', async () => {
  // Arrange
  vi.stubEnv('VERIFY_BUILD_ID', 'test-build');
  vi.stubEnv('VERIFY_GUI_VERSION', '99.0.0');
  // Act and assert
  expect(await versionOfBuild()).toBe('99.0.0');
});

it('ignores VERIFY_GUI_VERSION outside a run of pnpm verify', async () => {
  // Arrange
  vi.stubEnv('VERIFY_BUILD_ID', undefined);
  vi.stubEnv('VERIFY_GUI_VERSION', '99.0.0');
  // Act and assert
  expect(await versionOfBuild()).toBe(readGuiVersion(projectRoot));
});

it.each(['', '1.2', 'v1.2.3', '1.2.3-beta'])(
  'fails the build when VERIFY_GUI_VERSION is "%s"',
  async (version) => {
    // Arrange
    vi.stubEnv('VERIFY_BUILD_ID', 'test-build');
    vi.stubEnv('VERIFY_GUI_VERSION', version);
    // Act and assert
    await expect(versionOfBuild()).rejects.toThrow(
      'VERIFY_GUI_VERSION must be three numbers separated by dots'
    );
  }
);

it.each(versionKeys)(
  'preserves an explicit %s compatibility override',
  async (key) => {
    // Arrange
    const specifier = 'github:example/ergogen#test-ref';
    vi.stubEnv(key, specifier);
    // Act
    const loaded = await loadConfigFromFile(
      { command: 'build', mode: 'test' },
      resolve(projectRoot, 'vite.config.mts')
    );
    // Assert
    expect(
      JSON.parse(loaded!.config.define!['import.meta.env.VITE_ERGOGEN_VERSION'])
    ).toBe(specifier);
  }
);

it.each([
  ['ERGOGEN_VERSION', manifest.dependencies.ergogen],
  ['FEATURE_TEMPLATES', ''],
  ['FEATURE_OUTLINES', ''],
])('ignores the retired variable for %s', async (suffix, expected) => {
  // Arrange
  vi.stubEnv(retiredName(suffix), 'false');
  // Act
  const loaded = await loadConfigFromFile(
    { command: 'build', mode: 'test' },
    resolve(projectRoot, 'vite.config.mts')
  );
  // Assert
  expect(
    JSON.parse(loaded!.config.define![`import.meta.env.VITE_${suffix}`])
  ).toBe(expected);
});
