import Link from "next/link";
import { Home, Compass, Code2 } from "lucide-react";
import Button from "@/components/ui/Button.jsx";

export default function NotFound() {
  return (
    <main className="relative min-h-[70vh] overflow-hidden grid place-items-center px-4 py-16">
      {/* Ambient colorful background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.12),_transparent_60%)]" />
      </div>

      <div className="relative w-full max-w-xl text-center">
        {/* Gradient border glow */}
        <div
          className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-indigo-500/35 via-cyan-400/30 to-fuchsia-500/30 blur-xl"
          aria-hidden
        />
        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl px-6 py-8 md:px-8">
          <p className="text-xs tracking-widest text-zinc-400">ERROR 404</p>
          <h1 className="mt-2 text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
            Page not found
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            The page you’re looking for doesn’t exist or has been moved.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link href="/">
              <Button className="w-full justify-center gap-2">
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
            <Link href="/open">
              <Button variant="secondary" className="w-full justify-center gap-2">
                <Compass className="h-4 w-4" />
                Open rooms
              </Button>
            </Link>
            <Link href="/create">
              <Button variant="ghost" className="w-full justify-center gap-2 hover:shadow-[0_0_22px_rgba(0,229,255,0.2)]">
                <Code2 className="h-4 w-4" />
                Create room
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
