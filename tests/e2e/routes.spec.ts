import { expect, test } from '@playwright/test';

const versions = [
  { path: '/', lang: 'pt-BR', title: 'Damas brasileiras no seu celular' },
  { path: '/en/', lang: 'en', title: 'Brazilian checkers on your phone' },
  { path: '/es/', lang: 'es', title: 'Damas brasileñas en tu móvil' },
  { path: '/fr/', lang: 'fr', title: 'Les dames brésiliennes sur votre téléphone' },
  { path: '/it/', lang: 'it', title: 'La dama brasiliana sul tuo telefono' },
];

for (const { path, lang, title } of versions) {
  test(`${path} is published in ${lang}`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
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
