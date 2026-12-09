import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getRepoCacheSnapshot, getRepos } from '../lib/github';

/**
 * Custom hook tải danh sách repo GitHub kiểu stale-while-revalidate:
 * - Cache còn hạn (1 giờ): dùng ngay, 0 request.
 * - Cache hết hạn: hiện cache ngay (isStale) và làm mới ngầm.
 * - Hủy request khi unmount; timeout 5s ở tầng github.js.
 *
 * @param {string} username
 * @param {string[]} [whitelist]
 */
export function useGithubRepos(username, whitelist = []) {
  const cleanUser = username?.trim() ?? '';
  const hasWhitelist = Array.isArray(whitelist) ? whitelist.length > 0 : true;
  const activeUser = hasWhitelist ? cleanUser : '';

  const [reloadToken, setReloadToken] = useState(0);
  const [remoteState, setRemoteState] = useState(null);

  const initialSnapshot = useMemo(
    () => (activeUser ? getRepoCacheSnapshot(activeUser) : { repos: null, fresh: false }),
    [activeUser],
  );
  const latestDataRef = useRef(initialSnapshot.repos ?? []);

  useEffect(() => {
    latestDataRef.current = initialSnapshot.repos ?? [];
  }, [initialSnapshot.repos]);

  const refresh = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  const requestKey = `${activeUser}:${reloadToken}`;
  const shouldFetch = Boolean(activeUser) && (reloadToken > 0 || !initialSnapshot.fresh);

  useEffect(() => {
    if (!shouldFetch) return;

    let ignore = false;
    const controller = new AbortController();

    getRepos(activeUser, {
      signal: controller.signal,
      force: reloadToken > 0 || !initialSnapshot.fresh,
    })
      .then(({ repos, fromStaleCache }) => {
        if (ignore) return;
        latestDataRef.current = repos;
        setRemoteState({
          key: requestKey,
          data: repos,
          error: null,
          isStale: fromStaleCache,
        });
      })
      .catch((error) => {
        if (ignore || error?.name === 'AbortError') return;
        setRemoteState({
          key: requestKey,
          data: latestDataRef.current,
          error,
          isStale: true,
        });
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [activeUser, reloadToken, requestKey, shouldFetch, initialSnapshot.fresh]);

  if (!activeUser) {
    return {
      data: [],
      loading: false,
      refreshing: false,
      error: null,
      isStale: false,
      refresh,
    };
  }

  const hasCurrentRemote = remoteState?.key === requestKey;
  if (!shouldFetch && initialSnapshot.repos) {
    return {
      data: initialSnapshot.repos,
      loading: false,
      refreshing: false,
      error: null,
      isStale: false,
      refresh,
    };
  }

  if (hasCurrentRemote) {
    return {
      data: remoteState.data,
      loading: false,
      refreshing: false,
      error: remoteState.error,
      isStale: remoteState.isStale,
      refresh,
    };
  }

  const fallbackRepos = remoteState?.data ?? initialSnapshot.repos;
  const isInitialLoading = !fallbackRepos && reloadToken === 0;

  return {
    data: fallbackRepos ?? [],
    loading: isInitialLoading,
    refreshing: shouldFetch && !isInitialLoading,
    error: null,
    isStale: Boolean(fallbackRepos) && !initialSnapshot.fresh,
    refresh,
  };
}
