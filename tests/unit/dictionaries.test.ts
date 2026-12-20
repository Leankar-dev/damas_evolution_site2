import { describe, expect, it } from 'vitest';
import { localeMeta, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/utils';

function flatten(value: object, prefix = ''): [string, string][] {
  return Object.entries(value).flatMap(([key, entry]) =>
    typeof entry === 'string' ? [[prefix + key, entry]] : flatten(entry as object, `${prefix}${key}.`),
  );
}

const variables = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const reference = flatten(getDictionary('pt-br'));

describe.each(locales)('%s dictionary', (locale) => {
  const entries = flatten(getDictionary(locale));

  it('has the same keys and variables as the reference, with no empty text', () => {
    expect(entries.map(([key]) => key)).toEqual(reference.map(([key]) => key));
    entries.forEach(([, text], index) => {
      expect(text.trim()).not.toBe('');
      expect(variables(text)).toEqual(variables(reference[index]![1]));
    });
  });

  it('starts the language button name with its visible code', () => {
    expect(getDictionary(locale).header.languageButton.startsWith(`${localeMeta[locale].short}, `)).toBe(true);
  });
});
