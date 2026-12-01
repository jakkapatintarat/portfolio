export type Locale = 'th' | 'en';

export type LocalizedText = Record<Locale, string>;

/**
 * Resolves a bilingual text object to the requested locale string.
 */
export function resolveLocalizedText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
