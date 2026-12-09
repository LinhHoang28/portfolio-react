import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { profile } from './data/profile.js';
import { useLanguage } from './hooks/useLanguage.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { HomePage } from './pages/HomePage.jsx';

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage.jsx').then((m) => ({ default: m.ProjectDetailPage })),
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage })),
);

const navItems = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'measurements', labelKey: 'nav.measurements' },
  { id: 'github', labelKey: 'nav.github' },
  { id: 'contact', labelKey: 'nav.contact' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  const { t } = useLanguage();
  return (
    <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
      {t('common.loading')}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors">
      <ScrollManager />
      <Header brandName={profile.brandName} navItems={navItems} />

      <main id="main-content" className="mx-auto max-w-5xl px-6 pb-16">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
