import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 border-t border-white/10 py-8">
      {/* subtle gradient divider */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* ambient color glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 -left-20 h-56 w-56 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.45),_transparent_60%)]" />
        <div className="absolute -bottom-20 -right-16 h-56 w-56 rounded-full blur-3xl opacity-30 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.35),_transparent_60%)]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-300" />
          <span className="bg-gradient-to-r from-indigo-200 via-cyan-200 to-sky-200 bg-clip-text text-transparent">
            © {year} CodeRealm
          </span>
        </div>

        <nav className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-zinc-200 hover:underline underline-offset-4">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-zinc-200 hover:underline underline-offset-4">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
