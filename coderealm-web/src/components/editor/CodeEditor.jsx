"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import MonacoLoader from "./MonacoLoader.jsx";
import Toolbar from "./Toolbar.jsx";
import Button from "@/components/ui/Button.jsx";

function emit(type, data, roomId) {
  const ev = new CustomEvent("coderealm:output", { detail: { type, data, roomId } });
  window.dispatchEvent(ev);
}

const STARTER = {
  javascript: `function greet(name){ return "Hello, " + name + "!"; }\nconsole.log(greet("CodeRealm"));`,
  typescript: `function greet(name: string){ return "Hello, " + name + "!"; }\nconsole.log(greet("CodeRealm"));`,
  python: `def greet(name):\n    return "Hello, " + name + "!"\nprint(greet("CodeRealm"))`,
  java: `class Main{ public static void main(String[] args){ System.out.println("Hello, CodeRealm!"); } }`,
  cpp: `#include <bits/stdc++.h>\nusing namespace std; int main(){ cout<<"Hello, CodeRealm!\\n"; }`,
  c: `#include <stdio.h>\nint main(){ printf("Hello, CodeRealm!\\n"); }`,
  go: `package main\nimport "fmt"\nfunc main(){ fmt.Println("Hello, CodeRealm!") }`,
  rust: `fn main(){ println!("Hello, CodeRealm!"); }`,
  json: `{\n  "hello": "CodeRealm"\n}`,
  markdown: `# Hello CodeRealm\n\nCollaborate. Code. Ship.`,
};

const PERSIST_PREFIX = "coderealm";

export default function CodeEditor({ roomId }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(`${PERSIST_PREFIX}:lastLanguage`) || "javascript";
    }
    return "javascript";
  });
  const [code, setCode] = useState(STARTER.javascript);

  const editorRef = useRef(null);
  const monacoRef = useRef(null);
  const containerRef = useRef(null);

  const canFormat = useMemo(
    () => ["javascript", "typescript", "json", "markdown"].includes(language),
    [language]
  );

  // Helpers for storage keys
  const keyFor = useCallback(
    (lang) => `${PERSIST_PREFIX}:${roomId || "local"}:${lang}`,
    [roomId]
  );

  // Load initial code (priority: URL hash share > saved > starter)
  useEffect(() => {
    try {
      const hash = window.location.hash?.slice(1);
      if (hash) {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(hash))));
        if (decoded?.language) setLanguage(decoded.language);
        if (typeof decoded?.code === "string") {
          setCode(decoded.code);
          return; // if hash had code, prefer it
        }
      }
    } catch {
      /* ignore malformed hash */
    }
    // otherwise try saved
    try {
      const saved = localStorage.getItem(keyFor(language));
      setCode(saved ?? STARTER[language] ?? "");
    } catch {
      setCode(STARTER[language] ?? "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  // Persist language choice
  useEffect(() => {
    try {
      localStorage.setItem(`${PERSIST_PREFIX}:lastLanguage`, language);
    } catch {}
  }, [language]);

  // Debounced autosave on code changes
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(keyFor(language), code);
      } catch {}
    }, 500);
    return () => clearTimeout(t);
  }, [code, language, keyFor]);

  const handleReady = useCallback((editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    // Define and use a sleek dark theme to match CR
    try {
      monaco.editor?.defineTheme?.("coderealm-dark", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "", foreground: "EDEFF4" },
          { token: "comment", foreground: "8B93A7" },
          { token: "string", foreground: "9BE8FF" },
          { token: "keyword", foreground: "C8A6FF" },
          { token: "number", foreground: "FFD58A" },
        ],
        colors: {
          "editor.background": "#0B0C10",
          "editorLineNumber.foreground": "#566075",
          "editorLineNumber.activeForeground": "#CFE3FF",
          "editorGutter.background": "#0B0C10",
          "editorCursor.foreground": "#00E5FF",
          "editor.selectionBackground": "#263E52",
          "editor.inactiveSelectionBackground": "#1B2A39",
          "editor.lineHighlightBackground": "#0F1218",
          "editorWidget.background": "#0F1218",
          "minimap.background": "#0B0C10",
        },
      });
      monaco.editor?.setTheme?.("coderealm-dark");
    } catch {}

    // Editor actions / keybindings
    try {
      editor.addAction({
        id: "coderealm-run",
        label: "Run Code",
        keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
        run: () => handleRun(),
      });
      editor.addAction({
        id: "coderealm-save",
        label: "Save",
        keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS],
        run: () => handleSave(),
      });
      if (canFormat) {
        editor.addAction({
          id: "coderealm-format",
          label: "Format Document",
          keybindings: [monaco.KeyMod.Shift | monaco.KeyMod.Alt | monaco.KeyCode.KeyF],
          run: () => handleFormat(),
        });
      }
    } catch {}

    // Focus editor after mount for quick typing
    try {
      editor.focus();
    } catch {}
  }, [canFormat]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFormat = useCallback(async () => {
    if (!editorRef.current) return;
    const action = editorRef.current.getAction?.("editor.action.formatDocument");
    if (action) await action.run();
  }, []);

  const handleRun = useCallback(() => {
    const started = performance.now();
    emit("run", "Running program…", roomId);
    const out = simulateRun(language, code);
    const ms = Math.max(1, Math.round(performance.now() - started));
    if (out.type === "error") emit("error", `${out.message}\n(${ms} ms)`, roomId);
    else emit("log", `${out.message}\n(${ms} ms)`, roomId);
  }, [language, code, roomId]);

  const handleSave = useCallback(() => {
    try {
      localStorage.setItem(keyFor(language), code);
      emit("log", "Saved locally", roomId);
    } catch {
      emit("error", "Save failed", roomId);
    }
  }, [code, language, keyFor, roomId]);

  const handleShare = useCallback(async () => {
    const url = new URL(window.location.href);
    url.hash = btoa(unescape(encodeURIComponent(JSON.stringify({ language, code }))));
    try {
      await navigator.clipboard.writeText(url.toString());
      emit("log", "Share link copied", roomId);
    } catch {
      emit("error", "Copy failed", roomId);
    }
  }, [language, code, roomId]);

  // Language change: prefer saved code for that lang, fallback to starter
  const onLanguageChange = useCallback(
    async (lang) => {
      setLanguage(lang);
      try {
        const saved = localStorage.getItem(keyFor(lang));
        setCode(saved ?? STARTER[lang] ?? "");
      } catch {
        setCode(STARTER[lang] ?? "");
      }
      // Slight delay to let Monaco switch models before formatting
      if (canFormat) setTimeout(() => handleFormat(), 0);
    },
    [keyFor, canFormat, handleFormat]
  );

  return (
    <div ref={containerRef} className="h-full w-full grid grid-rows-[auto_1fr]">
      <Toolbar
        language={language}
        onLanguageChange={onLanguageChange}
        onRun={handleRun}
        onFormat={canFormat ? handleFormat : undefined}
        onSave={handleSave}
        onShare={handleShare}
        right={
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCode(STARTER[language] || "")}
              className="hover:shadow-[0_0_18px_rgba(0,229,255,0.18)]"
              aria-label="Reset to starter template"
              title="Reset to starter template"
            >
              Reset
            </Button>
          </div>
        }
      />
      <div className="min-h-0">
        <MonacoLoader
          value={code}
          language={language}
          onChange={setCode}
          onReady={handleReady}
          className="h-full"
        />
      </div>
    </div>
  );
}

function simulateRun(lang, code) {
  if (lang === "javascript" || lang === "typescript") {
    try {
      const fn = new Function(code);
      const consoleLogs = [];
      const orig = console.log;
      console.log = (...args) => consoleLogs.push(args.map((v) => formatValue(v)).join(" "));
      fn();
      console.log = orig;
      return { type: "ok", message: consoleLogs.join("\n") || "Program finished." };
    } catch (e) {
      return { type: "error", message: e?.message || "Runtime error" };
    }
  }
  return { type: "ok", message: "Run is simulated for this language." };
}

function formatValue(v) {
  try {
    if (typeof v === "object") return JSON.stringify(v, null, 2);
    return String(v);
  } catch {
    return String(v);
  }
}
