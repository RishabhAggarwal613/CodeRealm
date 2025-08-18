/**
 * Minimal fetch wrapper with JSON handling & query params.
 */
function buildUrl(url, params) {
  if (!params) return url;
  const u = new URL(url, typeof window !== "undefined" ? window.location.origin : "http://localhost");
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) u.searchParams.set(k, String(v));
  });
  return u.toString();
}

export async function request(method, url, { params, body, headers } = {}) {
  const res = await fetch(buildUrl(url, params), {
    method,
    headers: { "content-type": "application/json", ...(headers || {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials: "include",
  });
  const text = await res.text();
  const data = text ? (() => { try { return JSON.parse(text); } catch { return text; } })() : null;
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

export const get = (url, opts) => request("GET", url, opts);
export const post = (url, body, opts) => request("POST", url, { ...(opts || {}), body });
export const put = (url, body, opts) => request("PUT", url, { ...(opts || {}), body });
export const del = (url, opts) => request("DELETE", url, opts);
