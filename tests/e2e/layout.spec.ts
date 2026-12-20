import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const versions = [
  { path: '/', home: 'https://leankar.dev/', policy: 'português', love: 'amor', menu: 'Abrir menu' },
  { path: '/en/', home: 'https://leankar.dev/en/', policy: 'english', love: 'love', menu: 'Open menu' },
  { path: '/es/', home: 'https://leankar.dev/es/', policy: 'español', love: 'amor', menu: 'Abrir menú' },
  { path: '/fr/', home: 'https://leankar.dev/en/', policy: 'français', love: 'amour', menu: 'Ouvrir le menu' },
  { path: '/it/', home: 'https://leankar.dev/en/', policy: 'italiano', love: 'amore', menu: 'Apri il menu' },
];
const widths = [320, 360, 768, 1024, 1440];

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const { path, home, policy, love, menu } of versions) {
  test.describe(path, () => {
    test('puts the Leankar.dev logo first, pointing to the main site', async ({ page }) => {
      await page.goto(path);
      const first = page.locator('header a').first();

      await expect(first).toHaveAttribute('href', home);
      await expect(first).not.toHaveAttribute('target', '_blank');
      await expect(first.getByRole('img', { name: 'Leankar.dev' })).toBeVisible();
      expect((await first.boundingBox())!.width).toBeGreaterThanOrEqual(64);
    });

    test('links the policy in the right language and names the heart', async ({ page }) => {
      await page.goto(path);

      await expect(page.locator('[data-privacy-link]')).toHaveAttribute(
        'href',
        `https://leankar-dev.github.io/damas_evolution_privacy_policy/#${policy}`,
      );
      await expect(page.locator('[data-made-with] [aria-hidden="true"]')).toHaveText('♥');
      await expect(page.locator('[data-made-with] .sr-only')).toHaveText(love);
    });

    for (const width of widths) {
      test(`keeps the header in one row without scrolling sideways at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 700 });
        await page.goto(path);

        expect(await overflow(page)).toBe(0);
        expect((await page.locator('header').boundingBox())!.height).toBeLessThanOrEqual(80);
      });
    }

    test('does not scroll sideways with the text at 200%', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto(path);
      await page.addStyleTag({ content: 'html { font-size: 200% }' });

      expect(await overflow(page)).toBe(0);
    });

    for (const scheme of ['light', 'dark'] as const) {
      test(`has no accessibility violations in the ${scheme} theme`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(path);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

        await page.getByRole('button', { name: menu }).click();
        await page.locator('[data-language-picker] summary').click();
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      });
    }
  });
}

test('collapses the navigation on narrow screens and returns focus on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Abrir menu' });
  const rules = page.getByRole('banner').getByRole('link', { name: 'Regras' });

  await expect(rules).toBeHidden();
  await toggle.click();
  await expect(rules).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(rules).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('shows the navigation on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const banner = page.getByRole('banner');

  await expect(banner.getByRole('link', { name: 'Regras' })).toBeVisible();
  await expect(banner.getByRole('link', { name: 'Suporte' })).toBeHidden();
  await expect(banner.getByRole('button', { name: 'Abrir menu' })).toBeHidden();
});

test('keeps the picker buttons their size when opened in the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  const summary = page.locator('[data-theme-toggle] summary');
  const closed = (await summary.boundingBox())!.width;
  await summary.click();

  expect((await summary.boundingBox())!.width).toBe(closed);
});

test('keeps the anchor when changing language', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#trainer');
  await page.locator('[data-language-picker] summary').click();
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();

  await expect(page).toHaveURL('/en/#trainer');
});
