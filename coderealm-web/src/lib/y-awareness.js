/**
 * Yjs awareness helpers.
 */
export function initAwareness(provider, user = {}) {
  const { awareness } = provider;
  const next = {
    id: user.id || "me",
    name: user.name || "Guest",
    color: user.color || "#6366f1",
  };
  awareness.setLocalStateField("user", next);
  return awareness;
}

export function setPresence(provider, partial = {}) {
  const { awareness } = provider;
  const cur = awareness.getLocalState() || {};
  awareness.setLocalState({ ...cur, ...partial });
}
