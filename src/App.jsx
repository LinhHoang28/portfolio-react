import { Suspense, lazy } from 'react';
import { profile } from './data/profile.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { AboutSkillsSection } from './components/AboutSkillsSection.jsx';
import { ProjectsSection } from './components/ProjectsSection.jsx';
import ContactForm from './components/ContactForm.jsx';
import { Footer } from './components/Footer.jsx';

const MeasurementsSection = lazy(() =>
  import('./components/MeasurementsSection.jsx').then((m) => ({
    default: m.MeasurementsSection,
  })),
);

const GitHubRepos = lazy(() => import('./components/GitHubRepos.jsx'));

const navItems = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'measurements', label: 'Cảm biến' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Liên hệ' },
];

const sectionIds = navItems.map((item) => item.id);

function SectionFallback({ label }) {
  return (
    <div
      aria-busy="true"
      className="mx-auto mt-6 h-32 max-w-2xl animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60"
      aria-label={label}
    />
  );
}

export default function App() {
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-white text-slate-700 transition-colors dark:bg-slate-950 dark:text-slate-300">
      <Header
        brandName={profile.brandName}
        navItems={navItems}
        activeSection={activeSection}
      />

      <main id="main-content" className="mx-auto max-w-5xl px-6 pb-16">
        <Hero profile={profile} />
        <AboutSkillsSection
          education={profile.education}
          skillGroups={profile.skillGroups}
        />
        <ProjectsSection />

        <Suspense fallback={<SectionFallback label="Đang tải biểu đồ cảm biến" />}>
          <MeasurementsSection />
        </Suspense>

        <section id="github" className="mt-14 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Repo GitHub
          </h2>
          <Suspense fallback={<SectionFallback label="Đang tải danh sách repo" />}>
            <GitHubRepos username={profile.githubUsername} />
          </Suspense>
        </section>

        <section id="contact" className="mt-14 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Liên hệ với mình
          </h2>
          <ContactForm recipientEmail={profile.contactEmail} />
        </section>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
