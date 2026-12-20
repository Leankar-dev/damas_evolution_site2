import { describe, expect, it } from 'vitest';
import { boardColors as board, themeCss, themes } from '@/styles/tokens';

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe.each(Object.entries(themes))('%s theme', (_, theme) => {
  it.each(['text', 'textMuted', 'accent', 'success', 'error'] as const)('keeps %s readable', (token) => {
    expect(contrast(theme[token], theme.bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme[token], theme.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the button label readable at rest and on hover', () => {
    expect(contrast(theme.onButton, theme.button)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme.onButton, theme.buttonHover)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps control borders visible', () => {
    expect(contrast(theme.border, theme.bg)).toBeGreaterThanOrEqual(3);
    expect(contrast(theme.border, theme.surface)).toBeGreaterThanOrEqual(3);
  });

  it('keeps the board coordinates readable', () => {
    expect(contrast(board.coordinates, theme.boardFrame)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('board', () => {
  it.each([
    [board.pieceRing, board.squareDark],
    [board.pieceRing, board.pieceRed],
    [board.pieceRing, board.pieceBlue],
    [board.markerInk, board.squareLight],
    [board.markerInk, board.squareDark],
    [board.markerInk, board.pieceRing],
    [board.king, board.pieceRed],
    [board.king, board.markerInk],
  ])('separates %s from %s', (foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3);
  });
});

describe('theme variables', () => {
  it('follows the system unless a theme was chosen', () => {
    const css = themeCss();

    expect(css).toContain(`:root{color-scheme:light;--tok-bg:${themes.light.bg}`);
    expect(css).toContain("@media (prefers-color-scheme:dark){:root:not([data-theme='light'])");
    expect(css).toContain(`:root[data-theme='dark']{color-scheme:dark;--tok-bg:${themes.dark.bg}`);
    expect(css).toContain(`--tok-on-button:${themes.light.onButton}`);
  });
});
