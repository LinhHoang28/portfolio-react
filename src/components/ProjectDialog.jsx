import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage.js';
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './Icons.jsx';

export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const previousFocusRef = useRef(null);
  const { t, pick } = useLanguage();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  function handleClose() {
    onClose?.();
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && prev.isConnected) {
      requestAnimationFrame(() => prev.focus());
    }
  }

  function handleBackdropClick(e) {
    if (e.target === ref.current) {
      ref.current.close();
    }
  }

  const title = pick(project?.title);

  return (
    <dialog
      ref={ref}
      onClick={handleBackdropClick}
      onClose={handleClose}
      aria-labelledby="dlg-title"
      className="m-auto w-full max-w-lg rounded-2xl border border-slate-200/90 bg-white p-6 text-left text-slate-700 shadow-xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {(project?.role || project?.year) && (
            <p className="mb-1 font-mono text-xs font-medium text-brand-700 dark:text-brand-500">
              {[pick(project.role), project.year].filter(Boolean).join(' · ')}
            </p>
          )}
          <h2 id="dlg-title" className="text-xl font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label={t('common.close')}
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:text-slate-400 dark:hover:text-brand-500"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {pick(project?.description)}
      </p>

      {project?.highlights?.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {project.highlights.map((item, idx) => {
            const text = pick(item);
            return <li key={`${idx}-${text}`}>{text}</li>;
          })}
        </ul>
      )}

      {project?.tags?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project?.slug && (
            <Link
              to={`/projects/${project.slug}`}
              onClick={() => onClose?.()}
              className="inline-flex items-center gap-1 rounded-lg border border-brand-500/50 px-3 py-1.5 text-xs font-medium text-brand-700 no-underline transition hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500 dark:hover:bg-slate-700"
            >
              <span>{t('projects.viewDetail')}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          )}
          {project?.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-800 no-underline transition hover:border-brand-500 dark:border-slate-600 dark:text-slate-100"
            >
              <span>{t('projects.sourceCode')}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {project?.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-800 no-underline transition hover:border-brand-500 dark:border-slate-600 dark:text-slate-100"
            >
              <span>{t('projects.demo')}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
        <form method="dialog" className="ml-auto">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-brand-700 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-brand-700/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800"
          >
            {t('common.close')}
          </button>
        </form>
      </div>
    </dialog>
  );
}

export default ProjectDialog;
