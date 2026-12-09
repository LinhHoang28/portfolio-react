import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import { LanguageToggle } from './LanguageToggle.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';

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
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[var(--color-bg)]/90 backdrop-blur-md dark:border-slate-800/80">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-700 focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {t('a11y.skipToContent')}
      </a>

      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2 font-mono text-base font-bold tracking-tight text-slate-900 no-underline transition hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-lg dark:text-slate-100 dark:hover:text-brand-500"
        >
          <img
            src="/images/logo.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-md object-contain"
          />
          <span>{brandName}</span>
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
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label={t('a11y.mainNav')}
          className={`${
            menuOpen ? 'flex mobile-menu-panel' : 'hidden'
          } w-full flex-col gap-1 border-t border-slate-200 pt-3 text-sm font-medium md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1 lg:gap-2 md:border-0 md:pt-0 dark:border-slate-800`}
        >
          {navItems.map((item) => {
            const isActive = isHome && item.id === activeSection;
            const label = t(item.labelKey);
            const itemClass = isActive
              ? 'whitespace-nowrap rounded-lg bg-brand-50 px-3 py-2.5 md:py-1.5 font-semibold text-brand-700 no-underline transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:bg-brand-500/15 dark:text-brand-500'
              : 'whitespace-nowrap rounded-lg px-3 py-2.5 md:py-1.5 text-slate-600 no-underline transition hover:bg-slate-100/80 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-brand-500';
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
