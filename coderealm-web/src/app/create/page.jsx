// app/create/page.jsx
"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Users2,
  ShieldCheck,
  Clock3,
  Mic2,
  Bot,
  GitBranch,
  Globe,
  Lock,
  Timer,
} from "lucide-react";
import CreateRoomForm from "@/components/forms/CreateRoomForm.jsx";

export default function Page() {
  const features = [
    { id: "rt", label: "Real-time", icon: GitBranch, tone: "text-indigo-200" },
    { id: "voice", label: "WebRTC Voice", icon: Mic2, tone: "text-cyan-200" },
    { id: "ai", label: "AI Assistant", icon: Bot, tone: "text-pink-200" },
    { id: "privacy", label: "Private / Domain-locked", icon: Lock, tone: "text-emerald-200" },
    { id: "global", label: "Global Rooms", icon: Globe, tone: "text-sky-200" },
    { id: "timer", label: "Auto-Close Timer", icon: Timer, tone: "text-violet-200" },
  ];

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-x-hidden">
      {/* Ambient background (clipped) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[18rem] w-[18rem] sm:h-[26rem] sm:w-[26rem] md:h-[30rem] md:w-[30rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[16rem] w-[16rem] sm:h-[24rem] sm:w-[24rem] md:h-[28rem] md:w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.12),_transparent_60%)]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8 py-6 sm:py-8 md:py-12">
        {/* Top bar */}
        <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition">
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
            <span className="text-sm sm:text-base">Back to Home</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <Link href="/open" className="text-sm sm:text-base text-cyan-300 hover:text-cyan-200 hover:underline">
              Explore open rooms
            </Link>
            <Link href="/previous" className="text-sm sm:text-base text-indigo-300 hover:text-indigo-200 hover:underline">
              Open previous rooms
            </Link>
          </div>
        </div>

        {/* Header */}
        <header className="mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300 break-words">
            Create a Room
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-zinc-400 break-words">
            Spin up a collaborative coding space with real-time editing, voice, and AI assist.
          </p>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Form card */}
          <section className="lg:col-span-7 min-w-0" id="create-form">
            <div className="relative rounded-3xl overflow-hidden">
              <div
                className="absolute -inset-px rounded-3xl bg-gradient-to-tr from-indigo-500/35 via-cyan-400/25 to-fuchsia-500/25 blur-xl"
                aria-hidden
              />
              <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-4 sm:p-6 md:p-8 max-w-full [&_*]:min-w-0">
                <h2 className="text-base sm:text-lg font-medium text-zinc-200">Room details</h2>
                <p className="text-xs sm:text-sm text-zinc-400 mb-4 sm:mb-6">
                  Choose room type, language, visibility, and access options.
                </p>

                <div className="w-full max-w-full">
                  <CreateRoomForm />
                </div>

                {/* Helper row */}
                <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs sm:text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-emerald-300 shrink-0" />
                    End-to-end encrypted signaling
                  </span>
                  <span className="hidden sm:inline select-none">•</span>
                  <span className="text-zinc-400/90">Hosts can lock rooms or limit by email domain.</span>
                </div>
              </div>
            </div>
          </section>

          {/* Right side: Features + Quick tips + Help */}
          <aside className="lg:col-span-5 min-w-0 lg:pl-2 space-y-4 sm:space-y-6">
            {/* Features card */}
            <div className="relative rounded-2xl overflow-hidden">
              <div
                aria-hidden
                className="absolute -inset-px rounded-2xl bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-fuchsia-400/20 blur-xl"
              />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100">Features</h3>
                <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-2">
                  {features.map(({ id, label, icon: Icon, tone }) => (
                    <div key={id} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5">
                      <Icon className={`h-4.5 w-4.5 ${tone}`} />
                      <span className="text-[13px] sm:text-sm text-zinc-100">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick tips */}
            <div className="relative rounded-2xl overflow-hidden">
              <div
                className="absolute -inset-px rounded-2xl bg-gradient-to-tr from-fuchsia-500/30 via-indigo-400/25 to-cyan-400/20 blur-xl"
                aria-hidden
              />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100">Quick tips</h3>
                <ul className="mt-3 space-y-2.5 sm:space-y-3 text-[13px] sm:text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <Users2 className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 text-cyan-300 shrink-0" />
                    <span className="break-words">Invite with one link or restrict by domain.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 text-emerald-300 shrink-0" />
                    <span className="break-words">Use private for interviews; record only if needed.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock3 className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 text-indigo-300 shrink-0" />
                    <span className="break-words">Set an auto-close timer to keep rooms tidy.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Help */}
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-tr from-cyan-400/25 to-sky-400/20 blur-xl" aria-hidden />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-semibold text-zinc-100">Need help?</h3>
                <p className="mt-2 text-[13px] sm:text-sm text-zinc-300 break-words">
                  See the{" "}
                  <Link className="text-cyan-300 hover:text-cyan-200 hover:underline" href="/faq">
                    FAQ
                  </Link>{" "}
                  or visit{" "}
                  <Link className="text-indigo-300 hover:text-indigo-200 hover:underline" href="/about">
                    About
                  </Link>{" "}
                  to learn how CodeRealm rooms work.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile quick actions */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/40 backdrop-blur supports-[padding:max(0px,env(safe-area-inset-bottom))]:pb-[max(0px,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-7xl px-3 py-3 flex items-center justify-between gap-3">
          <Link href="#create-form" className="flex-1 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-center text-sm text-indigo-100">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" /> Quick Create
            </span>
          </Link>
          <Link href="/faq" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-cyan-100">
            Help
          </Link>
        </div>
      </div>
    </main>
  );
}
