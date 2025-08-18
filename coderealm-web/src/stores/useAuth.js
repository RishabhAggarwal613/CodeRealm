import { create } from "zustand";

const initialState = {
  user: null,
  token: null,
  ready: true,
};

const useAuth = create((set, get) => ({
  ...initialState,

  setAuth: (user, token) => set({ user, token }),
  clear: () => set(initialState),

  isAuthed: () => !!get().token,

  // Optional helpers to sync with cookies/localStorage if you want later
  loadFromStorage: () => {
    try {
      const raw = localStorage.getItem("coderealm:auth");
      if (!raw) return;
      const { user, token } = JSON.parse(raw);
      set({ user, token });
    } catch {}
  },
  saveToStorage: () => {
    try {
      const { user, token } = get();
      localStorage.setItem("coderealm:auth", JSON.stringify({ user, token }));
    } catch {}
  },
}));

export default useAuth;
