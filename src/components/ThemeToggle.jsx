import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';
import { MoonIcon, SunIcon } from './Icons.jsx';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={isDark ? t('a11y.switchToLight') : t('a11y.switchToDark')}
      onClick={toggleTheme}
      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 text-xs font-medium text-slate-700 transition duration-200 hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-500"
    >
      {isDark ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
      <span className="hidden lg:inline">{isDark ? t('common.lightMode') : t('common.darkMode')}</span>
    </button>
  );
}
