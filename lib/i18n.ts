import en from '../locales/en.json';
import ro from '../locales/ro.json';
import id from '../locales/id.json';
import ru from '../locales/ru.json';
import extra from '../locales/extra.json';
export const locales = ['zh', 'en', 'ro', 'id', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const languageNames: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ro: 'Română',
  id: 'Bahasa Indonesia',
  ru: 'Русский',
};
export const intlLocales: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en-GB',
  ro: 'ro-RO',
  id: 'id-ID',
  ru: 'ru-RU',
};
export function isLocale(v: unknown): v is Locale {
  return typeof v === 'string' && (locales as readonly string[]).includes(v);
}
const dictionaries: Record<string, Record<string, string>> = {
  zh: {},
  en: { ...en },
  ro: { ...ro },
  id: { ...id },
  ru: { ...ru },
};
extra.forEach(([key, ...values]) =>
  locales.forEach((lang, i) => {
    dictionaries[lang][key] = values[i];
  }),
);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const patterns = Object.fromEntries(
  Object.entries(dictionaries).map(([lang, dict]) => [
    lang,
    new RegExp(
      Object.keys(dict)
        .filter((k) => k.trim())
        .sort((a, b) => b.length - a.length)
        .map(escape)
        .join('|'),
      'g',
    ),
  ]),
);
export function createTranslator(locale: Locale) {
  const dict = dictionaries[locale];
  function t<T>(value: T): T {
    if (Array.isArray(value)) return value.map((v) => t(v)) as T;
    if (typeof value !== 'string') return value;
    if (Object.hasOwn(dict, value)) return dict[value] as T;
    const trimmed = value.trim();
    if (Object.hasOwn(dict, trimmed))
      return value.replace(trimmed, dict[trimmed]) as T;
    if (locale === 'zh') return value;
    // Only fixed Chinese fragments are localized. Identifiers, units and unknown user text stay intact.
    if (!/[\u3400-\u9fff]/.test(value)) return value;
    const translated = value.replace(patterns[locale], (key) => dict[key]);
    // Do not partially rewrite unknown user-entered Chinese text.
    return (/[\u3400-\u9fff]/.test(translated) ? value : translated) as T;
  }
  return t;
}
