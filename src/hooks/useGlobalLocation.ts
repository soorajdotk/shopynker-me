import { create } from "zustand";

type GlobalLocationState = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;

  customLocation: { lat: number; lng: number } | null;
  setCustomLocation: React.Dispatch<
    React.SetStateAction<{ lat: number; lng: number } | null>
  >;

  locationQuery: string;
  setLocationQuery: React.Dispatch<React.SetStateAction<string>>;
};

export const useGlobalLocation = create<GlobalLocationState>((set) => ({
  isOpen: false,
  setIsOpen: (value) =>
    set((state) => ({
      isOpen: typeof value === "function" ? value(state.isOpen) : value,
    })),

  customLocation: null,
  setCustomLocation: (value) =>
    set((state) => ({
      customLocation:
        typeof value === "function" ? value(state.customLocation) : value,
    })),

  locationQuery: "",
  setLocationQuery: (value) =>
    set((state) => ({
      locationQuery:
        typeof value === "function" ? value(state.locationQuery) : value,
    })),
}));
