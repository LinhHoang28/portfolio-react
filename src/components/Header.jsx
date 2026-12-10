import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import { LanguageToggle } from './LanguageToggle.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';

export function Header({ brandName = 'Portfolio', navItems = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const isHome = pathname === '/';
  const activeSection = useActiveSection(
    isHome ? navItems.map((item) => item.id) : [],
  );

  useEffect(() => {
    function updateScrollProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    }

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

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
    <header className="sticky top-0 z-40 w-full bg-[var(--color-bg)]/85 backdrop-blur-md transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-blue-800"
      >
        {t('a11y.skipToContent')}
      </a>

      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2 font-mono text-base font-bold tracking-tight text-slate-900 no-underline transition hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:text-white dark:hover:text-blue-300 sm:text-lg"
        >
          <img
            src="/images/logo.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-md object-contain ring-1 ring-slate-900/10 dark:ring-white/20"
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
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-slate-100/80 text-slate-700 transition hover:border-slate-400 hover:bg-slate-200/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-white/40 dark:hover:bg-white/20 md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label={t('a11y.mainNav')}
          className={`${menuOpen ? 'flex mobile-menu-panel' : 'hidden'
            } w-full flex-col gap-1 border-t border-slate-200 pt-3 text-sm font-medium dark:border-slate-800 md:order-2 md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:border-0 md:pt-0 lg:gap-2`}
        >
          {navItems.map((item) => {
            const isActive = isHome && item.id === activeSection;
            const label = t(item.labelKey);
            const itemClass = isActive
              ? 'whitespace-nowrap rounded-lg bg-blue-600/10 px-3 py-2.5 md:py-1.5 font-semibold text-blue-700 no-underline transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:bg-white/15 dark:text-white'
              : 'whitespace-nowrap rounded-lg px-3 py-2.5 md:py-1.5 text-slate-600 no-underline transition hover:bg-slate-900/5 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white';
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

      {/* Đường gạch ngang động tràn toàn chiều rộng + thanh tiến trình cuộn trang */}
      <div className="relative h-[2px] w-full overflow-hidden bg-slate-200/60 dark:bg-slate-800/70">
        <div className="divider-flow absolute inset-0 opacity-75" />
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}