"use client";

import { forwardRef, useMemo, useState } from "react";

const Input = forwardRef(function Input(
  {
    className = "",
    variant = "default",
    size = "md",
    error = "",
    leading = null,
    trailing = null,
    revealable = false,
    type = "text",
    disabled = false,
    ...props
  },
  ref
) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password" && revealable;
  const inputType = isPassword ? (show ? "text" : "password") : type;

  const sizes = {
    xs: { h: "h-8", text: "text-[11px]", padX: "px-2" },
    sm: { h: "h-9", text: "text-sm", padX: "px-2.5" },
    md: { h: "h-10", text: "text-sm", padX: "px-3" },
    lg: { h: "h-11", text: "text-base", padX: "px-3.5" },
  }[size] || { h: "h-10", text: "text-sm", padX: "px-3" };

  const variants = {
    default: "border-white/10 bg-white/5 backdrop-blur",
    outline: "border-white/15 bg-transparent",
    subtle: "border-white/10 bg-white/[0.04] backdrop-blur",
  }[variant] || "border-white/10 bg-white/5 backdrop-blur";

  const leftPad = leading ? "pl-8" : sizes.padX;
  const rightPad = trailing || isPassword ? "pr-9" : sizes.padX;

  const ringOK = "focus:ring-2 focus:ring-cyan-400/60";
  const ringErr = "border-rose-400/40 focus:ring-2 focus:ring-rose-400/60";

  const base =
    "w-full rounded-md outline-none placeholder:text-zinc-500 text-zinc-100 " +
    "disabled:opacity-50 disabled:cursor-not-allowed border";

  const cls = [
    base,
    sizes.h,
    sizes.text,
    variants,
    error ? ringErr : ringOK,
    leftPad,
    rightPad,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="relative">
      {/* focus glow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-[1px] rounded-md blur-md transition-opacity ${
          error ? "opacity-100" : "opacity-0 focus-within:opacity-100"
        } bg-gradient-to-r ${
          error
            ? "from-rose-500/30 via-rose-400/25 to-rose-500/30"
            : "from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25"
        }`}
      />

      {/* leading adornment */}
      {leading ? (
        <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-zinc-400">
          {leading}
        </span>
      ) : null}

      <input
        ref={ref}
        type={inputType}
        className={cls}
        aria-invalid={!!error || undefined}
        disabled={disabled}
        {...props}
      />

      {/* trailing adornment / password toggle */}
      {isPassword ? (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-1.5 py-0.5 text-[11px] text-zinc-300 hover:text-white hover:bg-white/10"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? "Hide" : "Show"}
        </button>
      ) : trailing ? (
        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400">
          {trailing}
        </span>
      ) : null}

      {/* helper text when error is a string */}
      {typeof error === "string" && error.trim() ? (
        <p className="mt-1 text-xs text-rose-300">{error}</p>
      ) : null}
    </div>
  );
});

export default Input;
