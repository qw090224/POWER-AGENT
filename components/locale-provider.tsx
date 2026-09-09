'use client';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createTranslator,
  isLocale,
  intlLocales,
  type Locale,
} from '@/lib/i18n';
const LocaleContext = createContext({
  locale: 'zh' as Locale,
  setLocale: (_v: Locale) => {},
  t: createTranslator('zh'),
  intlLocale: 'zh-CN',
});
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setValue] = useState<Locale>('zh');
  useEffect(() => {
    try {
      const v = localStorage.getItem('chdoi-locale');
      if (isLocale(v)) setValue(v);
    } catch {}
    const sync = (e: StorageEvent) => {
      if (e.key === 'chdoi-locale')
        setValue(isLocale(e.newValue) ? e.newValue : 'zh');
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const setLocale = (v: Locale) => {
    setValue(v);
    try {
      localStorage.setItem('chdoi-locale', v);
    } catch {}
  };
  const t = useMemo(() => createTranslator(locale), [locale]);
  useEffect(() => {
    document.documentElement.lang = intlLocales[locale];
    document.title = t('华电国际业务协同平台') + ' | CHDOI';
  }, [locale, t]);
  useEffect(() => {
    const message = (
      field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    ) => {
      field.setCustomValidity('');
      const v = field.validity;
      if (v.valid) return;
      field.setCustomValidity(
        t(
          v.valueMissing
            ? '请填写此字段'
            : v.typeMismatch &&
                field instanceof HTMLInputElement &&
                field.type === 'email'
              ? '请输入有效邮箱地址'
              : v.typeMismatch &&
                  field instanceof HTMLInputElement &&
                  field.type === 'url'
                ? '请输入有效网址'
                : '请输入有效值',
        ),
      );
    };
    const field = (target: EventTarget | null) =>
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement;
    const invalid = (e: Event) => {
      if (field(e.target)) message(e.target as HTMLInputElement);
    };
    const clear = (e: Event) => {
      if (field(e.target)) (e.target as HTMLInputElement).setCustomValidity('');
    };
    document.querySelectorAll('input,textarea,select').forEach((node) => {
      const el = node as HTMLInputElement;
      if (el.validity.customError) message(el);
    });
    document.addEventListener('invalid', invalid, true);
    document.addEventListener('input', clear, true);
    document.addEventListener('change', clear, true);
    return () => {
      document.removeEventListener('invalid', invalid, true);
      document.removeEventListener('input', clear, true);
      document.removeEventListener('change', clear, true);
    };
  }, [t]);
  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, t, intlLocale: intlLocales[locale] }}
    >
      {children}
    </LocaleContext.Provider>
  );
}
export function useLocale() {
  return useContext(LocaleContext);
}
