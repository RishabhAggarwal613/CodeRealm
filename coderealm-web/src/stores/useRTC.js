import { create } from "zustand";

const useRTC = create((set) => ({
  mic: true,
  cam: false,
  localStream: null,
  pcState: "new", // new | connecting | connected | closed

  setMic: (v) => set({ mic: typeof v === "boolean" ? v : (s) => !s.mic }),
  setCam: (v) => set({ cam: typeof v === "boolean" ? v : (s) => !s.cam }),
  setLocalStream: (stream) => set({ localStream: stream }),
  setPCState: (pcState) => set({ pcState }),
}));

export default useRTC;
