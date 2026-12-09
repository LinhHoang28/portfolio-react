import { useLanguage } from '../hooks/useLanguage';
import { GlobeIcon } from './Icons.jsx';

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <button
      type="button"
      aria-pressed={isEn}
      aria-label={isEn ? t('a11y.switchToVi') : t('a11y.switchToEn')}
      onClick={() => setLang(isEn ? 'vi' : 'en')}
      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 font-mono text-xs font-semibold text-slate-700 transition duration-200 hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-500"
    >
      <GlobeIcon className="h-3.5 w-3.5" />
      <span>{t('common.langSwitch')}</span>
    </button>
  );
}
