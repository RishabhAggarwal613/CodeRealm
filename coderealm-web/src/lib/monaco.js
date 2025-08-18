/**
 * Lazy loader for monaco-editor with worker wiring. Named 'monoco.js'
 * to match your requested path; feel free to re-export from monaco.js.
 */
let loading;

export function loadMonaco() {
  if (!loading) {
    loading = (async () => {
      const monaco = await import("monaco-editor");

      self.MonacoEnvironment ||= {
        getWorker(_, label) {
          const mk = (p) => new Worker(new URL(p, import.meta.url), { type: "module" });
          if (label === "json") return mk("monaco-editor/esm/vs/language/json/json.worker?worker");
          if (["css", "scss", "less"].includes(label)) return mk("monaco-editor/esm/vs/language/css/css.worker?worker");
          if (["html", "handlebars", "razor"].includes(label)) return mk("monaco-editor/esm/vs/language/html/html.worker?worker");
          if (["typescript", "javascript"].includes(label)) return mk("monaco-editor/esm/vs/language/typescript/ts.worker?worker");
          return mk("monaco-editor/esm/vs/editor/editor.worker?worker");
        },
      };

      return monaco;
    })();
  }
  return loading;
}
