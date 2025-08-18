"use client";

import { useState, useCallback } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const Q = [
  { q: "Is it free to start?", a: "Yes. You can create public rooms without limits during beta." },
  { q: "Do I need an account?", a: "No. Join via link or continue as guest; sign in to save history." },
  {
    q: "Which languages are supported?",
    a: "JavaScript, TypeScript, Python, Java, C/C++, Go, Rust, Markdown, and more via Monaco.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  const onKey = useCallback(
    (e) => {
      const max = Q.length - 1;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setOpen((i) => (i < max ? i + 1 : 0));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setOpen((i) => (i > 0 ? i - 1 : max));
      }
    },
    []
  );

  return (
    <section className="relative py-12 md:py-16 border-t border-white/10 overflow-hidden">
      {/* subtle ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.45),_transparent_60%)]" />
        <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.35),_transparent_60%)]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-cyan-300" />
          <h2 className="text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
            Frequently asked questions
          </h2>
        </div>

        <div
          className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
          role="tablist"
          aria-label="FAQ"
          onKeyDown={onKey}
        >
          {Q.map((item, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-trigger-${i}`;
            return (
              <div key={i} className="group relative">
                {/* glow accent when open/hover */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -inset-[1px] rounded-2xl blur-md transition-opacity
                    ${isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-60"}
                    bg-gradient-to-r from-indigo-500/30 via-cyan-400/20 to-fuchsia-500/20
                  `}
                />

                <button
                  id={btnId}
                  role="tab"
                  aria-controls={panelId}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="relative w-full text-left px-4 py-4 md:px-6 md:py-5 hover:bg-white/5 transition flex items-start justify-between gap-4"
                >
                  <span className="font-medium text-zinc-100">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 mt-1 text-zinc-400 transition-transform ${
                      isOpen ? "rotate-180 text-cyan-300" : "group-hover:text-zinc-300"
                    }`}
                    aria-hidden
                  />
                </button>

                <div
                  id={panelId}
                  role="tabpanel"
                  aria-labelledby={btnId}
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-4 pb-4 md:px-6 md:pb-5 text-sm leading-relaxed text-zinc-300">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* helper footer */}
        <p className="mt-4 text-xs text-zinc-400">
          Still stuck? Reach out at{" "}
          <a href="mailto:support@coderealm.dev" className="text-cyan-300 hover:text-cyan-200 hover:underline">
            support@coderealm.dev
          </a>
          .
        </p>
      </div>
    </section>
  );
}
