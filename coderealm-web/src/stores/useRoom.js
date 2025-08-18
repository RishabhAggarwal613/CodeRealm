import { create } from "zustand";

const useRoom = create((set) => ({
  roomId: null,
  name: null,
  visibility: "public",
  members: [],
  presence: {},

  setRoom: (room) =>
    set({
      roomId: room?.id ?? room?.roomId ?? null,
      name: room?.name ?? null,
      visibility: room?.visibility ?? "public",
    }),

  setMembers: (members) => set({ members: Array.isArray(members) ? members : [] }),
  setPresence: (presence) => set({ presence: presence || {} }),
  reset: () => set({ roomId: null, name: null, visibility: "public", members: [], presence: {} }),
}));

export default useRoom;
