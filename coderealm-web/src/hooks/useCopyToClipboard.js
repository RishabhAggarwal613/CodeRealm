import { useState } from "react";

/**
 * A simple clipboard helper hook. It returns a boolean indicating whether
 * the last copy succeeded and a function to copy arbitrary text. The
 * copied state resets after a short delay.
 *
 * Usage:
 * const [copied, copy] = useCopyClipboard();
 * copy("Hello world");
 */
export default function useCopyClipboard() {
  const [copied, setCopied] = useState(false);

  async function copy(text) {
    if (!navigator || !navigator.clipboard) {
      console.warn("Clipboard API not supported");
      return false;
    }
    try {
      await navigator.clipboard.writeText(String(text));
      setCopied(true);
      // reset copied flag after 2 seconds
      setTimeout(() => setCopied(false), 2000);
      return true;
    } catch (err) {
      console.warn("Failed to copy:", err);
      setCopied(false);
      return false;
    }
  }

  return [copied, copy];
}
