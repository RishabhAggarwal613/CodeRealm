/**
 * Lightweight analytics. No-ops unless NEXT_PUBLIC_ANALYTICS_KEY is set.
 */
const enabled = !!process.env.NEXT_PUBLIC_ANALYTICS_KEY;
const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_URL || "/api/analytics";

export async function track(event, payload = {}) {
  if (!enabled) return;
  try {
    await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        event,
        payload,
        ts: Date.now(),
      }),
    });
  } catch {}
}
