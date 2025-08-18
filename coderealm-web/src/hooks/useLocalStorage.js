import { useEffect, useState } from "react";

/**
 * Persist and sync state with localStorage. When the value changes,
 * it's serialized to JSON and stored. On initial mount, it attempts
 * to read and parse an existing value from localStorage.
 *
 * @param {string} key The localStorage key.
 * @param {any} initialValue The default value to use if nothing is stored.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors
    }
  }, [key, value]);

  return [value, setValue];
}
