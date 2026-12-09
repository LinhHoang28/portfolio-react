import { useCallback, useEffect, useMemo } from 'react';
import { LanguageContext } from './languageStore';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { translations } from '../i18n/translations';

function getInitialLang() {
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('vi')) {
    return 'vi';
  }
  return 'en';
}

function resolveKey(dict, path) {
  return path.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), dict);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useLocalStorage('lang', getInitialLang);
  const safeLang = lang === 'en' ? 'en' : 'vi';

  const t = useCallback(
    (key, vars) => {
      const dict = translations[safeLang] ?? translations.vi;
      let val = resolveKey(dict, key);
      if (typeof val !== 'string') {
        if (import.meta.env?.DEV) {
          console.warn(`[i18n] Missing translation key: "${key}" for "${safeLang}"`);
        }
        return key;
      }
      if (vars && typeof vars === 'object') {
        for (const [k, v] of Object.entries(vars)) {
          val = val.replaceAll(`{${k}}`, String(v ?? ''));
        }
      }
      return val;
    },
    [safeLang],
  );

  const pick = useCallback(
    (value) => {
      if (value == null) return '';
      if (typeof value === 'string') return value;
      if (typeof value === 'object') {
        return value[safeLang] ?? value.vi ?? value.en ?? '';
      }
      return String(value);
    },
    [safeLang],
  );

  const formatDate = useCallback(
    (isoString) => {
      if (!isoString) return '';
      try {
        return new Date(isoString).toLocaleDateString(safeLang === 'en' ? 'en-US' : 'vi-VN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
      } catch {
        return '';
      }
    },
    [safeLang],
  );

  useEffect(() => {
    document.documentElement.lang = safeLang;
    document.title = t('common.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('common.metaDescription'));
    }
  }, [safeLang, t]);

  const contextValue = useMemo(
    () => ({ lang: safeLang, setLang, t, pick, formatDate }),
    [safeLang, setLang, t, pick, formatDate],
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}
