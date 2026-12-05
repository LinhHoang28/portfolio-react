import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={isDark ? t('a11y.switchToLight') : t('a11y.switchToDark')}
      onClick={toggleTheme}
      className="cursor-pointer rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      {isDark ? t('common.lightMode') : t('common.darkMode')}
    </button>
  );
}
