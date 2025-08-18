"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button.jsx";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/create", label: "Create" },
  { href: "/join", label: "Join" },
  { href: "/open", label: "Open" },
  { href: "/previous", label: "Previous" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-zinc-800 bg-zinc-900">
      {/* solid accent hairline */}
      <div
        aria-hidden
        className="h-[1px] w-full bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600"
      />

      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="inline-grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </span>
          <span className="bg-gradient-to-r from-indigo-200 via-cyan-200 to-sky-200 bg-clip-text text-base font-semibold tracking-tight text-transparent">
            CodeRealm
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={[
                  "group relative rounded-md px-3 py-2 text-sm transition",
                  active
                    ? "text-white"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800",
                ].join(" ")}
              >
                {l.label}
                {/* active/hover underline */}
                <span
                  aria-hidden
                  className={[
                    "pointer-events-none absolute inset-x-2 -bottom-0.5 h-0.5 rounded",
                    "bg-gradient-to-r from-indigo-600 via-cyan-500 to-fuchsia-600",
                    "transition-opacity",
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-80",
                  ].join(" ")}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login">
            <Button
              size="sm"
              variant="secondary"
              className="focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              Sign in
            </Button>
          </Link>
          <Link href="/signup">
            <Button
              size="sm"
              className="focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              Sign up
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-zinc-200 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sheet (solid) */}
      {open ? (
        <div className="md:hidden">
          <div className="mx-3 mt-2 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl">
            <div className="grid">
              {LINKS.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={[
                      "flex items-center justify-between px-4 py-3 text-sm transition",
                      active
                        ? "bg-zinc-800 text-white"
                        : "text-zinc-200 hover:bg-zinc-800 hover:text-white",
                    ].join(" ")}
                  >
                    <span>{l.label}</span>
                    <span
                      aria-hidden
                      className={[
                        "h-1.5 w-1.5 rounded-full",
                        active ? "bg-cyan-500" : "bg-zinc-600",
                      ].join(" ")}
                    />
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center gap-2 border-t border-zinc-800 px-3 py-3">
              <Link href="/login" className="flex-1">
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  Sign in
                </Button>
              </Link>
              <Link href="/signup" className="flex-1">
                <Button
                  size="sm"
                  className="w-full focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
