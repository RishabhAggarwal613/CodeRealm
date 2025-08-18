"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Loader2,
  X as CloseIcon,
} from "lucide-react";

/**
 * Toast (glass + colorful, black theme)
 *
 * Props:
 * - type: "info" | "success" | "error" | "warning" | "loading"
 * - onClose?: () => void
 * - duration?: number (ms, auto-dismiss; ignored for loading)
 * - action?: { label: string, onClick: () => void }
 * - children: ReactNode (message)
 */
export default function Toast({
  type = "info",
  onClose,
  duration = 3200,
  action,
  children,
}) {
  const isLoading = type === "loading";
  const [paused, setPaused] = useState(false);
  const [remaining, setRemaining] = useState(duration);
  const startRef = useRef(0);
  const timerRef = useRef(null);

  const { Icon, cls } = useMemo(() => {
    switch (type) {
      case "success":
        return {
          Icon: CheckCircle2,
          cls:
            "border-emerald-400/30 bg-emerald-500/15 text-emerald-100 " +
            "shadow-[0_0_22px_rgba(16,185,129,0.25)]",
        };
      case "error":
        return {
          Icon: XCircle,
          cls:
            "border-rose-400/30 bg-rose-500/15 text-rose-100 " +
            "shadow-[0_0_22px_rgba(244,63,94,0.25)]",
        };
      case "warning":
        return {
          Icon: AlertTriangle,
          cls:
            "border-amber-400/30 bg-amber-500/15 text-amber-100 " +
            "shadow-[0_0_22px_rgba(245,158,11,0.25)]",
        };
      case "loading":
        return {
          Icon: Loader2,
          cls: "border-white/10 bg-white/5 text-zinc-100",
        };
      default:
        return {
          Icon: Info,
          cls:
            "border-cyan-400/30 bg-cyan-500/15 text-cyan-100 " +
            "shadow-[0_0_22px_rgba(34,211,238,0.25)]",
        };
    }
  }, [type]);

  // Start or resume the timer
  useEffect(() => {
    if (isLoading) return; // no auto-dismiss for loading
    startRef.current = performance.now();
    timerRef.current = setTimeout(() => onClose?.(), remaining);
    return () => clearTimeout(timerRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function pause() {
    if (isLoading) return;
    if (paused) return;
    setPaused(true);
    clearTimeout(timerRef.current);
    const elapsed = performance.now() - startRef.current;
    setRemaining((r) => Math.max(0, r - elapsed));
  }

  function resume() {
    if (isLoading) return;
    if (!paused) return;
    setPaused(false);
    startRef.current = performance.now();
    timerRef.current = setTimeout(() => onClose?.(), remaining);
  }

  const role = type === "error" || type === "warning" ? "alert" : "status";
  const ariaLive = type === "error" ? "assertive" : "polite";

  return (
    <div
      role={role}
      aria-live={ariaLive}
      onMouseEnter={pause}
      onMouseLeave={resume}
      className={[
        "relative rounded-xl border px-3 py-2 text-sm backdrop-blur-xl",
        "flex items-start gap-3",
        "shadow-2xl",
        cls,
      ].join(" ")}
    >
      {/* left icon */}
      <div className="mt-0.5">
        <Icon className={`h-4.5 w-4.5 ${isLoading ? "animate-spin" : ""}`} aria-hidden />
      </div>

      {/* content */}
      <div className="flex-1 min-w-0">
        <div className="text-[13px] leading-5">
          <span className="break-words">{children}</span>
        </div>

        {/* action button */}
        {action?.label ? (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-1 inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-100 hover:bg-white/10"
          >
            {action.label}
          </button>
        ) : null}
      </div>

      {/* close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="rounded-md p-1 text-current/70 hover:text-current hover:bg-white/10"
      >
        <CloseIcon className="h-4 w-4" />
      </button>

      {/* progress bar (hidden for loading) */}
      {!isLoading ? (
        <div
          className={`pointer-events-none absolute left-0 bottom-0 h-0.5 w-full rounded-b-xl bg-white/10`}
        >
          <div
            className={`h-full bg-current/70 animate-toast-progress`}
            style={{
              // drive the animation time + pause state with inline styles
              animationDuration: `${Math.max(0, remaining)}ms`,
              animationPlayState: paused ? "paused" : "running",
            }}
            aria-hidden
          />
        </div>
      ) : null}

      {/* keyframes for progress */}
      <style jsx>{`
        @keyframes toast-progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
        .animate-toast-progress {
          animation-name: toast-progress;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
}
