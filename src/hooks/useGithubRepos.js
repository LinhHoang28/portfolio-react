import { useCallback, useEffect, useState } from 'react';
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

  const refresh = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  const requestKey = `${activeUser}:${reloadToken}`;
  const snap = getRepoCacheSnapshot(activeUser);
  const shouldFetch = Boolean(activeUser) && (reloadToken > 0 || !snap.fresh);

  useEffect(() => {
    if (!shouldFetch) return;

    let ignore = false;
    const controller = new AbortController();

    getRepos(activeUser, {
      signal: controller.signal,
      force: reloadToken > 0 || !snap.fresh,
    })
      .then(({ repos, fromStaleCache }) => {
        if (ignore) return;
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
          data: snap.repos ?? [],
          error,
          isStale: true,
        });
      });

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [activeUser, reloadToken, requestKey, shouldFetch, snap.fresh, snap.repos]);

  if (!activeUser) {
    return {
      data: [],
      loading: false,
      error: null,
      isStale: false,
      refresh,
    };
  }

  const hasCurrentRemote = remoteState?.key === requestKey;
  if (!shouldFetch && snap.repos) {
    return {
      data: snap.repos,
      loading: false,
      error: null,
      isStale: false,
      refresh,
    };
  }

  if (hasCurrentRemote) {
    return {
      data: remoteState.data,
      loading: false,
      error: remoteState.error,
      isStale: remoteState.isStale,
      refresh,
    };
  }

  return {
    data: snap.repos ?? [],
    loading: !snap.repos && reloadToken === 0,
    error: null,
    isStale: Boolean(snap.repos) && !snap.fresh,
    refresh,
  };
}
