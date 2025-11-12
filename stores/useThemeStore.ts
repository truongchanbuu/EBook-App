import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeState = {
  scheme: "light" | "dark";
  isThemeLoaded: boolean;
  override: boolean;
  setScheme: (scheme: "light" | "dark") => void;
  toggleTheme: () => void;
  loadTheme: () => Promise<void>;
};

export const useThemeStore = create<ThemeState>((set) => ({
  scheme: "light",
  override: false,
  isThemeLoaded: false,

  setScheme: (scheme) => set({ scheme, override: true }),

  toggleTheme: () =>
    set((state) => {
      const newScheme = state.scheme === "light" ? "dark" : "light";
      AsyncStorage.setItem("theme", newScheme);
      return { scheme: newScheme, override: true };
    }),

  loadTheme: async () => {
    const saved = await AsyncStorage.getItem("theme");
    if (saved) set({ scheme: saved as "light" | "dark", override: true });
    set({ isThemeLoaded: true });
  },
}));
