"use client";

import { useEffect, useRef } from "react";

export default function MonacoLoader({
  value = "",
  language = "javascript",
  theme = "coderealm-dark", // default to CR theme
  readOnly = false,
  options = {},
  onChange,
  onReady,
  className = "",
  style,
  modelPath, // optional: e.g. `inmemory://model/coderealm/${roomId}.${language}`
}) {
  const containerRef = useRef(null);
  const editorRef = useRef(null);
  const monacoRef = useRef(null);
  const last = useRef(value);

  useEffect(() => {
    let cancelled = false;
    let sub;
    let editor;
    let model;

    (async () => {
      const monaco = await import("monaco-editor");
      if (cancelled) return;

      // Workers
      self.MonacoEnvironment ||= {
        getWorker(_, label) {
          if (label === "json")
            return new Worker(new URL("monaco-editor/esm/vs/language/json/json.worker?worker", import.meta.url), { type: "module" });
          if (label === "css" || label === "scss" || label === "less")
            return new Worker(new URL("monaco-editor/esm/vs/language/css/css.worker?worker", import.meta.url), { type: "module" });
          if (label === "html" || label === "handlebars" || label === "razor")
            return new Worker(new URL("monaco-editor/esm/vs/language/html/html.worker?worker", import.meta.url), { type: "module" });
          if (label === "typescript" || label === "javascript")
            return new Worker(new URL("monaco-editor/esm/vs/language/typescript/ts.worker?worker", import.meta.url), { type: "module" });
          return new Worker(new URL("monaco-editor/esm/vs/editor/editor.worker?worker", import.meta.url), { type: "module" });
        },
      };

      monacoRef.current = monaco;

      // Define CR theme once
      try {
        if (!window.__CR_THEME_DEFINED__) {
          monaco.editor.defineTheme("coderealm-dark", {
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
          window.__CR_THEME_DEFINED__ = true;
        }
      } catch {}

      // Improve TS/JS model sync
      try {
        monaco.languages.typescript.typescriptDefaults.setEagerModelSync(true);
        monaco.languages.typescript.javascriptDefaults.setEagerModelSync(true);
      } catch {}

      // Reuse/get model via URI (prevents leaks, preserves history across remounts)
      const uri = monaco.Uri.parse(
        modelPath || `inmemory://model/coderealm/${crypto.randomUUID()}.${language}`
      );
      model = monaco.editor.getModel(uri) || monaco.editor.createModel(value, language, uri);

      editor = monaco.editor.create(containerRef.current, {
        model,
        theme,
        readOnly,
        automaticLayout: true,
        minimap: { enabled: false },
        scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
        fontLigatures: true,
        fontSize: 14,
        tabSize: 2,
        wordWrap: "on",
        renderWhitespace: "selection",
        smoothScrolling: true,
        ...options,
      });

      editorRef.current = editor;

      sub = editor.onDidChangeModelContent(() => {
        const v = editor.getValue();
        last.current = v;
        onChange?.(v);
      });

      onReady?.(editor, monaco);
    })();

    return () => {
      cancelled = true;
      try {
        sub?.dispose();
      } catch {}
      try {
        editorRef.current?.dispose();
      } catch {}
      editorRef.current = null;
    };
  }, []); // mount once

  // Language switch (keep model; just change language id)
  useEffect(() => {
    const monaco = monacoRef.current;
    const editor = editorRef.current;
    if (!editor || !monaco) return;
    const model = editor.getModel();
    if (model && model.getLanguageId() !== language) {
      monaco.editor.setModelLanguage(model, language);
    }
  }, [language]);

  // Theme switch
  useEffect(() => {
    const monaco = monacoRef.current;
    if (!monaco) return;
    try {
      monaco.editor.setTheme(theme);
    } catch {}
  }, [theme]);

  // External value updates (preserve cursor/undo)
  useEffect(() => {
    const monaco = monacoRef.current;
    const editor = editorRef.current;
    if (!editor || !monaco) return;
    if (value === last.current) return;

    const model = editor.getModel();
    if (!model) return;

    const current = model.getValue();
    if (current === value) {
      last.current = value;
      return;
    }

    const fullRange = new monaco.Range(
      1,
      1,
      model.getLineCount(),
      model.getLineMaxColumn(model.getLineCount())
    );

    const pos = editor.getPosition();
    editor.pushUndoStop();
    model.pushEditOperations([], [{ range: fullRange, text: value }], () => null);
    editor.pushUndoStop();
    if (pos) editor.setPosition(pos);
    last.current = value;
  }, [value]);

  // Options / readOnly updates
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.updateOptions({ readOnly, ...(options || {}) });
  }, [readOnly, options]);

  return (
    <div
      ref={containerRef}
      className={className || "h-full w-full"}
      style={style}
      role="application"
      aria-label="Code editor"
    />
  );
}
