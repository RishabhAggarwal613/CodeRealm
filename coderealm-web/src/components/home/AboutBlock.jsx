"use client";

import { useState, useMemo, useCallback } from "react";
import Button from "@/components/ui/Button.jsx";
import { Code2, Mic, Sparkles, Users2, ShieldCheck, Clock3, Wand2 } from "lucide-react";

const TABS = [
  { id: "editor", label: "Realtime Editor", Icon: Code2, gradient: "from-indigo-500 to-cyan-400" },
  { id: "voice", label: "Voice Chat", Icon: Mic, gradient: "from-pink-500 to-rose-400" },
  { id: "assist", label: "AI Assist", Icon: Sparkles, gradient: "from-fuchsia-500 to-violet-500" },
];

const FEATURES = {
  editor: [
    { icon: Users2, text: "Live cursors & selections with presence avatars." },
    { icon: ShieldCheck, text: "Conflict-free merges powered by CRDTs." },
    { icon: Clock3, text: "Latency-tolerant editing under poor networks." },
  ],
  voice: [
    { icon: Mic, text: "Low-latency WebRTC audio with mute & noise suppression." },
    { icon: ShieldCheck, text: "End-to-end media encryption by default." },
    { icon: Clock3, text: "Adaptive jitter buffer for smooth conversations." },
  ],
  assist: [
    { icon: Wand2, text: "Inline explanations & quick-fix suggestions." },
    { icon: Code2, text: "Refactors, tests, and docstrings in one click." },
    { icon: ShieldCheck, text: "Private by design—your code stays in your room." },
  ],
};

export default function AboutBlock() {
  const [active, setActive] = useState("editor");

  const ActiveIcon = useMemo(
    () => TABS.find((t) => t.id === active)?.Icon || Code2,
    [active]
  );

  const onKeyTabs = useCallback(
    (e) => {
      const idx = TABS.findIndex((t) => t.id === active);
      if (e.key === "ArrowRight") {
        setActive(TABS[(idx + 1) % TABS.length].id);
      } else if (e.key === "ArrowLeft") {
        setActive(TABS[(idx - 1 + TABS.length) % TABS.length].id);
      }
    },
    [active]
  );

  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.45),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[26rem] w-[26rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.35),_transparent_60%)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
            Why CodeRealm?
          </h2>
          <p className="text-sm text-zinc-400 mt-2">
            Ship faster with a shared editor, low-latency voice, and an AI helper tuned for pair programming.
          </p>

          {/* Segmented tabs */}
          <div
            className="mt-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-1"
            role="tablist"
            aria-label="About features"
            onKeyDown={onKeyTabs}
          >
            <div className="grid grid-cols-3 gap-1">
              {TABS.map(({ id, label, Icon, gradient }) => {
                const activeTab = id === active;
                return (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={activeTab}
                    aria-controls={`panel-${id}`}
                    id={`tab-${id}`}
                    onClick={() => setActive(id)}
                    className={`group relative rounded-lg px-3 py-2 text-sm transition text-left
                      ${activeTab ? "text-white" : "text-zinc-300 hover:text-white"}
                    `}
                  >
                    {/* glow */}
                    <div
                      aria-hidden
                      className={`absolute -inset-[1px] rounded-lg blur-md transition-opacity
                        ${activeTab ? "opacity-100" : "opacity-0 group-hover:opacity-60"}
                        bg-gradient-to-r ${gradient}
                      `}
                    />
                    <div className="relative flex items-center gap-2">
                      <span className={`${activeTab ? "text-white" : "text-zinc-300"}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel */}
          <div
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="mt-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4"
          >
            <div className="flex items-center gap-2">
              <ActiveIcon className="h-4 w-4 text-cyan-300" />
              <p className="text-sm text-zinc-300">
                {active === "editor" && "Edit the same file together with presence, cursors, and conflict-free merges."}
                {active === "voice" && "Zero-friction voice built on WebRTC with mute and noise suppression."}
                {active === "assist" && "Inline explanations, quick-fix suggestions, and code summaries."}
              </p>
            </div>

            <ul className="mt-4 space-y-2">
              {FEATURES[active].map(({ icon: Icon, text }, i) => (
                <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                  <Icon className="mt-0.5 h-4 w-4 text-indigo-300" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-4">
              <Button size="sm" className="gap-2 hover:shadow-[0_0_22px_rgba(0,229,255,0.25)]">
                <Sparkles className="h-4 w-4" />
                Try it live
              </Button>
            </div>
          </div>
        </div>

        {/* Right illustration */}
        <div className="relative">
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-indigo-500/35 via-cyan-400/25 to-fuchsia-500/25 blur-xl" aria-hidden />
          <div className="relative aspect-video rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
            {/* window chrome */}
            <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 text-xs text-zinc-300">coderealm.jsx</span>
            </div>

            {/* faux code/editor lines */}
            <div className="p-4 font-mono text-[11px] leading-5">
              <div className="h-3 w-3/5 rounded bg-white/10 animate-pulse" />
              <div className="mt-2 h-3 w-4/5 rounded bg-white/10" />
              <div className="mt-2 h-3 w-2/3 rounded bg-white/10" />
              <div className="mt-2 h-3 w-5/6 rounded bg-white/10" />
              <div className="mt-2 h-3 w-1/2 rounded bg-white/10" />

              {/* bottom toolbar mock */}
              <div className="absolute left-0 right-0 bottom-0 border-t border-white/10 bg-black/30 px-3 py-2 flex items-center gap-2">
                <span className="text-[10px] text-cyan-300 rounded border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.5">
                  Run
                </span>
                <span className="text-[10px] text-indigo-300 rounded border border-indigo-400/30 bg-indigo-400/10 px-1.5 py-0.5">
                  Format
                </span>
                <span className="text-[10px] text-zinc-300">•</span>
                <span className="text-[10px] text-zinc-400">JavaScript</span>
              </div>
            </div>
          </div>

          {/* subtle caption */}
          <p className="mt-3 text-center text-xs text-zinc-400">
            A sleek, black theme with colorful accents that match the rest of CodeRealm.
          </p>
        </div>
      </div>
    </section>
  );
}
