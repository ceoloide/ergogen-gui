import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import EmptyYAML from '../src/examples/empty_yaml';
import { CONFIG_LOCAL_STORAGE_KEY } from '../src/context/constants';
import {
  diagnosticCatalog,
  type DiagnosticCode,
} from '../src/diagnostics/catalog';

// The service worker would serve its precached copy of the Ergogen worker
// script, which page.route does not see.
test.use({ serviceWorkers: 'block' });

/** Opens the app on `config` and collects what it prints as an error. */
const openConfig = async (page: Page, config: string) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.addInitScript(
    ({ value, key }) => localStorage.setItem(key, JSON.stringify(value)),
    { value: config, key: CONFIG_LOCAL_STORAGE_KEY }
  );
  await page.goto('/');
  return errors;
};

/** The lines of the first diagnostic that the console printed for `code`. */
const printedLines = async (errors: string[], code: DiagnosticCode) => {
  const find = () => errors.find((text) => text.startsWith(`${code}: `));
  await expect.poll(find, { timeout: 20000 }).toBeDefined();
  return find()!.split('\n');
};

test('prints the code, fix, and links of an error of the app', async ({
  page,
}) => {
  // Arrange: the script of the generation worker fails to load
  await page.route(/\/ergogen\.worker-[^/]+\.js$/, (route) =>
    route.fulfill({ status: 404 })
  );

  // Act
  const errors = await openConfig(page, EmptyYAML.value);
  const lines = await printedLines(errors, 'GENERATION_WORKER_FAILED');

  // Assert
  const { message, fix } = diagnosticCatalog.GENERATION_WORKER_FAILED;
  expect(lines).toEqual([
    `GENERATION_WORKER_FAILED: ${message}`,
    'Error: Worker crash',
    'Location: ergogen_worker',
    `Fix: ${fix}`,
    'Docs: https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md#generation_worker_failed',
    'Agents: .agents/skills/ergogen-gui-diagnostics/SKILL.md#generation_worker_failed',
  ]);
});

test('prints the code, fix, and links of an error in the configuration', async ({
  page,
}) => {
  // Arrange: an outline places a rectangle at a point that does not exist
  const config = [
    'points: {zones: {matrix: {}}}',
    'outlines: {plate: [{what: rectangle, where: {ref: no_such_point}, size: 5}]}',
  ].join('\n');

  // Act
  const errors = await openConfig(page, config);
  const lines = await printedLines(errors, 'CONFIG_INVALID');

  // Assert
  const { message, fix } = diagnosticCatalog.CONFIG_INVALID;
  expect(lines).toEqual([
    `CONFIG_INVALID: ${message}`,
    expect.stringMatching(/^Error: .*no_such_point/),
    'Location: ergogen_worker',
    `Fix: ${fix}`,
    'Docs: https://github.com/ceoloide/ergogen-gui/blob/main/docs/diagnostics.md#config_invalid',
    'Agents: .agents/skills/ergogen-gui-diagnostics/SKILL.md#config_invalid',
  ]);
});
