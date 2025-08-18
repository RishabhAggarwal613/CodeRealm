import { useEffect, useState } from "react";

/**
 * Debounce a changing value. The debounced value will only update
 * after the provided delay has elapsed without further changes.
 *
 * @param {any} value The input value to debounce.
 * @param {number} delay The debounce delay in milliseconds.
 * @returns {any} The debounced value.
 */
export default function useDebounceedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
