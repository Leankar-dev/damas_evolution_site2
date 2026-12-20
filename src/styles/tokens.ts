export interface ThemeColors {
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  accent: string;
  button: string;
  buttonHover: string;
  onButton: string;
  border: string;
  borderQuiet: string;
  boardFrame: string;
  success: string;
  error: string;
}

export const themes: Record<'light' | 'dark', ThemeColors> = {
  light: {
    bg: '#FAF7F2',
    surface: '#F2ECE2',
    text: '#231A13',
    textMuted: '#5E5247',
    accent: '#7A4E2D',
    button: '#8B5E3C',
    buttonHover: '#66401F',
    onButton: '#FFFFFF',
    border: '#948472',
    borderQuiet: '#E6DDD0',
    boardFrame: '#5C3A22',
    success: '#2F6B3A',
    error: '#A1271E',
  },
  dark: {
    bg: '#15120F',
    surface: '#201B17',
    text: '#F1EBE3',
    textMuted: '#B8ADA1',
    accent: '#D4A56A',
    button: '#D4A56A',
    buttonHover: '#E3BD8A',
    onButton: '#1E140A',
    border: '#7A6E62',
    borderQuiet: '#3A322B',
    boardFrame: '#3A2717',
    success: '#93D19E',
    error: '#FFB4A9',
  },
};

export const boardColors = {
  squareLight: '#E8C99A',
  squareDark: '#8B5E3C',
  pieceRed: '#B3261E',
  pieceBlue: '#3B7CB8',
  pieceRing: '#F5EDD5',
  king: '#FFD700',
  markerInk: '#1E140A',
  coordinates: '#F5EDD5',
} as const;

function declarations(colors: ThemeColors): string {
  return Object.entries(colors)
    .map(([name, value]) => `--tok-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value}`)
    .join(';');
}

export function themeCss(): string {
  const light = `color-scheme:light;${declarations(themes.light)}`;
  const dark = `color-scheme:dark;${declarations(themes.dark)}`;
  return [
    `:root{${light};--board-ink:${boardColors.markerInk};--board-ring:${boardColors.pieceRing}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme='light']){${dark}}}`,
    `:root[data-theme='dark']{${dark}}`,
  ].join('');
}
