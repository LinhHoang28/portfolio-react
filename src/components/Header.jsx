import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import { LanguageToggle } from './LanguageToggle.jsx';

export function Header({ brandName = 'Portfolio', navItems = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const isHome = pathname === '/';
  const activeSection = useActiveSection(
    isHome ? navItems.map((item) => item.id) : [],
  );

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/85">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-700 focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {t('a11y.skipToContent')}
      </a>

      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-lg font-bold tracking-tight text-slate-900 no-underline dark:text-slate-100"
        >
          {brandName}
        </Link>

        <div className="flex items-center gap-2 md:order-3">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-brand-500 md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label={t('a11y.mainNav')}
          className={`${
            menuOpen ? 'flex mobile-menu-panel' : 'hidden'
          } w-full flex-col gap-2 border-t border-slate-200 pt-3 text-sm font-medium md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:border-0 md:pt-0 dark:border-slate-800`}
        >
          {navItems.map((item) => {
            const isActive = isHome && item.id === activeSection;
            const label = t(item.labelKey);
            const itemClass = isActive
              ? 'rounded-md px-2 py-1 font-semibold text-brand-700 no-underline dark:text-brand-500'
              : 'rounded-md px-2 py-1 text-slate-600 no-underline transition hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-500';
            if (isHome) {
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={itemClass}
                >
                  {label}
                </a>
              );
            }
            return (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={itemClass}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
