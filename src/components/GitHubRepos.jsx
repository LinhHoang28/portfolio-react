import { useRepos } from '../hooks/useRepos';
import { RepoSkeleton } from './RepoSkeleton';

export function GitHubRepos({ username }) {
  const { repos, loading, error, empty } = useRepos(username);

  if (loading) return <RepoSkeleton />;
  if (error) {
    return (
      <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
        Lỗi tải repo ({error.message}).
      </p>
    );
  }
  if (empty) {
    return (
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        Chưa có repo.
      </p>
    );
  }

  return (
    <ul className="mx-auto mt-4 grid max-w-lg gap-2 text-left">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-800"
        >
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            {repo.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
