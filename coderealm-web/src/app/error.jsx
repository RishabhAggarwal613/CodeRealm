"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home, BookOpen } from "lucide-react";
import Button from "@/components/ui/Button.jsx";

export default function Error({ error, reset }) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <main className="relative min-h-[70vh] overflow-hidden grid place-items-center px-4 py-16">
      {/* Ambient colorful background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.12),_transparent_60%)]" />
      </div>

      <div className="relative w-full max-w-xl">
        {/* Gradient border glow */}
        <div
          className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-pink-500/35 via-indigo-500/30 to-cyan-400/30 blur-xl"
          aria-hidden
        />
        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 md:p-8 text-center">
          <div className="mx-auto mb-3 h-12 w-12 rounded-2xl grid place-items-center bg-gradient-to-br from-pink-500 to-orange-400 shadow-[0_0_25px] shadow-pink-500/25">
            <AlertTriangle className="h-6 w-6 text-white" />
          </div>

          <h1 className="text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-300 via-indigo-300 to-cyan-200">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            An unexpected error occurred. You can try again or go back home.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={() => reset()} className="gap-2 justify-center w-full sm:w-auto">
              <RotateCcw className="h-4 w-4" />
              Try again
            </Button>
            <Link href="/" className="w-full sm:w-auto">
              <Button variant="secondary" className="gap-2 w-full justify-center">
                <Home className="h-4 w-4" />
                Go home
              </Button>
            </Link>
            <Link href="/faq" className="w-full sm:w-auto">
              <Button variant="ghost" className="gap-2 w-full justify-center">
                <BookOpen className="h-4 w-4" />
                Help / FAQ
              </Button>
            </Link>
          </div>

          {/* Details (collapsible) */}
          {error?.message ? (
            <details className="mt-5 text-left">
              <summary className="cursor-pointer text-sm text-zinc-300 hover:text-zinc-100">
                Show error details
              </summary>
              <pre className="mt-2 max-h-48 overflow-auto rounded-xl bg-black/40 p-3 text-xs text-zinc-300 whitespace-pre-wrap break-words border border-white/10">
                {String(error.message)}
              </pre>
            </details>
          ) : null}
        </div>
      </div>
    </main>
  );
}
