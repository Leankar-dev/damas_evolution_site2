import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const versions = [
  { prefix: '', lang: 'pt-BR', rules: 'Regras das damas brasileiras', faq: 'Perguntas frequentes', support: 'Suporte', missing: 'Página não encontrada', home: 'https://leankar.dev/' },
  { prefix: '/en', lang: 'en', rules: 'Brazilian checkers rules', faq: 'Frequently asked questions', support: 'Support', missing: 'Page not found', home: 'https://leankar.dev/en/' },
  { prefix: '/es', lang: 'es', rules: 'Reglas de las damas brasileñas', faq: 'Preguntas frecuentes', support: 'Soporte', missing: 'Página no encontrada', home: 'https://leankar.dev/es/' },
  { prefix: '/fr', lang: 'fr', rules: 'Règles des dames brésiliennes', faq: 'Questions fréquentes', support: 'Assistance', missing: 'Page introuvable', home: 'https://leankar.dev/en/' },
  { prefix: '/it', lang: 'it', rules: 'Regole della dama brasiliana', faq: 'Domande frequenti', support: 'Assistenza', missing: 'Pagina non trovata', home: 'https://leankar.dev/en/' },
];
const pages = ['rules', 'faq', 'support'] as const;

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const violations = async (page: Page) => (await new AxeBuilder({ page }).analyze()).violations;

for (const version of versions) {
  const { prefix, lang } = version;

  for (const name of pages) {
    const path = `${prefix}/${name}/`;

    test.describe(path, () => {
      test('is published with its own heading', async ({ page }) => {
        const response = await page.goto(path);

        expect(response?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(version[name]);
      });

      test('does not scroll sideways on narrow screens or with large text', async ({ page }) => {
        for (const width of [320, 768, 1024, 1440]) {
          await page.setViewportSize({ width, height: 700 });
          await page.goto(path);
          expect(await overflow(page)).toBe(0);
        }
        await page.setViewportSize({ width: 320, height: 700 });
        await page.addStyleTag({ content: 'html { font-size: 200% }' });
        expect(await overflow(page)).toBe(0);
      });

      for (const scheme of ['light', 'dark'] as const) {
        test(`has no accessibility violations in the ${scheme} theme`, async ({ page }) => {
          await page.emulateMedia({ colorScheme: scheme });
          await page.setViewportSize({ width: 390, height: 844 });
          await page.goto(path);
          await page.locator('details').evaluateAll((all) => all.forEach((item) => item.setAttribute('open', '')));

          expect(await violations(page)).toEqual([]);
        });
      }
    });
  }

  test.describe(`the 404 page under ${prefix || '/'}`, () => {
    test('answers in the language of the address', async ({ page }) => {
      const response = await page.goto(`${prefix}/missing-page/`);

      expect(response?.status()).toBe(404);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(version.missing);
      await expect(page.locator('[data-leankar-link]')).toHaveAttribute('href', version.home);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      expect(await violations(page)).toEqual([]);
    });
  });
}

test('the 404 page shows every language without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/missing-page/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(versions.map(({ missing }) => missing));
  await context.close();
});

test('the sitemap lists the internal pages and leaves the 404 out', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();

  for (const { prefix } of versions) {
    for (const name of pages) expect(sitemap).toContain(`<loc>http://localhost:4321${prefix}/${name}/</loc>`);
  }
  expect(sitemap).not.toContain('404');
});

test('every internal link and anchor leads somewhere', async ({ page }) => {
  const paths = versions.flatMap(({ prefix }) => ['/', ...pages.map((name) => `/${name}/`)].map((path) => prefix + path));
  const ids = new Map<string, string[]>();
  const links = new Set<string>();

  for (const path of paths) {
    await page.goto(path);
    ids.set(path, await page.locator('[id]').evaluateAll((all) => all.map((item) => item.id)));
    const hrefs = await page.locator('a[href^="/"]:not([href^="/video/"]), a[href^="#"]').evaluateAll((all) =>
      all.map((item) => (item as HTMLAnchorElement).pathname + (item as HTMLAnchorElement).hash),
    );
    hrefs.forEach((href) => links.add(href));
  }

  const broken = [...links].filter((link) => {
    const [path, hash] = link.split('#') as [string, string | undefined];
    return !ids.has(path) || (hash !== undefined && !ids.get(path)!.includes(hash));
  });
  expect(broken).toEqual([]);
});

test('shows one diagram per chapter and the table of endings on the rules page', async ({ page }) => {
  await page.goto('/rules/');

  await expect(page.getByRole('figure')).toHaveCount(8);
  await expect(page.locator('tbody tr')).toHaveCount(6);
});

test('jumps to a chapter from the index without the header covering its title', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/rules/');
  await page.getByRole('navigation', { name: 'Índice' }).getByRole('link', { name: 'Promoção' }).click();
  const header = (await page.locator('header').boundingBox())!;
  const heading = page.getByRole('heading', { name: 'Promoção' });

  await expect(page).toHaveURL('/rules/#promotion');
  await expect(heading).toBeInViewport();
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(header.height);
});

test('opens an answer with the keyboard and keeps the page when changing language', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/faq/');
  const answer = page.getByText('Android 7.0 ou superior.');

  await expect(answer).toBeHidden();
  await page.locator('summary', { hasText: 'Qual Android preciso ter?' }).press('Enter');
  await expect(answer).toBeVisible();
  await page.locator('[data-language-picker] summary').click();
  await page.getByRole('banner').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/faq/');
});

test('offers support by e-mail only', async ({ page }) => {
  await page.goto('/support/');

  await expect(page.locator('[data-support-button]')).toHaveAttribute('href', /^mailto:[^?]+\?subject=/);
  await expect(page.locator('form')).toHaveCount(0);
});

test('points each trainer position to its chapter of the rules', async ({ page }) => {
  await page.goto('/en/');
  const link = page.locator('[data-trainer] [data-scene-rule]');

  await expect(link).toHaveAttribute('href', '/en/rules/#movement');
  await page.locator('[data-step="5"]').click();
  await expect(link).toHaveAttribute('href', '/en/rules/#flying-king');
});
