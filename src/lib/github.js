const API = 'https://api.github.com';
const TTL = 10 * 60 * 1000; // 10 phút

/**
 * @typedef {{
 *   id: number,
 *   name: string,
 *   html_url: string,
 *   description: string | null,
 *   language: string | null,
 *   stargazers_count: number,
 *   forks_count: number,
 *   fork: boolean,
 *   updated_at: string
 * }} GitHubRepoSummary
 *
 * @typedef {{ time: number, data: GitHubRepoSummary[] }} RepoCacheEntry
 * @typedef {{ repos: GitHubRepoSummary[], fromStaleCache: boolean }} GetReposResult
 */

function readRepoCache(key) {
  try {
    const raw = localStorage.getItem(key);
    const saved = raw ? JSON.parse(raw) : null;
    if (saved && typeof saved.time === 'number' && Array.isArray(saved.data)) {
      return /** @type {RepoCacheEntry} */ (saved);
    }
  } catch {
    try {
      localStorage.removeItem(key);
    } catch {
      // Bỏ qua nếu localStorage bị chặn
    }
  }
  return null;
}

function writeRepoCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
  } catch {
    // Bỏ qua nếu trình duyệt chặn hoặc đầy localStorage
  }
}

/**
 * Tải danh sách repo GitHub theo username với cache 10 phút và stale-on-error fallback.
 *
 * @param {string} username
 * @param {{ signal?: AbortSignal, force?: boolean }} [options]
 * @returns {Promise<GetReposResult>}
 */
export async function getRepos(username, { signal, force = false } = {}) {
  const cleanUser = username?.trim();
  if (!cleanUser) {
    return { repos: [], fromStaleCache: false };
  }

  const key = `repos:${cleanUser}`;
  const saved = readRepoCache(key);

  if (!force && saved && Date.now() - saved.time < TTL) {
    return { repos: saved.data, fromStaleCache: false };
  }

  try {
    const res = await fetch(
      `${API}/users/${encodeURIComponent(cleanUser)}/repos?sort=updated`,
      { signal },
    );

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`Không tìm thấy tài khoản GitHub "${cleanUser}" (HTTP 404)`);
      }
      if (res.status === 403) {
        throw new Error('GitHub API tạm giới hạn lượt gọi (HTTP 403)');
      }
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    const repos = Array.isArray(data) ? data : [];
    writeRepoCache(key, repos);
    return { repos, fromStaleCache: false };
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    if (saved) {
      return { repos: saved.data, fromStaleCache: true };
    }
    throw err;
  }
}
