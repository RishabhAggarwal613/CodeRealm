/**
 * Fetch/caches ICE servers for WebRTC. Falls back to public STUN.
 */
let cache;

export async function getIceServers() {
  if (cache) return cache;
  try {
    const res = await fetch("/api/turn", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      cache = json?.iceServers || [{ urls: "stun:stun.l.google.com:19302" }];
      return cache;
    }
  } catch {}
  cache = [{ urls: "stun:stun.l.google.com:19302" }];
  return cache;
}
