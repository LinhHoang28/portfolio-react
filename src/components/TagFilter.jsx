import { useLanguage } from '../hooks/useLanguage.js';

export default function TagFilter({ tags, countsByTag, activeTag, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="mb-6 flex flex-wrap justify-start gap-2">
      {['all', ...tags].map((tag) => {
        const isActive = tag === activeTag;
        const count = countsByTag?.[tag];
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tag)}
            className={
              isActive
                ? 'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-700 bg-brand-700 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:text-sm dark:focus-visible:ring-offset-slate-900'
                : 'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition duration-150 hover:border-brand-500/60 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:text-sm dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-brand-500/60 dark:hover:text-brand-500 dark:focus-visible:ring-offset-slate-900'
            }
          >
            <span>{tag === 'all' ? t('projects.filterAll') : t(`projects.tagGroups.${tag}`)}</span>
            {typeof count === 'number' && (
              <span
                className={`font-mono text-[11px] ${
                  isActive ? 'text-white/80' : 'text-slate-400 dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
