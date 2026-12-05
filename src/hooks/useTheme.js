import { useContext } from 'react';
import { ThemeContext } from '../context/themeStore';

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme phải được sử dụng bên trong ThemeProvider');
  }
  return ctx;
}
