import { test, expect } from './fixtures';
import { makeShooter } from './utils/screenshots';
import Absolem from '../src/examples/absolem';
import { MULTI_CONFIG_STORAGE_KEY } from '../src/shared/storage/keys';

test.describe('Routing and Welcome Page', () => {
  test('new user is redirected to /new', async ({ page }) => {
    const shoot = makeShooter(page, test.info());
    await page.goto('/');
    await shoot('before-redirect-to-new');
    await expect(page).toHaveURL(/.*\/new/);
    await expect(page.getByText('Ergogen Web UI')).toBeVisible();
    await shoot('after-redirect-to-new');
  });

  test('existing user is routed to /', async ({ page }) => {
    const shoot = makeShooter(page, test.info());
    // Simulate existing user by setting a value in local storage
    await page.addInitScript((MULTI_CONFIG_STORAGE_KEY) => {
      localStorage.setItem(
        MULTI_CONFIG_STORAGE_KEY,
        JSON.stringify({
          version: 2,
          activeConfigId: 'config-1',
          configs: [
            {
              id: 'config-1',
              name: 'My Layout',
              config: 'points: {}',
            },
          ],
        })
      );
    }, MULTI_CONFIG_STORAGE_KEY);
    await page.goto('/');
    await shoot('before-existing-user-routed-home');
    await expect(page).toHaveURL(/.*\/$/);
    await expect(page.getByTestId('config-editor')).toBeVisible();
    await shoot('after-existing-user-routed-home');
  });

  test('"Add" (new config) button requires existing config', async ({
    page,
  }) => {
    const shoot = makeShooter(page, test.info());
    await page.goto('/');
    // Without a configuration the app settles on the welcome page at /new.
    // Wait for it and the header first: the button is also absent from a page
    // that has not rendered yet, or failed to render.
    await expect(page).toHaveURL(/\/new$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Ergogen Web UI' })
    ).toBeVisible();
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Go to home page' })
    ).toBeVisible();
    await shoot('before-new-config-btn-not-visible');
    await expect(
      page.getByRole('button', { name: 'Start new configuration' })
    ).not.toBeVisible();
    await shoot('after-new-config-btn-not-visible');
  });

  test('"Add" (new config) button navigates to /new', async ({ page }) => {
    const shoot = makeShooter(page, test.info());
    // The header button that starts a new config on the home page
    const newConfigButton = page.getByTestId('new-config-button');

    // 1. Set a valid config in local storage
    await page.addInitScript(
      ({ config, key }) => {
        localStorage.setItem(
          key,
          JSON.stringify({
            version: 2,
            activeConfigId: 'config-1',
            configs: [
              {
                id: 'config-1',
                name: 'Absolem',
                config: config,
              },
            ],
          })
        );
      },
      { config: Absolem.value, key: MULTI_CONFIG_STORAGE_KEY }
    );
    await page.goto('/');

    // 2. Now the button should be visible, click it
    await shoot('before-new-config-button-visible');
    await expect(newConfigButton).toBeVisible();
    await shoot('after-new-config-button-visible');
    await newConfigButton.click();

    // 3. Assert navigation to the /new page
    await shoot('before-url-new-and-welcome');
    await expect(page).toHaveURL(/.*\/new/);
    await expect(page.getByText('Ergogen Web UI')).toBeVisible();
    await shoot('after-url-new-and-welcome');
  });

  test('clicking "Empty Configuration" creates an empty config and navigates to /', async ({
    page,
  }) => {
    const shoot = makeShooter(page, test.info());
    await page.goto('/new');
    await page.getByRole('button', { name: 'Empty Configuration' }).click();
    await shoot('before-empty-config-url-and-editor');
    await expect(page).toHaveURL(/.*\/$/);
    await expect(page.getByTestId('config-editor')).toBeVisible();
    await shoot('after-empty-config-url-and-editor');

    await expect(async () => {
      const editorContent = await page.locator('.monaco-editor').textContent();
      expect(editorContent).toContain('points:');
    }).toPass();
  });

  test('clicking an example loads the config and navigates to /', async ({
    page,
  }) => {
    const shoot = makeShooter(page, test.info());
    await page.goto('/new');
    await page.getByText(Absolem.label).click();
    await shoot('before-example-url-and-editor');
    await expect(page).toHaveURL(/.*\/$/);
    await expect(page.getByTestId('config-editor')).toBeVisible();
    await shoot('after-example-url-and-editor');

    // Verify the config was stored by checking localStorage rather than Monaco's DOM text,
    // which renders whitespace differently and is flaky to assert on.
    await expect(async () => {
      const stored = await page.evaluate(
        (key) => localStorage.getItem(key),
        MULTI_CONFIG_STORAGE_KEY
      );
      expect(stored).not.toBeNull();
      const parsed = JSON.parse(stored as string);
      expect(parsed.version).toBe(2);
      expect(parsed.configs.length).toBeGreaterThan(0);
      const activeConfig = parsed.configs.find(
        (c: { id: string; config: string }) => c.id === parsed.activeConfigId
      );
      expect(activeConfig).toBeDefined();
      expect(activeConfig.config).toContain('meta:');
      expect(activeConfig.config).toContain('points:');
    }).toPass();
  });
});
