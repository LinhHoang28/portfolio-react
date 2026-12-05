import { useLanguage } from '../hooks/useLanguage';

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <button
      type="button"
      aria-pressed={isEn}
      aria-label={isEn ? t('a11y.switchToVi') : t('a11y.switchToEn')}
      onClick={() => setLang(isEn ? 'vi' : 'en')}
      className="cursor-pointer rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      {t('common.langSwitch')}
    </button>
  );
}
