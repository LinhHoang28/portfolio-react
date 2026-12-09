import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { useLanguage } from '../hooks/useLanguage.js';
import { NotFoundPage } from './NotFoundPage.jsx';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../components/Icons.jsx';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { lang, t, pick } = useLanguage();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? projects[index] : null;
  const title = project ? pick(project.title) : '';

  useEffect(() => {
    if (!title) return;
    document.title = `${title} · ${t('common.title')}`;
    return () => {
      document.title = t('common.title');
    };
  }, [title, t]);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;
  const hasImages = Array.isArray(project.images) && project.images.length > 0;
  const approachVal = project.approach ? (project.approach[lang] ?? project.approach.vi ?? project.approach) : null;
  const resultsVal = project.results ? (project.results[lang] ?? project.results.vi ?? project.results) : null;
  const statusLabel =
    project.status === 'in-progress'
      ? t('projects.statusInProgress')
      : project.status === 'done'
        ? t('projects.statusDone')
        : null;

  return (
    <article className="mx-auto max-w-3xl py-10 text-left">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        <span>{t('detail.backToList')}</span>
      </Link>

      <header className="mt-6">
        {(project.year || statusLabel || project.role) && (
          <p className="mb-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            {[project.year, statusLabel, pick(project.role)].filter(Boolean).join(' · ')}
          </p>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          {pick(project.description)}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-200 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 no-underline transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-100"
            >
              <span>{t('projects.sourceCode')}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white no-underline transition hover:bg-brand-700/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span>{t('projects.demo')}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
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
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {pick(project.problem)}
            </p>
          </section>
        )}
        {approachVal && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.approach')}
            </h2>
            {Array.isArray(approachVal) ? (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {approachVal.map((item, idx) => (
                  <li key={`${idx}-${item}`}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{approachVal}</p>
            )}
          </section>
        )}
        {(project.highlights?.length > 0 || resultsVal) && (
          <section>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t('detail.results')}
            </h2>
            {project.highlights?.length > 0 && (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {project.highlights.map((item, idx) => {
                  const text = pick(item);
                  return <li key={`${idx}-${text}`}>{text}</li>;
                })}
              </ul>
            )}
            {resultsVal && (
              Array.isArray(resultsVal) ? (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                  {resultsVal.map((item, idx) => (
                    <li key={`res-${idx}-${item}`}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{resultsVal}</p>
              )
            )}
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
                  alt={pick(project.cover?.alt) || title}
                  width={project.cover?.width ?? 640}
                  height={project.cover?.height ?? 360}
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
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>{pick(prevProject.title)}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            <span>{pick(nextProject.title)}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}
