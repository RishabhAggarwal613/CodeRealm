"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Github, UserPlus, Chrome, Eye, EyeOff } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";
import Spinner from "@/components/ui/Spinner.jsx";
import Toast from "@/components/ui/Toast.jsx";
import { signUpWithEmail, signInWithProvider, signInAsGuest } from "@/lib/auth";

export default function Page() {
  const router = useRouter();
  const search = useSearchParams();
  const nextPath = search.get("next") || "/create";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [cpwd, setCpwd] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  const mismatch = useMemo(() => pwd && cpwd && pwd !== cpwd, [pwd, cpwd]);

  // simple strength calc
  const strength = useMemo(() => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    const label =
      score <= 1 ? "Very weak" :
      score === 2 ? "Weak" :
      score === 3 ? "Moderate" :
      score === 4 ? "Strong" : "Very strong";
    const width = `${(score / 5) * 100}%`;
    return { score, label, width };
  }, [pwd]);

  const disabled = useMemo(
    () => !name || !email || !pwd || !cpwd || mismatch || !agree || busy,
    [name, email, pwd, cpwd, mismatch, agree, busy]
  );

  async function handleEmailSignup(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await signUpWithEmail({ name, email, password: pwd });
      router.push(nextPath);
    } catch (err) {
      setToast({ type: "error", message: err?.message || "Unable to create account" });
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
    if (status === "verify-email") setToast({ type: "success", message: "Check your inbox to verify your email." });
  }, [search]);

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden flex items-center justify-center px-4 py-10">
      {/* Ambient colorful background */}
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
            <div className="mx-auto mb-3 h-12 w-12 rounded-2xl grid place-items-center bg-gradient-to-br from-fuchsia-500 to-indigo-400 shadow-[0_0_25px] shadow-fuchsia-500/25">
              <UserPlus className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-300 via-indigo-300 to-cyan-200">
              Create your account
            </h1>
            <p className="text-sm text-zinc-400 mt-1">Join CodeRealm and start collaborating.</p>
          </div>

          {/* Provider buttons */}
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

          {/* Email signup */}
          <form onSubmit={handleEmailSignup} className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium text-zinc-200">Full name</label>
              <Input
                id="name"
                type="text"
                placeholder="Ada Lovelace"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
                className="bg-white/5 border-white/10 focus:ring-2 focus:ring-fuchsia-400/60"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium text-zinc-200">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="bg-white/5 border-white/10 focus:ring-2 focus:ring-cyan-400/60"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="password" className="text-sm font-medium text-zinc-200">Password</label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  autoComplete="new-password"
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

              {/* Strength meter */}
              <div className="mt-1">
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-cyan-400"
                    style={{ width: strength.width }}
                  />
                </div>
                <p
                  className={`mt-1 text-xs ${
                    strength.score <= 2 ? "text-red-300" :
                    strength.score === 3 ? "text-yellow-300" :
                    "text-emerald-300"
                  }`}
                >
                  {pwd ? strength.label : "Use 8+ chars with a mix of cases, numbers & symbols"}
                </p>
              </div>
            </div>

            <div className="grid gap-2">
              <label htmlFor="cpassword" className="text-sm font-medium text-zinc-200">Confirm password</label>
              <div className="relative">
                <Input
                  id="cpassword"
                  type={showCpw ? "text" : "password"}
                  placeholder="••••••••"
                  value={cpwd}
                  onChange={(e) => setCpwd(e.target.value)}
                  autoComplete="new-password"
                  required
                  className="pr-10 bg-white/5 border-white/10 focus:ring-2 focus:ring-indigo-400/60"
                />
                <button
                  type="button"
                  onClick={() => setShowCpw((v) => !v)}
                  aria-label={showCpw ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-2 grid place-items-center text-zinc-400 hover:text-zinc-200"
                  tabIndex={-1}
                >
                  {showCpw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {mismatch ? <p className="text-xs text-red-400">Passwords do not match</p> : null}
            </div>

            <label className="flex items-start gap-2 text-sm select-none">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 checked:bg-indigo-500 accent-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-indigo-400/60"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span className="text-zinc-400">
                I agree to the{" "}
                <Link href="/terms" className="text-indigo-300 hover:text-indigo-200 hover:underline">Terms</Link> and{" "}
                <Link href="/privacy" className="text-cyan-300 hover:text-cyan-200 hover:underline">Privacy Policy</Link>.
              </span>
            </label>

            <Button
              type="submit"
              disabled={disabled}
              className="w-full justify-center hover:shadow-[0_0_28px_rgba(255,61,113,0.25)]"
            >
              {busy ? <Spinner className="h-4 w-4" /> : null}
              <span className={busy ? "ml-2" : ""}>Create account</span>
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-zinc-400">
            Already have an account?{" "}
            <Link href="/login" className="text-indigo-300 hover:text-indigo-200 hover:underline">
              Sign in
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

