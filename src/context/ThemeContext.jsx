import { useCallback, useEffect, useMemo } from 'react';
import { ThemeContext } from './themeStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

function getPreferredTheme() {
  try {
    const legacyDark = localStorage.getItem('dark');
    if (legacyDark !== null) {
      return JSON.parse(legacyDark) === true ? 'dark' : 'light';
    }
  } catch {
    // Bỏ qua nếu localStorage bị chặn
  }

  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', getPreferredTheme);
  const isDark = theme === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', isDark);
  }, [theme, isDark]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, isDark, setTheme, toggleTheme }),
    [theme, isDark, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
