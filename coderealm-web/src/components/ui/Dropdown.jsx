"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useId,
  createContext,
  useContext,
} from "react";
import { createPortal } from "react-dom";

/* ---------- Context to let items close the menu ---------- */
const DropdownCtx = createContext({ close: () => {} });

export default function Dropdown({
  trigger,
  children,
  align = "end",              // "start" | "center" | "end"
  side = "bottom",            // "bottom" | "top"
  offset = 8,
  defaultOpen = false,
  onOpenChange,
  portal = true,
  menuClassName = "",
  matchTriggerWidth = false,  // new: match menu width to trigger
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0, placedSide: side });
  const uid = useId();
  const triggerId = `dropdown-trigger-${uid}`;
  const menuId = `dropdown-menu-${uid}`;

  const setOpenSafe = useCallback(
    (v) => {
      setOpen(v);
      onOpenChange?.(v);
    },
    [onOpenChange]
  );

  /* Close on outside click */
  useEffect(() => {
    function onDoc(e) {
      const t = triggerRef.current;
      const m = menuRef.current;
      if (!t || !m) return;
      if (!t.contains(e.target) && !m.contains(e.target)) setOpenSafe(false);
    }
    if (open) document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, setOpenSafe]);

  /* Close on Escape / blur on Tab */
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpenSafe(false);
        queueMicrotask(() => triggerRef.current?.focus());
      }
      if (e.key === "Tab") setOpenSafe(false);
    }
    if (open) document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, setOpenSafe]);

  /* Positioning with viewport clamping + side flipping */
  const computePos = useCallback(() => {
    const t = triggerRef.current;
    const m = menuRef.current;
    if (!t || !m) return;

    const tr = t.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Use current menu size
    const mw = matchTriggerWidth ? tr.width : m.offsetWidth;
    const mh = m.offsetHeight;

    let placedSide = side;
    let top = side === "bottom" ? tr.bottom + offset : tr.top - mh - offset;

    if ((side === "top" && top < 8) || (side === "bottom" && top + mh > vh - 8)) {
      placedSide = side === "bottom" ? "top" : "bottom";
      top = placedSide === "bottom" ? tr.bottom + offset : tr.top - mh - offset;
    }

    let left;
    if (align === "start") left = tr.left;
    else if (align === "center") left = tr.left + tr.width / 2 - mw / 2;
    else left = tr.right - mw;

    const margin = 8;
    left = Math.min(Math.max(left, margin), vw - mw - margin);

    setPos({
      top: Math.round(top),
      left: Math.round(left),
      width: Math.max(180, mw),
      placedSide,
    });
  }, [align, offset, side, matchTriggerWidth]);

  useLayoutEffect(() => {
    if (!open) return;
    computePos();
    const onReflow = () => computePos();
    window.addEventListener("resize", onReflow);
    window.addEventListener("scroll", onReflow, true);
    return () => {
      window.removeEventListener("resize", onReflow);
      window.removeEventListener("scroll", onReflow, true);
    };
  }, [open, computePos]);

  /* Keyboard open from trigger */
  function onTriggerKeyDown(e) {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenSafe(true);
      requestAnimationFrame(() => focusItem("first"));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpenSafe(true);
      requestAnimationFrame(() => focusItem("last"));
    }
  }

  /* Roving focus inside menu */
  function getItems() {
    if (!menuRef.current) return [];
    return Array.from(menuRef.current.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])'));
  }
  function focusItem(which = "first") {
    const items = getItems();
    if (!items.length) return;
    if (which === "first") items[0].focus();
    else if (which === "last") items[items.length - 1].focus();
  }
  function onMenuKeyDown(e) {
    const items = getItems();
    const idx = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      (items[(idx + 1) % items.length] || items[0])?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      (items[(idx - 1 + items.length) % items.length] || items[items.length - 1])?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  /* Trigger node (supports render prop) */
  const triggerNode =
    typeof trigger === "function"
      ? trigger({
          open,
          setOpen: setOpenSafe,
          props: {
            id: triggerId,
            ref: triggerRef,
            onKeyDown: onTriggerKeyDown,
            "aria-haspopup": "menu",
            "aria-expanded": open,
            "aria-controls": open ? menuId : undefined,
          },
        })
      : (
        <button
          type="button"
          id={triggerId}
          ref={triggerRef}
          onClick={() => setOpenSafe(!open)}
          onKeyDown={onTriggerKeyDown}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          className="inline-flex"
        >
          {trigger}
        </button>
      );

  const originClass =
    pos.placedSide === "bottom"
      ? align === "start"
        ? "origin-top-left"
        : align === "end"
          ? "origin-top-right"
          : "origin-top"
      : align === "start"
        ? "origin-bottom-left"
        : align === "end"
          ? "origin-bottom-right"
          : "origin-bottom";

  /* Solid, opaque menu */
  const menuEl = open ? (
    <DropdownCtx.Provider value={{ close: () => setOpenSafe(false) }}>
      <div
        id={menuId}
        ref={menuRef}
        style={{
          position: "fixed",
          top: pos.top,
          left: pos.left,
          width: pos.width,
          zIndex: 60,
        }}
        role="menu"
        aria-orientation="vertical"
        aria-labelledby={triggerId}
        onKeyDown={onMenuKeyDown}
        className={[
          "rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-100",
          "shadow-2xl p-1",
          // simple enter animation (no plugin utilities)
          "transition ease-out duration-150",
          "opacity-100 scale-100",
          originClass,
          "max-h-[min(56vh,420px)] overflow-auto",
          menuClassName,
        ].join(" ")}
        data-side={pos.placedSide}
      >
        {/* Solid accent hairline */}
        <div aria-hidden className="pointer-events-none relative -mx-1 -mt-1 h-px bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600" />
        {children}
      </div>
    </DropdownCtx.Provider>
  ) : null;

  const portalTarget =
    (typeof window !== "undefined" && (document.getElementById("portal-root") || document.body)) || null;

  return (
    <div className="relative inline-block">
      {triggerNode}
      {open
        ? portal && portalTarget
          ? createPortal(menuEl, portalTarget)
          : menuEl
        : null}
    </div>
  );
}

/* ---------- Subcomponents (solid styles) ---------- */

Dropdown.Item = function DropdownItem({
  as: As = "button",
  children,
  className = "",
  disabled = false,
  closeOnSelect = true,
  onClick,
  ...rest
}) {
  const { close } = useContext(DropdownCtx);
  const Comp = As;
  const base = "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none";
  const active =
    "text-zinc-200 hover:text-white hover:bg-zinc-800 focus:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-cyan-500";
  const disabledCls = "opacity-50 cursor-not-allowed text-zinc-400";

  return (
    <Comp
      role="menuitem"
      aria-disabled={disabled ? "true" : undefined}
      tabIndex={disabled ? -1 : 0}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
        if (closeOnSelect) close();
      }}
      className={[base, disabled ? disabledCls : active, className].join(" ")}
      {...(As === "button" ? { type: "button" } : {})}
      {...rest}
    >
      {children}
    </Comp>
  );
};

Dropdown.Separator = function DropdownSeparator({ className = "" }) {
  return <div role="separator" className={["my-1 h-px w-full bg-zinc-700", className].join(" ")} />;
};

Dropdown.Label = function DropdownLabel({ children, className = "" }) {
  return (
    <div className={["px-2 pb-1 pt-1.5 text-[11px] uppercase tracking-wide text-zinc-400", className].join(" ")}>
      {children}
    </div>
  );
};

/* Optional right-aligned helper (e.g., shortcuts) */
Dropdown.RightSlot = function RightSlot({ children, className = "" }) {
  return <span className={["ml-auto text-xs text-zinc-400", className].join(" ")}>{children}</span>;
};
