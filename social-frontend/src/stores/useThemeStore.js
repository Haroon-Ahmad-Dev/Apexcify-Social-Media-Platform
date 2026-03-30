import { create } from "zustand";

const useThemeStore = create((set) => ({
  theme: localStorage.getItem("theme") || "dark", // default to dark
  setTheme: (t) => {
    localStorage.setItem("theme", t);
    set({ theme: t });
  },
  toggle: () =>
    set((state) => {
      const next = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      return { theme: next };
    })
}));

export default useThemeStore;
