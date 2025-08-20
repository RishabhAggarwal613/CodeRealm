"use client";

import { forwardRef, useState } from "react";

 
const Select = forwardRef(function Select(
  {
    className = "",
    variant = "default",
    size = "md",
    error = "",
    leading = null,
    withChevron = true,
    disabled = false,
    multiple = false,
    children,
    ...props
  },
  ref
) {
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

    // paddings with adornments
    const leftPad = leading ? "pl-8" : sizes.padX;
    const rightPad =
      multiple || !withChevron ? sizes.padX : "pr-9"; // space for chevron

    const ringOK = "focus:ring-2 focus:ring-cyan-400/60";
    const ringErr = "border-rose-400/40 focus:ring-2 focus:ring-rose-400/60";

    // For multiple selects, we don't fix height
    const heightClass = multiple ? "min-h-[2.75rem] py-1.5" : sizes.h;

    const cls = [
      "w-full rounded-md outline-none border",
      "text-zinc-100 placeholder:text-zinc-500",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      "appearance-none", // hide native arrow
      variants,
      error ? ringErr : ringOK,
      heightClass,
      sizes.text,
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

        <select
          ref={ref}
          className={cls}
          aria-invalid={!!error || undefined}
          disabled={disabled}
          multiple={multiple}
          {...props}
        >
          {children}
        </select>

        {/* chevron */}
        {!multiple && withChevron ? (
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400">
            {/* inline chevron svg to avoid extra deps */}
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M5 7l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        ) : null}

        {/* helper text when error is a string */}
        {typeof error === "string" && error.trim() ? (
          <p className="mt-1 text-xs text-rose-300">{error}</p>
        ) : null}
      </div>
    );
  }
);

export default Select;
