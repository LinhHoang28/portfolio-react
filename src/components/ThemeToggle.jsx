import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ThemeToggle() {
  const [dark, setDark] = useLocalStorage('dark', false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
      className="cursor-pointer rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      {dark ? '☀️ Chế độ Sáng' : '🌙 Chế độ Tối'}
    </button>
  );
}
