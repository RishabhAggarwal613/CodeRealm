export default function Loading() {
  return (
    <main
      className="relative mx-auto max-w-6xl px-4 py-10"
      aria-busy="true"
      aria-live="polite"
    >
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="relative inline-block">
          <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-indigo-500/40 via-cyan-400/30 to-fuchsia-500/30 blur-lg" />
          <div className="relative h-9 w-56 rounded-xl bg-white/5 border border-white/10 animate-pulse" />
        </div>
        <div className="mt-3 h-4 w-80 rounded-lg bg-white/10 animate-pulse" />
      </div>

      {/* Cards/grid skeleton (CR-style glass + glow) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="relative">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/30 via-cyan-400/20 to-fuchsia-500/20 blur-xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="h-4 w-2/3 rounded bg-white/10 animate-pulse" />
              <div className="mt-2 h-3 w-full rounded bg-white/10 animate-pulse" />
              <div className="mt-1 h-3 w-5/6 rounded bg-white/10 animate-pulse" />
              <div className="mt-4 h-9 w-full rounded bg-white/10 animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom wide block skeleton */}
      <div className="mt-8 relative">
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-indigo-500/30 via-cyan-400/20 to-fuchsia-500/20 blur-xl" />
        <div className="relative h-64 w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl animate-pulse" />
      </div>

      <span className="sr-only">Loading content…</span>
    </main>
  );
}
