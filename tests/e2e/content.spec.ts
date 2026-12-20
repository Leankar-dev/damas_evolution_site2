import { expect, test } from '@playwright/test';
import { findForbidden } from '../forbidden';

const prefixes = ['', '/en', '/es', '/fr', '/it'];
const paths = ['/', '/rules/', '/faq/', '/support/'];

for (const prefix of prefixes) {
  test(`publishes no forbidden claim under ${prefix || '/'}`, async ({ page }) => {
    for (const path of [...paths, '/missing/']) {
      await page.goto(prefix + path);
      const published = await page.evaluate(() => {
        const body = document.body.cloneNode(true) as HTMLElement;
        body.querySelectorAll('script:not([type="application/ld+json"]), style').forEach((item) => item.remove());
        const attributes = [...document.querySelectorAll('[alt], [aria-label], meta[content], [data-text]')].flatMap(
          (item) => ['alt', 'aria-label', 'content', 'data-text'].map((name) => item.getAttribute(name) ?? ''),
        );
        const structured = [...document.querySelectorAll('script[type="application/ld+json"]')].map(
          (item) => item.textContent,
        );
        const blocks = [...body.querySelectorAll('*')].flatMap((item) =>
          [...item.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent),
        );
        return [document.title, ...blocks, ...attributes, ...structured].join('\n');
      });

      expect(published.length).toBeGreaterThan(100);
      expect(findForbidden(published), prefix + path).toEqual([]);
    }
  });
}
