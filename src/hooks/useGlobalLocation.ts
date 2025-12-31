import { create } from "zustand";

type Location = {
  lat: number;
  lng: number;
};

type GlobalLocationState = {
  isOpen: boolean;
  setIsOpen: (v: boolean | ((p: boolean) => boolean)) => void;

  customLocation: Location | null;
  setCustomLocation: (loc: Location | null) => void;

  locationQuery: string;
  setLocationQuery: (q: string) => void;

  hasAutoLocated: boolean;
  setHasAutoLocated: (v: boolean) => void;

  isLocating: boolean;
  setIsLocating: (v: boolean) => void;
};

export const useGlobalLocation = create<GlobalLocationState>((set) => ({
  isOpen: false,
  setIsOpen: (value) =>
    set((state) => ({
      isOpen: typeof value === "function" ? value(state.isOpen) : value,
    })),

  customLocation: null,
  setCustomLocation: (loc) => set({ customLocation: loc }),

  locationQuery: "",
  setLocationQuery: (q) => set({ locationQuery: q }),

  hasAutoLocated: false,
  setHasAutoLocated: (v) => set({ hasAutoLocated: v }),

  isLocating: false,
  setIsLocating: (v) => set({ isLocating: v }),
}));
