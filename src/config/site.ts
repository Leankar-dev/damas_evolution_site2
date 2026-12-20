import type { Locale } from '@/i18n/config';

export const site = {
  name: 'Damas Evolution',
  developer: 'Leankar.dev',
  minimumAndroid: '7.0',
  developerUrl: 'https://leankar.dev',
  supportEmail: 'leankar.dev@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution',
  privacyUrl: 'https://leankar-dev.github.io/damas_evolution_privacy_policy/',
  video: {
    source: '/video/damas-evolution.mp4',
    poster: '/video/damas-evolution-poster.jpg',
    uploadDate: '2026-10-22',
    duration: 'PT1M14S',
  },
} as const;

export const mainSitePaths: Record<Locale, string> = {
  'pt-br': '/',
  en: '/en/',
  es: '/es/',
  fr: '/en/',
  it: '/en/',
};

export const privacyAnchors: Record<Locale, string> = {
  'pt-br': 'português',
  en: 'english',
  es: 'español',
  fr: 'français',
  it: 'italiano',
};
