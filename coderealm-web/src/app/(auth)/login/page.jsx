"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Github, LogIn, Chrome, Eye, EyeOff } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";
import Spinner from "@/components/ui/Spinner.jsx";
import Toast from "@/components/ui/Toast.jsx";
import { signInWithEmail, signInWithProvider, signInAsGuest } from "@/lib/auth";

export default function Page() {
  const router = useRouter();
  const search = useSearchParams();
  const nextPath = search.get("next") || "/create";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  const disabled = useMemo(() => !email || !password || busy, [email, password, busy]);

  async function handleEmailLogin(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await signInWithEmail({ email, password });
      if (res?.redirectUrl) router.push(res.redirectUrl);
      else router.push(nextPath);
    } catch (err) {
      setToast({ type: "error", message: err?.message || "Unable to sign in" });
    } finally {
      setBusy(false);
    }
  }

  async function handleProvider(p) {
    setBusy(true);
    try {
      const result = await signInWithProvider(p);
      if (typeof result === "string") window.location.href = result;
    } catch (err) {
      setToast({ type: "error", message: err?.message || `Failed to start ${p} sign in` });
      setBusy(false);
    }
  }

  async function handleGuest() {
    setBusy(true);
    try {
      await signInAsGuest();
      router.push(nextPath);
    } catch (err) {
      setToast({ type: "error", message: err?.message || "Guest access failed" });
      setBusy(false);
    }
  }

  useEffect(() => {
    const status = search.get("status");
    if (status === "verified") setToast({ type: "success", message: "Email verified. Please sign in." });
    if (status === "logout") setToast({ type: "success", message: "Signed out successfully." });
  }, [search]);

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden flex items-center justify-center px-4 py-10">
      {/* colorful ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.15),_transparent_60%)]" />
      </div>

      <div className="relative w-full max-w-md">
        {/* gradient border glow */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-indigo-500/40 via-cyan-400/30 to-fuchsia-500/30 blur-xl" aria-hidden />
        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-6 md:p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 h-12 w-12 rounded-2xl grid place-items-center bg-gradient-to-br from-indigo-500 to-cyan-400 shadow-[0_0_25px] shadow-cyan-500/20">
              <LogIn className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
              Sign in to CodeRealm
            </h1>
            <p className="text-sm text-zinc-400 mt-1">Collaborate, code, and ship together.</p>
          </div>

          {/* Provider buttons with hover glow */}
          <div className="grid gap-3">
            <div className="group relative">
              <div className="absolute -inset-1 rounded-xl opacity-60 blur-lg transition group-hover:opacity-90 bg-gradient-to-r from-indigo-500 to-cyan-400" />
              <Button
                onClick={() => handleProvider("google")}
                disabled={busy}
                className="relative w-full justify-center"
              >
                {busy ? <Spinner className="h-4 w-4" /> : <Chrome className="h-4 w-4" />}
                <span className="ml-2">Continue with Google</span>
              </Button>
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 rounded-xl opacity-50 blur-lg transition group-hover:opacity-90 bg-gradient-to-r from-fuchsia-500 to-pink-500" />
              <Button
                onClick={() => handleProvider("github")}
                disabled={busy}
                variant="secondary"
                className="relative w-full justify-center"
              >
                <Github className="h-4 w-4" />
                <span className="ml-2">Continue with GitHub</span>
              </Button>
            </div>

            <Button
              onClick={handleGuest}
              disabled={busy}
              variant="ghost"
              className="w-full justify-center hover:shadow-[0_0_24px_rgba(198,255,0,0.25)]"
            >
              Continue as Guest
            </Button>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <span className="text-xs text-zinc-400">or</span>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          </div>

          {/* Email login */}
          <form onSubmit={handleEmailLogin} className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium text-zinc-200">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                autoFocus
                required
                className="bg-white/5 border-white/10 focus:ring-2 focus:ring-cyan-400/60"
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-zinc-200">
                  Password
                </label>
                <Link href="/forgot" className="text-xs text-cyan-300 hover:text-cyan-200 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="pr-10 bg-white/5 border-white/10 focus:ring-2 focus:ring-indigo-400/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-2 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={disabled}
              className="w-full justify-center hover:shadow-[0_0_28px_rgba(0,229,255,0.25)]"
            >
              {busy ? <Spinner className="h-4 w-4" /> : null}
              <span className={busy ? "ml-2" : ""}>Sign in</span>
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-indigo-300 hover:text-indigo-200 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </div>

      {toast ? (
        <div className="fixed bottom-4 inset-x-0 mx-auto w-full max-w-md px-4" aria-live="polite" role="status">
          <Toast type={toast.type} onClose={() => setToast(null)}>
            {toast.message}
          </Toast>
        </div>
      ) : null}
    </main>
  );
}
