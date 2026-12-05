import { useMemo } from 'react';
import {
  GITHUB_USERNAME,
  REPO_DESCRIPTIONS,
  REPO_WHITELIST,
} from '../data/repos';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { useLanguage } from '../hooks/useLanguage';
import { RepoSkeleton } from './RepoSkeleton';

export function GitHubRepos({ username = GITHUB_USERNAME }) {
  const hasWhitelist = REPO_WHITELIST.length > 0;
  const {
    data: repos,
    loading,
    error,
    isStale,
    refresh,
  } = useGithubRepos(username, REPO_WHITELIST);
  const { t, pick, formatDate } = useLanguage();

  const displayRepos = useMemo(() => {
    if (!hasWhitelist) return [];
    const byName = new Map(repos.map((repo) => [repo.name, repo]));
    return REPO_WHITELIST.map((name) => {
      const apiRepo = byName.get(name);
      return {
        name,
        html_url:
          apiRepo?.html_url ??
          `https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(name)}`,
        description: REPO_DESCRIPTIONS[name] ?? apiRepo?.description ?? null,
        language: apiRepo?.language ?? null,
        stargazers_count: apiRepo?.stargazers_count ?? null,
        updated_at: apiRepo?.updated_at ?? null,
      };
    });
  }, [hasWhitelist, repos, username]);

  if (!hasWhitelist) {
    return null;
  }

  if (loading) return <RepoSkeleton />;

  const isOffline = Boolean(error) || isStale;

  return (
    <div className="mx-auto mt-4 max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        {isOffline && (
          <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {t('github.offlineBadge')}
          </span>
        )}
        <button
          type="button"
          onClick={refresh}
          className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:text-slate-200"
        >
          {t('github.refresh')}
        </button>
      </div>

      <ul className="grid gap-3 text-left sm:grid-cols-2">
        {displayRepos.map((repo) => {
          const desc = pick(repo.description);
          const formattedDate = formatDate(repo.updated_at);
          return (
            <li
              key={repo.name}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-800"
            >
              <div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
                >
                  {repo.name}
                </a>
                {desc && (
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {desc}
                  </p>
                )}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                {repo.language && <span>{repo.language}</span>}
                {typeof repo.stargazers_count === 'number' && (
                  <span>★ {repo.stargazers_count}</span>
                )}
                {formattedDate && (
                  <span>{t('github.updatedAt', { date: formattedDate })}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default GitHubRepos;
