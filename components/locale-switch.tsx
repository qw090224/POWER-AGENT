'use client';

import { useLocale } from './locale-provider';
import { isLocale, languageNames, locales } from '@/lib/i18n';

export default function LocaleSwitch({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useLocale();

  return (
    <label className={compact ? 'p-locale compact' : 'p-locale'}>
      <span>{t('语言')}</span>
      <select
        value={locale}
        onChange={(e) => {
          if (isLocale(e.target.value)) setLocale(e.target.value);
        }}
        aria-label={t('语言')}
      >
        {locales.map((v) => (
          <option value={v} key={v} lang={v}>
            {languageNames[v]}
          </option>
        ))}
      </select>
    </label>
  );
}
