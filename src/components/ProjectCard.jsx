import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage.js';

// Tránh render lại thẻ dự án khi danh sách hoặc dialog cha thay đổi state không liên quan
export const ProjectCard = memo(function ProjectCard({ project, onOpen }) {
  const { t, pick } = useLanguage();

  function handleClick() {
    onOpen?.(project);
  }

  function handleKeyDown(e) {
    if (!onOpen) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      onOpen(project);
    } else if (e.key === ' ') {
      e.preventDefault();
    }
  }

  function handleKeyUp(e) {
    if (!onOpen) return;
    if (e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  }

  return (
    <article
      onClick={onOpen ? handleClick : undefined}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      aria-label={onOpen ? t('projects.openDetailAria', { title: project.title }) : undefined}
      className={`flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${
        onOpen
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950'
          : ''
      }`}
    >
      <div>
        {(project.featured || project.period) && (
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            {project.featured && (
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold text-brand-700 dark:bg-brand-700/20 dark:text-brand-500">
                {t('projects.featured')}
              </span>
            )}
            {project.period && (
              <span className="text-slate-500 dark:text-slate-400">{project.period}</span>
            )}
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {pick(project.description)}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {(project.slug || onOpen || project.repoUrl || project.demoUrl) && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {project.slug ? (
            <Link
              to={`/projects/${project.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-block text-xs font-medium text-brand-700 no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
            >
              {t('projects.viewDetail')}
            </Link>
          ) : (
            onOpen && (
              <span className="inline-block text-xs font-medium text-brand-700 dark:text-brand-500">
                {t('projects.viewDetail')}
              </span>
            )
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 no-underline transition hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-600 dark:text-slate-200 dark:hover:text-brand-500"
            >
              {t('projects.sourceCode')}
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="rounded-md bg-brand-700 px-2.5 py-1 text-xs font-medium text-white no-underline transition hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              {t('projects.demo')}
            </a>
          )}
        </div>
      )}
    </article>
  );
});

export default ProjectCard;
