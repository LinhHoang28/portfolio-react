import { useEffect, useState } from 'react';
import { getRepos } from '../lib/github';

export function useRepos(username) {
  const cleanUser = username?.trim() ?? '';
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!cleanUser) return;

    let ignore = false;
    const controller = new AbortController();

    getRepos(cleanUser, { signal: controller.signal })
      .then((repos) => ({ username: cleanUser, repos, error: null }))
      .catch((error) => ({ username: cleanUser, repos: [], error }))
      .then((next) => {
        if (!ignore) setResult(next);
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [cleanUser]);

  if (!cleanUser) {
    return { repos: [], loading: false, error: null, empty: true };
  }

  const loading = result?.username !== cleanUser;
  const repos = loading ? [] : result.repos;
  const error = loading ? null : result.error;
  const empty = !loading && !error && repos.length === 0;

  return { repos, loading, error, empty };
}
