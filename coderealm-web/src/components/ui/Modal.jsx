"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/**
 * Polished, accessible modal for CodeRealm.
 *
 * Props:
 * - open: boolean
 * - onClose?: () => void
 * - title?: ReactNode
 * - description?: ReactNode (for aria-describedby)
 * - footer?: ReactNode
 * - size?: "sm" | "md" | "lg" | "xl"
 * - showClose?: boolean (default true)
 * - closeOnOverlay?: boolean (default true)
 * - className?: string (extra panel classes)
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  showClose = true,
  closeOnOverlay = true,
  className = "",
}) {
  const panelRef = useRef(null);
  const previouslyFocused = useRef(null);
  const [visible, setVisible] = useState(false);
  const titleId = useId();
  const descId = useId();

  // mount portal target
  const [portalEl, setPortalEl] = useState(null);
  useEffect(() => {
    setPortalEl(document.getElementById("portal-root") || document.body);
  }, []);

  // side effects on open
  useEffect(() => {
    if (!open) return;
    // lock scroll
    const { classList } = document.documentElement;
    classList.add("overflow-hidden");

    previouslyFocused.current = document.activeElement;

    // next tick -> animate + focus
    const id = requestAnimationFrame(() => {
      setVisible(true);
      // focus first focusable
      const first = getFocusable(panelRef.current)[0];
      (first || panelRef.current)?.focus();
    });

    return () => {
      cancelAnimationFrame(id);
    };
  }, [open]);

  // cleanup on close
  useEffect(() => {
    if (!open) {
      document.documentElement.classList.remove("overflow-hidden");
      // restore focus
      previouslyFocused.current && previouslyFocused.current.focus?.();
      setVisible(false);
    }
  }, [open]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      }
      if (e.key === "Tab") trapTab(e, panelRef.current);
    }
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);

  if (!open || !portalEl) return null;

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-3xl",
  };

  const panelCls = [
    "relative w-full",
    sizes[size] || sizes.md,
    "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl",
    "outline-none", // for focus ring on panel
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div
      className="fixed inset-0 z-50"
      role="presentation"
      aria-hidden={!open}
    >
      {/* Overlay */}
      <div
        className={[
          "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity",
          visible ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={() => {
          if (closeOnOverlay) onClose?.();
        }}
      />

      {/* Panel wrapper */}
      <div className="absolute inset-0 grid place-items-center px-4">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={description ? descId : undefined}
          tabIndex={-1}
          className={[
            panelCls,
            "transition duration-200",
            visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-[0.98]",
          ].join(" ")}
        >
          {/* Header */}
          {(title || showClose) && (
            <div className="relative border-b border-white/10 px-4 py-3">
              {/* gradient hairline */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/40 via-cyan-400/30 to-fuchsia-500/40"
              />
              <h3 id={titleId} className="text-base font-semibold text-zinc-100 pr-8">
                {title}
              </h3>
              {description ? (
                <p id={descId} className="mt-1 text-xs text-zinc-400">
                  {description}
                </p>
              ) : null}
              {showClose && (
                <button
                  type="button"
                  onClick={() => onClose?.()}
                  className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-300 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {/* Body */}
          <div className="px-4 py-4">{children}</div>

          {/* Footer */}
          {footer ? (
            <div className="border-t border-white/10 px-4 py-3">
              {footer}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    portalEl
  );
}

/* ---------- helpers ---------- */

function getFocusable(root) {
  if (!root) return [];
  const selectors =
    'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
  const nodes = Array.from(root.querySelectorAll(selectors));
  return nodes.filter(
    (el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden")
  );
}

function trapTab(e, root) {
  if (!root) return;
  if (e.key !== "Tab") return;

  const items = getFocusable(root);
  if (!items.length) return;

  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first || !root.contains(active)) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (active === last) {
      e.preventDefault();
      first.focus();
    }
  }
}
