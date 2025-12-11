"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";
import Spinner from "@/components/ui/Spinner.jsx";
import Toast from "@/components/ui/Toast.jsx";
import { Link2, ClipboardPaste, X } from "lucide-react";

function parseRoomId(raw) {
  if (!raw) return "";
  try {
    const url = new URL(raw, "http://x");
    const parts = (url.pathname || "").split("/").filter(Boolean);
    return parts[0] === "realm" ? parts[1] : raw.trim();
  } catch {
    return raw.trim();
  }
}

const HINT_EXAMPLES = ["abc123", "team-sync", "bug-bash", "refactor-lab"];

export default function JoinRoomForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  const disabled = useMemo(() => !value.trim() || busy, [value, busy]);

  async function onSubmit(e) {
    e.preventDefault();
    const id = parseRoomId(value);
    if (!id) return;
    setBusy(true);
    try {
      router.push(`/realm/${id}`);
    } catch (err) {
      setToast({ type: "error", message: err?.message || "Unable to join" });
    } finally {
      setBusy(false);
    }
  }

  async function pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setValue(text);
    } catch {
      setToast({ type: "error", message: "Clipboard access denied" });
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-3">
        {/* Input with left icon + quick actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-[1px] rounded-md bg-gradient-to-r from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25 blur-md opacity-0 focus-within:opacity-100 transition"
            />
            <Link2
              className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
              aria-hidden
            />
            <Input
              placeholder="Enter room code or invite link"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="pl-8 bg-white/5 border-white/10 focus:ring-2 focus:ring-cyan-400/60"
              aria-label="Room code or invite link"
            />
            {value ? (
              <button
                type="button"
                onClick={() => setValue("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/10 text-zinc-300"
                title="Clear"
                aria-label="Clear input"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={pasteFromClipboard}
              disabled={busy || (typeof navigator !== "undefined" && !("clipboard" in navigator))}
              className="gap-1 hidden sm:inline-flex"
              title="Paste from clipboard"
            >
              <ClipboardPaste className="h-4 w-4" />
              Paste
            </Button>

            <Button type="submit" disabled={disabled} className="min-w-[96px] justify-center gap-2">
              {busy ? <Spinner className="h-4 w-4" /> : null}
              <span>{busy ? "Joining…" : "Join"}</span>
            </Button>
          </div>
        </div>

        {/* Helper text + suggestions */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-zinc-400">
            Example formats: <span className="text-zinc-300">abc123</span> or{" "}
            <span className="text-zinc-300">https://app.coderealm.dev/realm/abc123</span>
          </p>
          <div className="hidden sm:flex flex-wrap gap-2">
            {HINT_EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setValue(ex)}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:bg-white/10 transition"
                title={`Use ${ex}`}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </form>

      {toast ? (
        <div className="mt-4">
          <Toast type={toast.type} onClose={() => setToast(null)}>
            {toast.message}
          </Toast>
        </div>
      ) : null}
    </>
  );
}
