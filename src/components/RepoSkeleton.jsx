import { useLanguage } from '../hooks/useLanguage.js';

export function RepoSkeleton() {
  const { t } = useLanguage();

  return (
    <div
      aria-busy="true"
      aria-label={t('a11y.loadingRepos')}
      className="mx-auto mt-4 grid max-w-3xl gap-3 sm:grid-cols-2"
    >
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className="h-24 animate-pulse rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-800/60"
        />
      ))}
    </div>
  );
}
