import { useLanguage } from '../hooks/useLanguage.js';

export function RepoSkeleton() {
  const { t } = useLanguage();

  return (
    <div
      aria-busy="true"
      aria-label={t('a11y.loadingRepos')}
      className="mt-5 grid gap-4 sm:grid-cols-2"
    >
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className="h-28 animate-pulse rounded-2xl border border-slate-200/90 bg-slate-100 p-5 dark:border-slate-700/80 dark:bg-slate-800/60"
        />
      ))}
    </div>
  );
}
