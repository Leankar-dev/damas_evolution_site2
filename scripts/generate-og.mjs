import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));

const server = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  resolve: { alias: { '@': `${root}src` } },
});

const dataUrl = async (path, mime) => `data:${mime};base64,${(await readFile(`${root}${path}`)).toString('base64')}`;

const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

const literata = (weight) => dataUrl(`node_modules/@fontsource/literata/files/literata-latin-${weight}-normal.woff2`, 'font/woff2');

const template = ({ size, colors, frame, fonts, symbol, board, lang, name, headline, note, developer }) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: Literata; font-weight: 600; src: url(${fonts.semibold}) format('woff2'); }
@font-face { font-family: Literata; font-weight: 700; src: url(${fonts.bold}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body {
  width: ${size.width}px;
  height: ${size.height}px;
  display: grid;
  grid-template-columns: 1fr 486px;
  align-items: center;
  gap: 56px;
  padding: 0 72px;
  background: ${colors.bg};
  color: ${colors.text};
  font-family: Literata, serif;
  overflow: hidden;
}
.copy { display: grid; justify-items: start; gap: 24px; min-width: 0; }
.name { font-size: 64px; font-weight: 700; line-height: 1.1; white-space: nowrap; }
.rule { width: 100%; border-top: 6px double ${colors.border}; }
.headline { font-size: 44px; font-weight: 600; line-height: 1.25; }
.note { font-size: 24px; font-weight: 600; line-height: 1.4; color: ${colors.textMuted}; }
.developer { font-size: 22px; font-weight: 700; color: ${colors.accent}; }
.board { padding: 19px; border-radius: 8px; background: ${frame}; }
.board svg { display: block; width: 448px; height: 448px; }
</style>
</head>
<body>
<div class="copy">
  <img src="${symbol}" alt="" width="128" height="88">
  <p class="name">${escapeHtml(name)}</p>
  <div class="rule"></div>
  <p class="headline">${escapeHtml(headline)}</p>
  <p class="note">${escapeHtml(note)}</p>
  <p class="developer">${escapeHtml(developer)}</p>
</div>
<div class="board">${board}</div>
</body>
</html>`;

let browser;

try {
  const load = (path) => server.ssrLoadModule(path);
  const { locales, localeMeta } = await load('/src/i18n/config.ts');
  const { getDictionary } = await load('/src/i18n/utils.ts');
  const { site } = await load('/src/config/site.ts');
  const { themes } = await load('/src/styles/tokens.ts');
  const { ogImage } = await load('/src/lib/seo.ts');
  const { cellArt, cellSize, squareFill } = await load('/src/lib/board-art.ts');
  const { boardRows } = await load('/src/lib/board-text.ts');
  const { initialPosition } = await load('/src/rules/board.ts');

  const { board } = initialPosition();
  const cells = boardRows.flatMap((row, y) =>
    row.map(
      (square, x) =>
        `<svg x="${x * cellSize}" y="${y * cellSize}" width="${cellSize}" height="${cellSize}"><rect width="${cellSize}" height="${cellSize}" fill="${squareFill(square)}"/>${cellArt(board[square])}</svg>`,
    ),
  );
  const boardSvg = `<svg viewBox="0 0 ${8 * cellSize} ${8 * cellSize}">${cells.join('')}</svg>`;

  const fonts = { semibold: await literata(600), bold: await literata(700) };
  const symbol = await dataUrl('src/assets/brand/app-symbol.svg', 'image/svg+xml');
  const size = { width: ogImage.width, height: ogImage.height };

  await mkdir(`${root}public/og`, { recursive: true });
  browser = await chromium.launch();
  const tab = await browser.newPage({ viewport: size });

  for (const locale of locales) {
    const t = getDictionary(locale);
    await tab.setContent(
      template({
        size,
        colors: themes.light,
        frame: themes.light.boardFrame,
        fonts,
        symbol,
        board: boardSvg,
        lang: localeMeta[locale].lang,
        name: site.name,
        headline: t.hero.title,
        note: t.common.ctaText,
        developer: site.developer,
      }),
    );
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: `${root}public${ogImage.path(locale)}`, type: 'jpeg', quality: 86 });
    console.log(`public${ogImage.path(locale)}`);
  }
} finally {
  await browser?.close();
  await server.close();
}
