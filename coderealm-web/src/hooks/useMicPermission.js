import { useEffect, useState } from "react";

/**
 * Track microphone permission status and provide a request function. On
 * mount, it queries the Permissions API if available to subscribe to
 * state changes. The request function will prompt the user for access.
 *
 * Returns an object with: { status: 'granted' | 'denied' | 'prompt', request }
 */
export default function useMicPermission() {
  const [status, setStatus] = useState("prompt");

  useEffect(() => {
    let perm;
    async function query() {
      if (!navigator || !navigator.permissions) return;
      try {
        perm = await navigator.permissions.query({ name: "microphone" });
        setStatus(perm.state);
        perm.onchange = () => setStatus(perm.state);
      } catch {
        // Browsers may not support mic permission queries
      }
    }
    query();
    return () => {
      if (perm) perm.onchange = null;
    };
  }, []);

  async function request() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setStatus("granted");
    } catch {
      setStatus("denied");
    }
  }

    return { status, request };
}
