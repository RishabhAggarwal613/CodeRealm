"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Trash2, Copy, ChevronUp, ChevronDown } from "lucide-react";

export default function Terminal({ roomId }) {
  const [history, setHistory] = useState([]); // [{type:'in'|'out'|'sys', text, ts}]
  const [cmd, setCmd] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);
  const inputRef = useRef(null);
  const scrollerRef = useRef(null);
  const cursorRef = useRef(-1); // for navigating input history

  const STORAGE_KEY = useMemo(
    () => `coderealm:terminal:${roomId || "local"}`,
    [roomId]
  );

  function emit(type, data) {
    const ev = new CustomEvent("coderealm:output", { detail: { type, data, roomId } });
    window.dispatchEvent(ev);
  }

  // Built-in commands
  const commands = useMemo(
    () => ({
      help: () =>
        [
          "Available commands:",
          "  help        Show this help",
          "  clear       Clear terminal",
          "  echo <msg>  Print a message",
          "  date        Show current time",
          "  room        Show current room id",
          "  wrap on|off Toggle line wrap",
        ].join("\n"),
      clear: () => {
        setHistory([]);
        return null;
      },
      echo: (...args) => args.join(" "),
      date: () => new Date().toLocaleString(),
      room: () => (roomId ? String(roomId) : "(no room)"),
      wrap: (arg) => {
        if (arg === "on") {
          setWrap(true);
          return "wrap: on";
        }
        if (arg === "off") {
          setWrap(false);
          return "wrap: off";
        }
        return "usage: wrap on|off";
      },
    }),
    [roomId]
  );

  const [wrap, setWrap] = useState(true);

  // Load persisted history
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {}
  }, [STORAGE_KEY]);

  // Persist history (keep last 300 lines)
  useEffect(() => {
    try {
      const keep = history.slice(-300);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(keep));
    } catch {}
  }, [history, STORAGE_KEY]);

  // Focus input on mount and when clicking anywhere in the panel
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  function focusInput() {
    inputRef.current?.focus();
  }

  // Auto scroll
  useEffect(() => {
    if (!autoScroll) return;
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [history, autoScroll]);

  // Build plain text (for copy)
  const plain = useMemo(
    () =>
      history
        .map((l) => {
          const t = l.ts ? `[${fmtTime(l.ts)}] ` : "";
          return `${t}${l.text}`;
        })
        .join("\n"),
    [history]
  );

  function pushLine(entry) {
    setHistory((h) => [...h, { ts: Date.now(), ...entry }]);
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    // Show user's command
    pushLine({ type: "in", text: `$ ${trimmed}` });

    // Save to navigation history pointer reset
    cursorRef.current = -1;

    if (trimmed === "clear") {
      commands.clear();
      return;
    }

    // Parse
    const [cmdName, ...args] = trimmed.split(/\s+/);
    const cmdFn = commands[cmdName];

    if (cmdFn) {
      const result = cmdFn(...args);
      if (typeof result === "string" && result.length) {
        for (const line of result.split("\n")) {
          pushLine({ type: "out", text: line });
        }
        emit("log", result);
      }
    } else {
      const msg = `command not found: ${cmdName}`;
      pushLine({ type: "sys", text: msg });
      emit("error", msg);
    }
  }

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(plain);
    } catch {}
  }

  function navHistory(dir) {
    // dir = -1 (up) or 1 (down)
    const ins = history.filter((h) => h.type === "in").map((h) => h.text.replace(/^\$\s/, ""));
    if (ins.length === 0) return;

    if (cursorRef.current === -1) {
      // start from end
      cursorRef.current = ins.length - 1;
    } else {
      cursorRef.current = Math.min(Math.max(cursorRef.current + dir, 0), ins.length - 1);
    }
    setCmd(ins[cursorRef.current] || "");
  }

  return (
    <div
      className="h-64 md:h-72 w-full rounded-2xl border border-white/10 bg-black/60 text-white flex flex-col overflow-hidden"
      onMouseDown={focusInput}
      role="region"
      aria-label="Terminal"
    >
      {/* Output area */}
      <div
        ref={scrollerRef}
        className={`flex-1 overflow-auto p-3 font-mono text-xs ${wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`}
      >
        {history.length === 0 ? (
          <div className="opacity-60">
            Type commands here (try <code>help</code> or <code>clear</code>)
          </div>
        ) : (
          history.map((line, i) => (
            <div
              key={i}
              className={
                line.type === "in"
                  ? "text-cyan-200"
                  : line.type === "sys"
                  ? "text-rose-300"
                  : "text-zinc-100"
              }
            >
              {line.text}
            </div>
          ))
        )}
      </div>

      {/* Input row */}
      <form
        className="border-t border-white/10 flex items-center gap-2 px-2 py-1.5 bg-black/50"
        onSubmit={(e) => {
          e.preventDefault();
          const toRun = cmd;
          setCmd("");
          runCommand(toRun);
        }}
      >
        <span className="text-xs text-cyan-300 font-mono select-none">$</span>
        <input
          ref={inputRef}
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-white/40"
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault();
              navHistory(-1);
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              navHistory(1);
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
              e.preventDefault();
              setHistory([]);
            }
            if (e.key === "Tab") {
              // simple completion for built-ins
              e.preventDefault();
              const names = Object.keys(commands);
              const match = names.find((n) => n.startsWith(cmd.trim()));
              if (match) setCmd(match + " ");
            }
          }}
          placeholder="Enter command…"
          aria-label="Terminal command input"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => navHistory(-1)}
            title="Prev command"
            className="p-1 rounded hover:bg-white/10 text-zinc-300"
            aria-label="Previous command"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navHistory(1)}
            title="Next command"
            className="p-1 rounded hover:bg-white/10 text-zinc-300"
            aria-label="Next command"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={copyAll}
            title="Copy all"
            className="p-1 rounded hover:bg-white/10 text-zinc-300"
            aria-label="Copy all output"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setHistory([])}
            title="Clear"
            className="p-1 rounded hover:bg-rose-500/10 text-rose-200"
            aria-label="Clear terminal"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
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
