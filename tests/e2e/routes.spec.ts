import { expect, test } from '@playwright/test';

const versions = [
  { path: '/', lang: 'pt-BR' },
  { path: '/en/', lang: 'en' },
  { path: '/es/', lang: 'es' },
  { path: '/fr/', lang: 'fr' },
  { path: '/it/', lang: 'it' },
];

for (const { path, lang } of versions) {
  test(`${path} is published in ${lang}`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Damas Evolution');
  });
}

test('the default language has no prefixed copy', async ({ request }) => {
  const response = await request.get('/pt-br/');

  expect(response.status()).toBe(404);
});

test('the sitemap lists every version with its alternates', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();

  for (const { path, lang } of versions) {
    expect(sitemap).toContain(`<loc>http://localhost:4321${path}</loc>`);
    expect(sitemap).toContain(`hreflang="${lang}"`);
  }
  expect(sitemap).not.toContain('pt-br/');
});
