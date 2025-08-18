"use client";

import Link from "next/link";
import { ArrowRight, Play, Compass, Code2 } from "lucide-react";
import Button from "@/components/ui/Button.jsx";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-12 md:py-20">
      {/* animated ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-[-30%] h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(124,77,255,.35), rgba(0,229,255,.28), rgba(255,122,26,.22), rgba(124,77,255,.35))",
            animation: "cr-spin 24s linear infinite",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-300 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Realtime by design
          </div>

          <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
              Collaborative coding
            </span>{" "}
            that feels instant
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            Create a room, invite your team, and build together with voice and AI.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/create">
              <Button className="group gap-2 hover:shadow-[0_0_26px_rgba(0,229,255,.25)]">
                <Play className="h-4 w-4" />
                Get started
                <ArrowRight className="h-4 w-4 transition -translate-x-0 group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <Link href="/open">
              <Button variant="secondary" className="gap-2">
                <Compass className="h-4 w-4" />
                Explore rooms
              </Button>
            </Link>
          </div>

          <p className="mt-3 text-xs text-zinc-500">
            Tip: Press <kbd className="rounded bg-white/10 px-1 py-0.5">⌘/Ctrl</kbd> +{" "}
            <kbd className="rounded bg-white/10 px-1 py-0.5">Enter</kbd> to run code in the editor.
          </p>
        </div>

        <div className="relative aspect-[16/10] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
          <div aria-hidden className="absolute -inset-[1px] rounded-[1.1rem] bg-gradient-to-tr from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25 blur-xl" />

          <div
            className="absolute left-4 top-4 w-[62%] rounded-xl border border-white/10 bg-black/50 p-3 shadow-2xl"
            style={{ animation: "cr-float 6s ease-in-out infinite" }}
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 text-[11px] text-zinc-300">app.jsx</span>
            </div>
            <div className="space-y-2 font-mono text-[10.5px] leading-4">
              <div className="h-3 w-5/6 rounded bg-white/10" />
              <div className="h-3 w-2/3 rounded bg-white/10" />
              <div className="h-3 w-4/5 rounded bg-white/10" />
              <div className="h-3 w-1/2 rounded bg-white/10" />
              <div className="relative mt-1 h-3 w-1/3 rounded bg-white/10">
                <span
                  className="absolute -right-1 top-0 h-3 w-[2px] bg-cyan-300"
                  style={{ animation: "cr-caret 1.1s steps(1) infinite" }}
                />
              </div>
            </div>
          </div>

          <div
            className="absolute bottom-4 right-4 w-[56%] rounded-xl border border-white/10 bg-black/60 p-3 shadow-2xl"
            style={{ animation: "cr-float 7.5s ease-in-out infinite", animationDelay: "0.25s" }}
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="text-[11px] text-cyan-300">Terminal</span>
              <span className="text-[10px] text-zinc-500">•</span>
              <span className="text-[10px] text-zinc-400">/workspace</span>
            </div>
            <div className="font-mono text-[10.5px] leading-5 text-zinc-200">
              <div>
                <span className="text-cyan-300">$</span> node app.js
              </div>
              <div className="text-emerald-300">✔ Listening on http://localhost:3000</div>
              <div className="text-zinc-400">GET / 200 (3ms)</div>
            </div>
          </div>

          <div
            className="absolute right-10 top-6 h-2 w-2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(124,77,255,.7) 40%, rgba(124,77,255,0) 70%)",
              animation: "cr-glow 2.6s ease-in-out infinite",
            }}
            aria-hidden
          />

          <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300 backdrop-blur">
            <Code2 className="h-3.5 w-3.5 text-cyan-300" />
            Monaco-powered
          </div>
        </div>
      </div>

      {/* keyframes (client-only) */}
      <style jsx>{`
        @keyframes cr-spin { to { transform: translate(-50%, 0) rotate(360deg); } }
        @keyframes cr-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
        @keyframes cr-caret { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
        @keyframes cr-glow { 0%, 100% { transform: scale(1); opacity: .6 } 50% { transform: scale(1.25); opacity: 1 } }
      `}</style>
    </section>
  );
}
