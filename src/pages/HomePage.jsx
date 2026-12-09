import { Suspense, lazy } from 'react';
import { profile } from '../data/profile.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { Hero } from '../components/Hero.jsx';
import { AboutSkillsSection } from '../components/AboutSkillsSection.jsx';
import { ProjectsSection } from '../components/ProjectsSection.jsx';
import ContactForm from '../components/ContactForm.jsx';

const MeasurementsSection = lazy(() =>
  import('../components/MeasurementsSection.jsx').then((m) => ({
    default: m.MeasurementsSection,
  })),
);

const GitHubRepos = lazy(() => import('../components/GitHubRepos.jsx'));

function SectionFallback({ label }) {
  return (
    <div
      aria-busy="true"
      className="mx-auto mt-6 h-32 max-w-2xl animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60"
      aria-label={label}
    />
  );
}

export function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <Hero profile={profile} />
      <AboutSkillsSection
        about={profile.about}
        education={profile.education}
        skillGroups={profile.skillGroups}
      />
      <ProjectsSection />

      <Suspense fallback={<SectionFallback label={t('a11y.loadingChart')} />}>
        <MeasurementsSection />
      </Suspense>

      <section
        id="github"
        className="mt-12 border-t border-slate-200/80 pt-12 text-left dark:border-slate-800"
      >
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
          {t('github.heading')}
        </h2>
        <Suspense fallback={<SectionFallback label={t('a11y.loadingRepos')} />}>
          <GitHubRepos username={profile.githubUsername} />
        </Suspense>
      </section>

      <section
        id="contact"
        className="mt-12 border-t border-slate-200/80 pt-12 dark:border-slate-800"
      >
        <div className="mx-auto max-w-xl">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
            {t('form.heading')}
          </h2>
          <ContactForm recipientEmail={profile.contactEmail} />
        </div>
      </section>
    </>
  );
}
