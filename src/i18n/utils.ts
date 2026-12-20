import { mainSitePaths, privacyAnchors, site } from '@/config/site';
import { defaultLocale, locales, type Locale } from './config';

export type Page = 'home' | 'rules' | 'faq' | 'support';

export function localizedPath(locale: Locale, page: Page, hash = ''): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const path = page === 'home' ? '/' : `/${page}/`;
  return `${prefix}${path}${hash ? `#${hash}` : ''}`;
}

export function getLocalePaths() {
  return locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}

export function mainSiteUrl(locale: Locale): string {
  return new URL(mainSitePaths[locale], site.developerUrl).href;
}

export function privacyPolicyUrl(locale: Locale): string {
  return `${site.privacyUrl}#${privacyAnchors[locale]}`;
}
