import { useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle.jsx';

export function Header({ brandName = 'Portfolio', navItems = [], activeSection = '' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/85">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-700 focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Bỏ qua điều hướng
      </a>

      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-slate-900 no-underline dark:text-slate-100"
        >
          {brandName}
        </a>

        <div className="flex items-center gap-2 md:order-3">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand-500 md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Điều hướng chính"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } w-full flex-col gap-2 border-t border-slate-200 pt-3 text-sm font-medium md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:border-0 md:pt-0 dark:border-slate-800`}
        >
          {navItems.map((item) => {
            const isActive = item.id === activeSection;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
                className={
                  isActive
                    ? 'rounded-md px-2 py-1 font-semibold text-brand-700 no-underline dark:text-brand-500'
                    : 'rounded-md px-2 py-1 text-slate-600 no-underline transition hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-500'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
