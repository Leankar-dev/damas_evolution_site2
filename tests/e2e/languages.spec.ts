import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4321';
const languages = [
  { prefix: '', lang: 'pt-BR', label: 'Português (Brasil)' },
  { prefix: '/en', lang: 'en', label: 'English' },
  { prefix: '/es', lang: 'es', label: 'Español' },
  { prefix: '/fr', lang: 'fr', label: 'Français' },
  { prefix: '/it', lang: 'it', label: 'Italiano' },
];
const paths = ['/', '/rules/', '/faq/', '/support/'];

const head = (page: Page) =>
  page.evaluate(() => {
    const attribute = (selector: string, name: string) => document.querySelector(selector)?.getAttribute(name) ?? '';
    return {
      title: document.title,
      description: attribute('meta[name="description"]', 'content'),
      canonical: attribute('link[rel="canonical"]', 'href'),
      ogUrl: attribute('meta[property="og:url"]', 'content'),
      alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(
        (link) => `${link.getAttribute('hreflang')} ${link.getAttribute('href')}`,
      ),
    };
  });

for (const path of paths) {
  test(`${path} carries matching metadata in every language`, async ({ page }) => {
    const alternates = [
      ...languages.map(({ prefix, lang }) => `${lang} ${origin}${prefix}${path}`),
      `x-default ${origin}${path}`,
    ];
    const ids: string[][] = [];

    for (const { prefix } of languages) {
      await page.goto(prefix + path);
      const metadata = await head(page);
      const url = `${origin}${prefix}${path}`;

      expect(metadata.canonical).toBe(url);
      expect(metadata.ogUrl).toBe(url);
      expect(metadata.alternates).toEqual(alternates);
      expect(metadata.title).toContain('Damas Evolution');
      expect(metadata.description).not.toBe('');
      ids.push(await page.locator('main [id]').evaluateAll((all) => all.map((item) => item.id)));
    }

    for (const others of ids) expect(others).toEqual(ids[0]);
  });
}

for (const { prefix, lang } of languages) {
  test(`links of the ${lang} pages stay in ${lang}`, async ({ page }) => {
    for (const path of paths) {
      await page.goto(prefix + path);
      const targets = await page
        .locator('a[href^="/"]:not([data-language-link], [href^="/video/"])')
        .evaluateAll((all) => all.map((link) => new URL((link as HTMLAnchorElement).href).pathname));

      expect(targets.length).toBeGreaterThan(0);
      for (const target of targets) expect(paths.map((other) => prefix + other)).toContain(target);
    }
  });
}

test('switches between languages on the same page and section', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/rules/#draws');

  for (const { prefix, label } of [...languages.slice(1), languages[0]!]) {
    await page.locator('[data-language-picker] summary').click();
    await page.getByRole('banner').getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(`${prefix}/rules/#draws`);
  }
});

test('does not redirect according to the browser language', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'fr-FR' });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await context.close();
});

test('keeps the 404 page out of search results', async ({ page }) => {
  await page.goto('/missing/');

  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});
