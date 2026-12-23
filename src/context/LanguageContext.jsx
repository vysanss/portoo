import { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext } from '../hooks/useLanguage';
import { languages, translations } from '../i18n/translations';

const STORAGE_KEY = 'language';
const DEFAULT_LANG = 'id';

// Font Jepang/Korea baru diunduh saat bahasanya dipilih.
const fontUrls = {
  ja: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&display=swap',
  ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700;800&display=swap',
};

const getInitialLang = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return languages.some(({ code }) => code === saved) ? saved : DEFAULT_LANG;
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);

    const href = fontUrls[lang];
    if (href && !document.querySelector(`link[href="${href}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    }
  }, [lang]);

  // Teks Indonesia adalah kuncinya; tanpa terjemahan, teks asli yang tampil.
  const t = useCallback(
    (source, vars) => {
      const index = languages.find(({ code }) => code === lang).index;
      const text = translations[source]?.[index] ?? source;
      return vars ? text.replace(/\{(\w+)\}/g, (match, key) => vars[key] ?? match) : text;
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, t, locale: languages.find(({ code }) => code === lang).locale }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
