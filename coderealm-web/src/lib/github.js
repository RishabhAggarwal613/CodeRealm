/**
 * Very small GitHub helper (public API). Use a backend proxy for auth if needed.
 */
const GH = "https://api.github.com";

export async function getRepoFile({ owner, repo, path, ref = "main", token }) {
  const url = `${GH}/repos/${owner}/${repo}/contents/${encodeURIComponent(path)}?ref=${encodeURIComponent(ref)}`;
  const res = await fetch(url, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error(`GitHub: ${res.status}`);
  const json = await res.json();
  if (json?.encoding === "base64" && typeof json.content === "string") {
    try {
      return atob(json.content.replace(/\n/g, ""));
    } catch { return json.content; }
  }
  return json;
}
