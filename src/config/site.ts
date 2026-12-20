import type { Locale } from '@/i18n/config';

export const site = {
  name: 'Damas Evolution',
  developer: 'Leankar.dev',
  developerUrl: 'https://leankar.dev',
  supportEmail: 'leankar.dev@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.leankar.damas_evolution',
  privacyUrl: 'https://leankar-dev.github.io/damas_evolution_privacy_policy/',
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
