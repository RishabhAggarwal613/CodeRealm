import { create } from "zustand";

const STARTER = {
  javascript: `console.log("Hello, CodeRealm!")`,
  typescript: `console.log("Hello, CodeRealm!")`,
  python: `print("Hello, CodeRealm!")`,
};

const useEditor = create((set, get) => ({
  language: "javascript",
  code: STARTER.javascript,
  dirty: false,

  setLanguage: (language) => {
    const s = STARTER[language] ?? "";
    set({ language, code: s, dirty: false });
  },
  setCode: (code) => set({ code, dirty: true }),
  reset: () => {
    const lang = get().language;
    set({ code: STARTER[lang] ?? "", dirty: false });
  },
}));

export default useEditor;
