const API = 'https://api.github.com';
const TTL = 10 * 60 * 1000; // 10 phút

export async function getRepos(username, { signal } = {}) {
  const cleanUser = username?.trim();
  if (!cleanUser) return [];

  const key = `repos:${cleanUser}`;
  try {
    const raw = localStorage.getItem(key);
    const saved = raw ? JSON.parse(raw) : null;
    if (
      saved &&
      typeof saved.time === 'number' &&
      Array.isArray(saved.data) &&
      Date.now() - saved.time < TTL
    ) {
      return saved.data;
    }
  } catch {
    localStorage.removeItem(key);
  }

  const res = await fetch(
    `${API}/users/${encodeURIComponent(cleanUser)}/repos?sort=updated`,
    { signal },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = await res.json();
  try {
    localStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
  } catch {
    // Bỏ qua nếu trình duyệt chặn hoặc đầy localStorage
  }
  return data;
}
