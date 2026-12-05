import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { NotFoundPage } from './NotFoundPage.jsx';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { t, pick } = useLanguage();
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    return <NotFoundPage />;
  }

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;
  const hasImages = Array.isArray(project.images) && project.images.length > 0;

  return (
    <article className="mx-auto max-w-3xl py-10 text-left">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
      >
        {t('detail.backToList')}
      </Link>

      <header className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {project.title}
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          {pick(project.description)}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-200 px-2.5 py-0.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      {(project.repoUrl || project.demoUrl) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 no-underline transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-100"
            >
              {t('projects.sourceCode')} ↗
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white no-underline transition hover:bg-brand-500"
            >
              {t('projects.demo')} ↗
            </a>
          )}
        </div>
      )}

      <div className="mt-8 space-y-6">
        {project.problem && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.problem')}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{pick(project.problem)}</p>
          </section>
        )}
        {project.approach && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.approach')}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{pick(project.approach)}</p>
          </section>
        )}
        {project.results && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.results')}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{pick(project.results)}</p>
          </section>
        )}
        {hasImages && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.images')}
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {project.images.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={project.title}
                  width={640}
                  height={360}
                  loading="lazy"
                  className="w-full rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <nav
        aria-label={t('detail.navAria')}
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="text-sm font-medium text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            ← {prevProject.title}
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="text-sm font-medium text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            {nextProject.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
