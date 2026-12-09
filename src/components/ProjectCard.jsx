import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage.js';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons.jsx';

// Tránh render lại thẻ dự án khi danh sách hoặc dialog cha thay đổi state không liên quan
export const ProjectCard = memo(function ProjectCard({ project, onOpen }) {
  const { t, pick } = useLanguage();
  const title = pick(project.title);
  const statusLabel =
    project.status === 'in-progress'
      ? t('projects.statusInProgress')
      : project.status === 'done'
        ? t('projects.statusDone')
        : null;

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-500/50 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/90">
      <div>
        {project.cover?.src && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 dark:border-slate-700/80 dark:bg-slate-900">
            <img
              src={project.cover.src}
              alt={pick(project.cover.alt) || title}
              width={project.cover.width ?? 640}
              height={project.cover.height ?? 360}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          </div>
        )}
        <div className="p-5 pb-4">
          {(project.featured || project.year || statusLabel) && (
            <div className="mb-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              {project.featured && (
                <span className="rounded-md bg-brand-50 px-2 py-0.5 font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-500">
                  {t('projects.featured')}
                </span>
              )}
              {project.year && <span className="text-slate-500 dark:text-slate-400">{project.year}</span>}
              {statusLabel && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-0.5 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  {project.status === 'in-progress' && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse motion-reduce:animate-none"
                    />
                  )}
                  <span>{statusLabel}</span>
                </span>
              )}
            </div>
          )}
          <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
            {onOpen ? (
              <button
                type="button"
                onClick={() => onOpen(project)}
                aria-label={t('projects.openDetailAria', { title })}
                className="cursor-pointer rounded text-left transition duration-150 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:hover:text-brand-500"
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{pick(project.description)}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-slate-200/90 bg-slate-50/80 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 px-5 py-3.5 dark:border-slate-700/60">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 rounded-md px-1 py-1 text-xs font-semibold text-brand-700 no-underline transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
        >
          <span>{t('projects.viewDetail')}</span>
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none" />
        </Link>
        {onOpen && (
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="ml-auto cursor-pointer rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-500"
          >
            {t('projects.quickView')}
          </button>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 no-underline transition hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-500"
          >
            <span>{t('projects.sourceCode')}</span>
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-brand-700 px-2.5 py-1 text-xs font-medium text-white no-underline transition hover:bg-brand-700/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <span>{t('projects.demo')}</span>
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
});

export default ProjectCard;
