export type Language = 'en' | 'pt';

export interface LanguageOption {
  code: Language;
  label: string;
  name: string;
  htmlLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'pt', label: 'PT', name: 'Português', htmlLang: 'pt-BR' },
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en' }
];

export const DEFAULT_LANGUAGE: Language = 'en';

/** Data with fields shared by every language plus per-language text. */
export type Localized<TShared, TText> = TShared & { [L in Language]: TText };

export function localize<TShared extends object, TText extends object>(
  item: Localized<TShared, TText>,
  language: Language
): TShared & TText {
  const { en: _en, pt: _pt, ...shared } = item as TShared & { en: TText; pt: TText };
  return { ...(shared as TShared), ...item[language] };
}
