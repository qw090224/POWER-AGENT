'use client';

import { useEffect, useRef, useState } from 'react';
import {
  applyPortalLocale,
  localeStoreKey,
  portalLanguages,
  watchPortalLocale,
  type PortalLang,
} from '@/lib/portal-locale';

function savedLocale(): PortalLang {
  if (typeof window === 'undefined') return 'zh';
  const value = window.localStorage.getItem(localeStoreKey);
  return portalLanguages.some((item) => item.value === value)
    ? (value as PortalLang)
    : 'zh';
}

export default function LocaleSwitch({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [lang, setLang] = useState<PortalLang>(savedLocale);
  const current = useRef(lang);

  useEffect(() => {
    current.current = lang;
    window.localStorage.setItem(localeStoreKey, lang);
    applyPortalLocale(lang);
    window.dispatchEvent(new CustomEvent('chdoi-locale-change', { detail: lang }));
  }, [lang]);

  useEffect(() => {
    const stop = watchPortalLocale(() => current.current);
    const onStorage = () => setLang(savedLocale());
    window.addEventListener('storage', onStorage);
    applyPortalLocale(current.current);
    return () => {
      stop();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return (
    <label className={compact ? 'p-locale compact' : 'p-locale'}>
      <span>{lang === 'zh' ? '语言' : 'Language'}</span>
      <select
        aria-label="语言 / Language"
        onChange={(event) => setLang(event.target.value as PortalLang)}
        value={lang}
      >
        {portalLanguages.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
