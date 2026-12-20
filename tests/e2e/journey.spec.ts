import { expect, test, type Locator, type Page } from '@playwright/test';

const square = (page: Page, name: string) =>
  page.locator(`[data-square="${(Number(name[1]) - 1) * 8 + name.charCodeAt(0) - 97}"]`);

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function openMenuIfCollapsed(page: Page, press: (target: Locator) => Promise<void>) {
  const toggle = page.locator('[data-menu-toggle]');
  if (await toggle.isVisible()) await press(toggle);
}

test('plays, reads the rules, looks for help and changes language', async ({ page, hasTouch }) => {
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());
  const solved = page.locator('#trainer [data-tone="right"]');

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Damas brasileiras no seu celular');
  await expect(page.locator('[data-leankar-link]')).toBeVisible();

  await press(page.getByRole('link', { name: 'Testar as regras' }));
  await expect(page).toHaveURL('/#trainer');
  await press(square(page, 'c3'));
  await press(square(page, 'b4'));
  await expect(solved).toBeVisible();
  await press(page.getByRole('button', { name: 'Próxima' }));
  await press(square(page, 'c3'));
  await press(square(page, 'e5'));
  await expect(solved).toBeVisible();
  expect(await overflow(page)).toBe(0);

  await openMenuIfCollapsed(page, press);
  await press(page.getByRole('banner').getByRole('link', { name: 'Regras' }));
  await expect(page).toHaveURL('/rules/');
  const index = page.locator('main nav details summary');
  if (await index.isVisible()) await press(index);
  await press(page.getByRole('navigation', { name: 'Índice' }).getByRole('link', { name: 'Dama voadora' }));
  await expect(page).toHaveURL('/rules/#flying-king');
  await expect(page.getByRole('heading', { name: 'Dama voadora' })).toBeInViewport();
  expect(await overflow(page)).toBe(0);

  await press(page.getByRole('contentinfo').getByRole('link', { name: 'FAQ' }));
  await expect(page).toHaveURL('/faq/');
  const question = page.locator('main details').first();
  await press(question.locator('summary'));
  await expect(question.locator('p')).toBeVisible();
  expect(await overflow(page)).toBe(0);

  await press(page.getByRole('contentinfo').getByRole('link', { name: 'Suporte' }));
  await expect(page).toHaveURL('/support/');
  await expect(page.locator('[data-support-button]')).toBeVisible();

  await openMenuIfCollapsed(page, press);
  await press(page.locator('[data-language-picker] summary'));
  await press(page.getByRole('banner').getByRole('link', { name: 'Italiano' }));
  await expect(page).toHaveURL('/it/support/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Assistenza');
  expect(await overflow(page)).toBe(0);
});

test('offers the video with its transcript and no autoplay', async ({ page, hasTouch }) => {
  await page.goto('/#video');
  const video = page.locator('#video video');
  const summary = page.locator('#video summary');

  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video).not.toHaveAttribute('autoplay');
  await (hasTouch ? summary.tap() : summary.click());
  await expect(page.locator('[data-transcript] li')).toHaveCount(10);
  await expect(page.locator('[data-transcript]')).toBeVisible();
});

test('sends every store link to Google Play in a new tab', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a[href^="https://play.google.com/"]');

  expect(await links.count()).toBeGreaterThan(1);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});
