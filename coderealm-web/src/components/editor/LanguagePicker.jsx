"use client";

import { ChevronDown } from "lucide-react";

const LANGS = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "cpp", label: "C++" },
  { id: "c", label: "C" },
  { id: "go", label: "Go" },
  { id: "rust", label: "Rust" },
  { id: "json", label: "JSON" },
  { id: "markdown", label: "Markdown" },
];

/**
 * LanguagePicker
 * - Default "select" variant: native <select> with CR glow + focus ring
 * - Optional "segmented" variant: pill buttons (good for desktop toolbars)
 */
export default function LanguagePicker({
  value = "javascript",
  onChange,
  languages = LANGS,
  variant = "select",
  className = "",
  "aria-label": ariaLabel = "Language",
}) {
  if (variant === "segmented") {
    return (
      <div
        role="listbox"
        aria-label={ariaLabel}
        className={`flex items-center gap-1.5 overflow-x-auto rounded-lg p-1.5 border border-white/10 bg-white/5 backdrop-blur-md ${className}`}
      >
        {languages.map((l) => {
          const active = l.id === value;
          return (
            <button
              key={l.id}
              role="option"
              aria-selected={active}
              onClick={() => onChange?.(l.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs transition
                ${active
                  ? "text-white bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_18px_rgba(0,229,255,0.25)]"
                  : "text-zinc-300 hover:text-white hover:bg-white/10"
                }`}
              title={l.label}
            >
              {l.label}
            </button>
          );
        })}
      </div>
    );
  }

  // Default: native select with custom chrome
  return (
    <div className={`relative group inline-flex ${className}`}>
      {/* subtle gradient glow frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[1px] rounded-md bg-gradient-to-r from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25 blur-md opacity-0 group-focus-within:opacity-100 transition"
      />
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="peer appearance-none h-9 rounded-md border border-white/10 bg-white/5 pl-3 pr-9 text-sm text-zinc-100 outline-none
                   focus:ring-2 focus:ring-cyan-400/60 hover:border-white/20"
      >
        {languages.map((l) => (
          <option key={l.id} value={l.id}>
            {l.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 peer-focus:text-cyan-300 transition"
        aria-hidden
      />
    </div>
  );
}
