import { useState } from 'react';
import { useRepos } from '../hooks/useRepos';
import { RepoSkeleton } from './RepoSkeleton';

function formatUpdatedAt(isoString) {
  if (!isoString) return '';
  try {
    return new Date(isoString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function GitHubRepos({ username }) {
  const { repos, loading, error, empty, isStale, reload } = useRepos(username);
  const [hideForks, setHideForks] = useState(true);

  if (loading) return <RepoSkeleton />;

  if (error) {
    return (
      <div role="alert" className="mx-auto mt-4 max-w-lg rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
        <p>Lỗi tải repo ({error.message}).</p>
        <button
          type="button"
          onClick={reload}
          className="mt-3 cursor-pointer rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100 dark:border-red-800 dark:bg-slate-900 dark:text-red-300"
        >
          Thử lại
        </button>
      </div>
    );
  }

  const visibleRepos = hideForks ? repos.filter((repo) => !repo.fork) : repos;
  const shownRepos = visibleRepos.slice(0, 6);

  return (
    <div className="mx-auto mt-4 max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-300">
        <label className="inline-flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={hideForks}
            onChange={(e) => setHideForks(e.target.checked)}
            className="accent-brand-700"
          />
          <span>Ẩn repo fork</span>
        </label>
        <button
          type="button"
          onClick={reload}
          className="cursor-pointer rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-200"
        >
          Làm mới
        </button>
      </div>

      {isStale && (
        <p className="mb-4 text-xs text-amber-700 dark:text-amber-400">
          Không kết nối được GitHub, đang hiển thị dữ liệu lưu tạm từ bộ nhớ đệm.
        </p>
      )}

      {empty || shownRepos.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {empty ? 'Chưa có repo.' : 'Không có repo gốc nào (đang ẩn repo fork).'}
        </p>
      ) : (
        <ul className="grid gap-3 text-left sm:grid-cols-2">
          {shownRepos.map((repo) => (
            <li
              key={repo.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-800"
            >
              <div>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 no-underline hover:underline dark:text-brand-500"
                >
                  {repo.name}
                </a>
                {repo.description && (
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {repo.description}
                  </p>
                )}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                {repo.language && <span>{repo.language}</span>}
                <span>★ {repo.stargazers_count ?? 0}</span>
                {repo.updated_at && <span>Cập nhật {formatUpdatedAt(repo.updated_at)}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GitHubRepos;
