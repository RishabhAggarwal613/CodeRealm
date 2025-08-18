"use client";

import Link from "next/link";
import { ArrowLeft, Link2, QrCode, Shield, Users, KeyRound } from "lucide-react";
import JoinRoomForm from "@/components/forms/JoinRoomForm.jsx";

export default function Page() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Ambient colorful background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.12),_transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-10">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/previous" className="text-sm text-cyan-300 hover:text-cyan-200 hover:underline">
              Previous rooms
            </Link>
            <Link href="/create" className="text-sm text-indigo-300 hover:text-indigo-200 hover:underline">
              Create a room
            </Link>
          </div>
        </div>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-200 via-sky-300 to-indigo-300">
            Join a Room
          </h1>
          <p className="mt-2 text-zinc-400">
            Enter a room code or paste an invite link to jump right in.
          </p>

          {/* Badges */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyan-200">
              <Link2 className="h-3.5 w-3.5" /> One-click link
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-indigo-200">
              <KeyRound className="h-3.5 w-3.5" /> Code support
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-pink-200">
              <Users className="h-3.5 w-3.5" /> Multi-participant
            </span>
          </div>
        </header>

        {/* Content grid */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Form card */}
          <section className="lg:col-span-3 relative">
            <div
              className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-cyan-400/30 via-indigo-500/25 to-fuchsia-500/25 blur-xl"
              aria-hidden
            />
            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 md:p-8">
              <h2 className="text-lg font-medium text-zinc-200">Enter invite</h2>
              <p className="text-sm text-zinc-400 mb-6">
                Paste the full invite link or type the 6–8 character code.
              </p>
              <JoinRoomForm />
            </div>
          </section>

          {/* Side panel */}
          <aside className="lg:col-span-2 space-y-6">
            {/* How it works */}
            <div className="relative">
              <div
                className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-cyan-400/25 to-sky-400/20 blur-xl"
                aria-hidden
              />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h3 className="text-base font-semibold text-zinc-100">How joining works</h3>
                <ul className="mt-3 space-y-3 text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <Link2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                    Use the invite link you received, or paste only the code part.
                  </li>
                  <li className="flex items-start gap-3">
                    <QrCode className="mt-0.5 h-4 w-4 text-indigo-300" />
                    If the host shows a QR, open CodeRealm on mobile and scan it.
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="mt-0.5 h-4 w-4 text-pink-300" />
                    You’ll join as a viewer or editor depending on host settings.
                  </li>
                </ul>
              </div>
            </div>

            {/* Safety note */}
            <div className="relative">
              <div
                className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-fuchsia-500/30 via-indigo-400/25 to-cyan-400/20 blur-xl"
                aria-hidden
              />
              <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                <h3 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-300" /> Stay safe
                </h3>
                <p className="mt-2 text-sm text-zinc-300">
                  Only join rooms from people you trust. Never share secrets in a shared editor.
                </p>
                <p className="mt-2 text-xs text-zinc-400">
                  Need your own space?{" "}
                  <Link href="/create" className="text-indigo-300 hover:text-indigo-200 hover:underline">
                    Create a private room
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
