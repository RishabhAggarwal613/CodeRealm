import { useEffect, useState } from "react";

/**
 * A tiny hook to track if the client is online. It listens to
 * the window online/offline events and exposes a boolean.
 */
export default function useOnlineStatus() {
  const [online, setOnline] = useState(() => {
    if (typeof navigator === "undefined") return true;
    return navigator.onLine;
  });

  useEffect(() => {
    function onOn() {
      setOnline(true);
    }
    function onOff() {
      setOnline(false);
    }
    window.addEventListener("online", onOn);
    window.addEventListener("offline", onOff);
    return () => {
      window.removeEventListener("online", onOn);
      window.removeEventListener("offline", onOff);
    };
  }, []);

  return online;
}
