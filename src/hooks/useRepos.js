import { useCallback, useEffect, useState } from 'react';
import { getRepos } from '../lib/github';

/**
 * @typedef {{
 *   repos: import('../lib/github').GitHubRepoSummary[],
 *   loading: boolean,
 *   error: Error | null,
 *   empty: boolean,
 *   isStale: boolean,
 *   reload: () => void
 * }} UseReposResult
 */

/**
 * Custom hook tải danh sách repo GitHub kèm trạng thái loading/lỗi/rỗng, stale-cache và reload.
 *
 * @param {string} username
 * @returns {UseReposResult}
 */
export function useRepos(username) {
  const cleanUser = username?.trim() ?? '';
  const [reloadToken, setReloadToken] = useState(0);
  const [result, setResult] = useState(null);

  const reload = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  const requestKey = `${cleanUser}:${reloadToken}`;

  useEffect(() => {
    if (!cleanUser) return;

    let ignore = false;
    const controller = new AbortController();

    getRepos(cleanUser, {
      signal: controller.signal,
      force: reloadToken > 0,
    })
      .then(({ repos, fromStaleCache }) => ({
        requestKey,
        repos,
        error: null,
        isStale: fromStaleCache,
      }))
      .catch((error) => ({
        requestKey,
        repos: [],
        error,
        isStale: false,
      }))
      .then((next) => {
        if (!ignore) setResult(next);
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [cleanUser, reloadToken, requestKey]);

  if (!cleanUser) {
    return {
      repos: [],
      loading: false,
      error: null,
      empty: true,
      isStale: false,
      reload,
    };
  }

  const loading = result?.requestKey !== requestKey;
  const repos = loading ? [] : result.repos;
  const error = loading ? null : result.error;
  const isStale = loading ? false : result.isStale;
  const empty = !loading && !error && repos.length === 0;

  return { repos, loading, error, empty, isStale, reload };
}
