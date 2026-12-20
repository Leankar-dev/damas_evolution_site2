import { expect, test } from '@playwright/test';

const versions = [
  { path: '/', badge: 'Disponível no Google Play', notice: 0 },
  { path: '/en/', badge: 'Get it on Google Play', notice: 2 },
  { path: '/es/', badge: 'Disponible en Google Play', notice: 2 },
  { path: '/fr/', badge: 'Disponible sur Google Play', notice: 2 },
  { path: '/it/', badge: 'Disponibile su Google Play', notice: 2 },
];
const sections = ['trainer', 'features', 'rules-summary', 'privacy', 'gallery', 'video', 'requirements', 'about', 'faq'];

for (const { path, badge, notice } of versions) {
  test.describe(path, () => {
    test('shows the store badge without scrolling on a small phone', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 640 });
      await page.goto(path);
      const image = page.getByRole('img', { name: badge }).first();

      const box = (await image.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(640);
    });

    test('has every section, loads every image and warns about Portuguese screens', async ({ page }) => {
      await page.goto(path);

      for (const id of sections) await expect(page.locator(`section#${id}`)).toHaveCount(1);
      await expect(page.locator('[data-portuguese-notice]')).toHaveCount(notice);

      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth), { timeout: 15_000 })
          .toBeGreaterThan(0);
      }
    });
  });
}

test('offers the video without autoplay, with a transcript and matching structured data', async ({ page, request }) => {
  await page.goto('/');
  const video = page.locator('video');

  await expect(video).toHaveAttribute('preload', 'none');
  await expect(video).not.toHaveAttribute('autoplay');
  for (const url of [await video.getAttribute('poster'), await video.locator('source').getAttribute('src')]) {
    expect((await request.head(url!)).status()).toBe(200);
  }

  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
  const data = graph.find((item: Record<string, string>) => item['@type'] === 'VideoObject');
  const lines = await page.locator('[data-transcript] li').allTextContents();
  expect(data).toMatchObject({ '@type': 'VideoObject', uploadDate: '2026-10-22', duration: 'PT1M14S' });
  expect(data.transcript).toBe(lines.join(' '));
});
