import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const square = (page: Page, name: string) =>
  page.locator(`[data-square="${(Number(name[1]) - 1) * 8 + name.charCodeAt(0) - 97}"]`);
const feedback = (page: Page) => page.locator('#trainer [data-tone]:visible [data-feedback-title]');
const sceneTitle = (page: Page) => page.locator('[data-scene-title]');

async function play(page: Page, ...names: string[]) {
  for (const name of names) await square(page, name).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('solves the six positions with the mouse and then offers the app', async ({ page }) => {
  const solutions = [['c3', 'b4'], ['c3', 'e5'], ['c3', 'e5', 'g3'], ['c3', 'e5', 'c7'], ['c7', 'b8'], ['a1', 'g7']];

  for (const [index, moves] of solutions.entries()) {
    await play(page, ...moves);
    await expect(feedback(page)).toHaveText('Lance certo');
    if (index < solutions.length - 1) await page.getByRole('button', { name: 'Próxima' }).click();
  }

  await expect(page.locator('[data-finished]')).toBeVisible();
  await expect(square(page, 'g7')).toHaveAccessibleName('g7, dama vermelha, selecionada');
});

test('returns the piece and says why a move is refused', async ({ page }) => {
  await page.getByRole('button', { name: 'Posição 4 de 6' }).click();
  await play(page, 'c3', 'a5');

  await expect(feedback(page)).toHaveText('Outro caminho captura mais peças');
  await expect(square(page, 'c3')).toHaveAccessibleName('c3, peça vermelha');
  await expect(square(page, 'a5')).toHaveAccessibleName('a5, vazia, lance recusado');
});

test('gives the capturing pieces first and the destinations on the second hint', async ({ page }) => {
  await page.getByRole('button', { name: 'Posição 2 de 6' }).click();
  const hint = page.getByRole('button', { name: 'Dica' });

  await hint.click();
  await expect(square(page, 'c3')).toHaveAccessibleName('c3, peça vermelha, deve capturar');
  await expect(square(page, 'e5')).toHaveAccessibleName('e5, vazia');
  await hint.click();
  await expect(square(page, 'e5')).toHaveAccessibleName('e5, vazia, destino');
});

test('works with the keyboard alone', async ({ page }) => {
  await square(page, 'c3').focus();
  await page.keyboard.press('Enter');
  await expect(square(page, 'c3')).toHaveAccessibleName('c3, peça vermelha, selecionada');
  await page.keyboard.press('Escape');
  await expect(square(page, 'c3')).toHaveAccessibleName('c3, peça vermelha');

  await page.keyboard.press(' ');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowRight');
  await expect(square(page, 'd4')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(feedback(page)).toHaveText('Lance certo');
});

for (const scheme of ['light', 'dark'] as const) {
  test(`stays accessible in every board state in the ${scheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const violations = async () => (await new AxeBuilder({ page }).include('#trainer').analyze()).violations;
    await page.getByRole('button', { name: 'Posição 3 de 6' }).click();
    await page.getByRole('button', { name: 'Dica' }).click();
    await page.getByRole('button', { name: 'Dica' }).click();
    expect(await violations()).toEqual([]);

    await play(page, 'c3', 'e5');
    await expect(square(page, 'c3')).toHaveAccessibleName('c3, vazia, salto 1');
    expect(await violations()).toEqual([]);

    await play(page, 'g3');
    expect(await violations()).toEqual([]);

    await page.getByRole('button', { name: 'Posição 6 de 6' }).click();
    await play(page, 'h2', 'g3');
    expect(await violations()).toEqual([]);
  });
}

test('stores nothing and sends nothing while playing', async ({ page, context }) => {
  await page.waitForLoadState('networkidle');
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));

  await play(page, 'c3', 'b4');
  await page.getByRole('button', { name: 'Próxima' }).click();
  await play(page, 'c3', 'e5');

  expect(requests.filter((url) => !url.includes('/_astro/'))).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(await context.cookies()).toEqual([]);
});

test.describe('by touch', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 700 } });

  test('plays on a 320px screen', async ({ page }) => {
    await square(page, 'c3').tap();
    await square(page, 'd4').tap();

    await expect(feedback(page)).toHaveText('Lance certo');
    expect((await square(page, 'd4').boundingBox())!.width).toBeGreaterThanOrEqual(24);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('shows the six positions with their answers', async ({ page }) => {
    await page.goto('/');
    const list = page.locator('[data-trainer-static]');

    await expect(list.getByRole('img')).toHaveCount(6);
    await expect(list.getByRole('heading', { level: 3 })).toHaveCount(6);
    await expect(page.locator('[data-trainer]')).toBeHidden();
    await expect(sceneTitle(page)).toBeHidden();
  });
});
