import { create } from "zustand";

let id = 0;

const useUI = create((set) => ({
  theme: "dark",
  toasts: [],

  setTheme: (theme) => set({ theme }),
  toast: (message, type = "info") =>
    set((s) => ({
      toasts: [...s.toasts, { id: ++id, message, type }],
    })),
  dismiss: (tid) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== tid) })),
  clearToasts: () => set({ toasts: [] }),
}));

export default useUI;
