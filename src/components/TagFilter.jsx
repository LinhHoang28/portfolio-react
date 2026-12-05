import { useLanguage } from '../hooks/useLanguage.js';

export default function TagFilter({ tags, countsByTag, activeTag, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="mb-6 flex flex-wrap justify-center gap-2">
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
                ? 'cursor-pointer rounded-full border border-brand-700 bg-brand-700 px-3.5 py-1.5 text-sm font-medium text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950'
                : 'cursor-pointer rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm text-slate-700 transition hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus-visible:ring-offset-slate-950'
            }
          >
            <span>{tag === 'all' ? t('projects.filterAll') : tag}</span>
            {typeof count === 'number' && (
              <span className="ml-1.5 text-xs opacity-75">({count})</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
