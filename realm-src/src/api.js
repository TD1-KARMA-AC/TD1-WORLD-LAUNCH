/**
 * Realm talks to its backend on mindaloo.ac (the TD1WORLD account lives there). The pass from "Enter" is kept in
 * this browser and sent as a Bearer token; nothing else is stored.
 */
const API = import.meta.env.VITE_REALM_API || 'https://mindaloo.ac';
export const ENTER_URL = `${API}/world/realm/enter`;
const KEY = 'realm-pass-v1';

export function getPass() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
}
export function setPass(p) {
  try { p ? localStorage.setItem(KEY, JSON.stringify(p)) : localStorage.removeItem(KEY); } catch { /* private mode */ }
}

async function call(path, { method = 'GET', body } = {}) {
  const pass = getPass();
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (pass?.token) headers.Authorization = `Bearer ${pass.token}`;
  let r;
  try {
    r = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Can't reach Realm. Check your connection.");
  }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && pass && path !== '/api/realm/session') setPass(null);
  if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong. Try again.'), { status: r.status });
  return j;
}

export const api = {
  session: (code) => call('/api/realm/session', { method: 'POST', body: { code } }),
  feed: (tag) => call(`/api/realm/posts${tag ? `?tag=${tag}` : ''}`),
  post: (text, opts = {}) => call('/api/realm/posts', { method: 'POST', body: { text, ...opts } }),
  resonate: (id) => call(`/api/realm/posts/${id}`, { method: 'POST' }),
  remove: (id) => call(`/api/realm/posts/${id}`, { method: 'DELETE' }),
  me: () => call('/api/realm/me'),
};
