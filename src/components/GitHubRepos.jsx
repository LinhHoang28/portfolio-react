import { useMemo } from 'react';
import {
  GITHUB_USERNAME,
  REPO_DESCRIPTIONS,
  REPO_WHITELIST,
} from '../data/repos';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { useLanguage } from '../hooks/useLanguage';
import { RepoSkeleton } from './RepoSkeleton';
import { ArrowUpRightIcon, GitHubIcon, RefreshIcon, StarIcon } from './Icons.jsx';

export function GitHubRepos({ username = GITHUB_USERNAME }) {
  const hasWhitelist = REPO_WHITELIST.length > 0;
  const {
    data: repos,
    loading,
    refreshing,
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
    <div className="mt-4">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            @{username}
          </span>
          {isOffline && (
            <span className="inline-flex items-center rounded-full border border-amber-300/70 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-300">
              {t('github.offlineBadge')}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          aria-busy={refreshing}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition duration-150 hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-wait disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-500"
        >
          <RefreshIcon className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? t('common.loading') : t('github.refresh')}</span>
        </button>
      </div>

      <ul className="grid gap-4 text-left sm:grid-cols-2">
        {displayRepos.map((repo) => {
          const desc = pick(repo.description);
          const formattedDate = formatDate(repo.updated_at);
          return (
            <li
              key={repo.name}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-500/50 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-800/90"
            >
              <div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-brand-700 no-underline transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-500"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>{repo.name}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                </a>
                {desc && (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {desc}
                  </p>
                )}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-700/60 dark:text-slate-400">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
                    <span>{repo.language}</span>
                  </span>
                )}
                {typeof repo.stargazers_count === 'number' && (
                  <span className="inline-flex items-center gap-1">
                    <StarIcon className="h-3 w-3 text-amber-500" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                )}
                {formattedDate && (
                  <span className="ml-auto">{t('github.updatedAt', { date: formattedDate })}</span>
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
