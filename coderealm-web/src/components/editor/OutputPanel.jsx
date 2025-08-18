"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Trash2, Copy, Pause, Play, ScrollText } from "lucide-react";

export default function OutputPanel({ roomId }) {
  const [lines, setLines] = useState([]);
  const [autoScroll, setAutoScroll] = useState(true);
  const [wrap, setWrap] = useState(true);
  const endRef = useRef(null);

  // Join all output into plain text (for copy)
  const plain = useMemo(
    () =>
      lines
        .map((l) => {
          const time = l.ts ? `[${fmtTime(l.ts)}] ` : "";
          const body =
            typeof l.data === "string" ? l.data : JSON.stringify(l.data, null, 2);
          return `${time}${body}`;
        })
        .join("\n"),
    [lines]
  );

  useEffect(() => {
    function onMsg(e) {
      const d = e.detail || {};
      if (d.type === "run" || d.type === "log" || d.type === "error") {
        // If an event is room-scoped, ignore others
        if (d.roomId && d.roomId !== roomId) return;
        setLines((prev) => [...prev, { ...d, ts: Date.now() }].slice(-500)); // keep last 500
      }
    }
    window.addEventListener("coderealm:output", onMsg);
    return () => window.removeEventListener("coderealm:output", onMsg);
  }, [roomId]);

  useEffect(() => {
    if (!autoScroll) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines.length, autoScroll]);

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(plain);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="relative h-64 md:h-72 w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <ScrollText className="h-4 w-4 text-cyan-300" />
          <h3 className="text-sm font-medium text-zinc-100">Output</h3>
          {roomId ? (
            <span className="ml-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-zinc-300">
              {roomId}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            className={`text-xs rounded-md px-2 py-1 border transition ${
              autoScroll
                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-200"
                : "border-white/10 bg-white/5 text-zinc-300 hover:text-zinc-100"
            }`}
            onClick={() => setAutoScroll((v) => !v)}
            title={autoScroll ? "Pause autoscroll" : "Resume autoscroll"}
            aria-pressed={autoScroll}
          >
            {autoScroll ? (
              <span className="inline-flex items-center gap-1">
                <Pause className="h-3.5 w-3.5" /> Auto
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Play className="h-3.5 w-3.5" /> Auto
              </span>
            )}
          </button>

          <button
            className={`text-xs rounded-md px-2 py-1 border transition ${
              wrap
                ? "border-indigo-400/30 bg-indigo-400/10 text-indigo-200"
                : "border-white/10 bg-white/5 text-zinc-300 hover:text-zinc-100"
            }`}
            onClick={() => setWrap((v) => !v)}
            title={wrap ? "Disable wrap" : "Enable wrap"}
            aria-pressed={wrap}
          >
            Wrap
          </button>

          <button
            onClick={copyAll}
            className="text-xs rounded-md px-2 py-1 border border-white/10 bg-white/5 text-zinc-300 hover:text-zinc-100 transition inline-flex items-center gap-1"
            title="Copy all output"
          >
            <Copy className="h-3.5 w-3.5" /> Copy
          </button>

          <button
            onClick={() => setLines([])}
            className="text-xs rounded-md px-2 py-1 border border-white/10 bg-white/5 text-zinc-300 hover:text-rose-200 hover:bg-rose-500/10 transition inline-flex items-center gap-1"
            title="Clear output"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        className={`h-[calc(100%-40px)] w-full overflow-auto p-3 font-mono text-xs text-zinc-100 bg-black/60 ${
          wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"
        }`}
      >
        {lines.length === 0 ? (
          <div className="opacity-60">Program output will appear here</div>
        ) : (
          lines.map((l, i) => (
            <div key={i} className="mb-1">
              <LineItem line={l} />
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}

function LineItem({ line }) {
  const color =
    line.type === "error"
      ? "text-rose-300"
      : line.type === "run"
      ? "text-cyan-300"
      : "text-zinc-100";

  const badgeClass =
    line.type === "error"
      ? "bg-rose-500/15 text-rose-200 border-rose-400/30"
      : line.type === "run"
      ? "bg-cyan-500/15 text-cyan-200 border-cyan-400/30"
      : "bg-white/10 text-zinc-300 border-white/15";

  return (
    <div className={`flex items-start gap-2 ${color}`}>
      <span
        className={`mt-0.5 inline-flex select-none items-center rounded border px-1.5 py-0.5 text-[10px] ${badgeClass}`}
      >
        {line.type.toUpperCase()}
      </span>
      <span className="shrink-0 opacity-70 text-[10px] tabular-nums">
        [{fmtTime(line.ts)}]
      </span>
      <pre className="m-0 p-0 overflow-visible bg-transparent">{formatLine(line.data)}</pre>
    </div>
  );
}

function formatLine(data) {
  if (typeof data === "string") return data;
  try {
    return JSON.stringify(data, null, 2);
  } catch {
    return String(data);
  }
}

function fmtTime(ts) {
  try {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  } catch {
    return "--:--:--";
  }
}
