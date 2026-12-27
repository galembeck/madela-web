import { create } from "zustand";

interface ConnectionStore {
  isOffline: boolean;
  setIsOffline: (isOffline: boolean) => void;
}

export const useConnectionStore = create<ConnectionStore>()((set) => ({
  isOffline: false,
  setIsOffline: (isOffline) => set({ isOffline }),
}));
