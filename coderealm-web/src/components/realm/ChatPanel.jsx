"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Eraser, Copy } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Spinner from "@/components/ui/Spinner.jsx";

export default function ChatPanel({ roomId }) {
  const [msgs, setMsgs] = useState([]); // {id, text, ts, me}
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  const canSend = value.trim().length > 0 && !busy;

  function send() {
    if (!canSend) return;
    setBusy(true);
    const m = { id: Date.now(), text: value.trim(), ts: new Date().toISOString(), me: true };
    setMsgs((v) => [...v, m]);
    setValue("");
    setTimeout(() => setBusy(false), 120);
  }

  async function copyAll() {
    try {
      const plain = msgs.map((m) => `${m.me ? "[me]" : "[room]"} ${m.text}`).join("\n");
      await navigator.clipboard.writeText(plain);
    } catch {}
  }

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl grid grid-rows-[auto_1fr_auto] overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
        <div className="text-sm font-medium">Room Chat</div>
        <div className="flex items-center gap-1.5">
          <Button size="xs" variant="secondary" onClick={copyAll} className="gap-1">
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>
          <Button size="xs" variant="ghost" onClick={() => setMsgs([])} className="gap-1">
            <Eraser className="h-3.5 w-3.5" /> Clear
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="overflow-auto p-3 space-y-2">
        {msgs.length === 0 ? <p className="text-xs text-zinc-400">No messages yet.</p> : null}
        {msgs.map((m) => (
          <div
            key={m.id}
            className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
              m.me
                ? "ml-auto bg-gradient-to-r from-indigo-600 to-cyan-600 text-white"
                : "bg-white/8 border border-white/10 text-zinc-100"
            }`}
          >
            {m.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="border-t border-white/10 p-2"
      >
        <div className="flex items-center gap-2">
          <input
            className="flex-1 h-9 rounded-md border border-white/10 bg-white/5 px-2 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-cyan-400/60"
            placeholder="Message…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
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
