"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Sparkles, Send, Eraser, Copy, StopCircle } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Spinner from "@/components/ui/Spinner.jsx";

const SUGGESTIONS = [
  "Explain the highlighted function",
  "Suggest test cases for this file",
  "Refactor to be more readable",
  "Why is this algorithm O(n^2)?",
];

export default function AiPanel({ roomId }) {
  const [msgs, setMsgs] = useState([]); // {id, role: 'user'|'assistant'|'error', text, ts}
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  // keep last 200 messages
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  const canSend = value.trim().length > 0 && !busy;

  async function askAi(prompt) {
    const text = prompt.trim();
    if (!text) return;
    setBusy(true);
    const now = Date.now();

    setMsgs((m) => [
      ...m,
      { id: `u:${now}`, role: "user", text, ts: new Date().toISOString() },
    ]);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId, text }),
      });
      const json = await res.json();
      const reply = json?.text ?? "…";
      setMsgs((m) => [
        ...m,
        { id: `a:${now + 1}`, role: "assistant", text: reply, ts: new Date().toISOString() },
      ]);
    } catch {
      setMsgs((m) => [
        ...m,
        { id: `e:${now + 2}`, role: "error", text: "AI request failed.", ts: new Date().toISOString() },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function copyAll() {
    try {
      const plain = msgs.map((m) => `[${m.role}] ${m.text}`).join("\n\n");
      await navigator.clipboard.writeText(plain);
    } catch {}
  }

  return (
    <div className="h-full min-h-[300px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl grid grid-rows-[auto_1fr_auto] overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-fuchsia-300" />
          <h3 className="text-sm font-medium">AI Assistant</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <Button size="xs" variant="secondary" onClick={copyAll} className="gap-1">
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => setMsgs([])}
            className="gap-1 text-rose-300 hover:text-rose-200 hover:bg-rose-500/10"
          >
            <Eraser className="h-3.5 w-3.5" /> Clear
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="overflow-auto p-3 space-y-2">
        {msgs.length === 0 ? (
          <div className="text-xs text-zinc-400">
            Ask for help, explanations, or quick refs. Try:
            <div className="mt-2 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => askAi(s)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-300 hover:text-white hover:bg-white/10 transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {msgs.map((m) => (
          <Bubble key={m.id} role={m.role} text={m.text} />
        ))}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!canSend) return;
          askAi(value);
          setValue("");
        }}
        className="border-t border-white/10 p-2"
      >
        <div className="flex items-center gap-2">
          <input
            className="flex-1 h-9 rounded-md border border-white/10 bg-white/5 px-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-fuchsia-400/60"
            placeholder="Ask the assistant… (Shift+Enter = newline)"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (canSend) {
                  askAi(value);
                  setValue("");
                }
              }
            }}
          />
          <Button type="submit" disabled={!canSend} className="gap-1">
            {busy ? <Spinner className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            <span>{busy ? "Sending…" : "Send"}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}

function Bubble({ role, text }) {
  const isUser = role === "user";
  const isErr = role === "error";
  const base =
    "max-w-[90%] rounded-lg px-3 py-2 text-sm shadow";
  const cls = isUser
    ? "ml-auto bg-gradient-to-r from-indigo-600 to-cyan-600 text-white"
    : isErr
    ? "bg-rose-500/15 border border-rose-400/30 text-rose-200"
    : "bg-white/8 border border-white/10 text-zinc-100";
  return <div className={`${base} ${cls}`}>{text}</div>;
}
