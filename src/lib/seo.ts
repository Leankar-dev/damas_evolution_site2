import { site } from '@/config/site';
import { defaultLocale, localeMeta, locales, type Locale } from '@/i18n/config';
import { getDictionary, localizedPath, type Page } from '@/i18n/utils';

export function pageMetadata(locale: Locale, page: Page, origin: string | URL) {
  const url = (target: Locale) => new URL(localizedPath(target, page), origin).href;

  return {
    ...getDictionary(locale).meta[page],
    siteName: site.name,
    canonical: url(locale),
    alternates: [
      ...locales.map((option) => ({ hreflang: localeMeta[option].lang, href: url(option) })),
      { hreflang: 'x-default', href: url(defaultLocale) },
    ],
    ogLocale: localeMeta[locale].ogLocale,
    ogAlternateLocales: locales.filter((option) => option !== locale).map((option) => localeMeta[option].ogLocale),
  };
}

export type PageMetadata = ReturnType<typeof pageMetadata>;
