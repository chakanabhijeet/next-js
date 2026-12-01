import { create } from "zustand";
import { persist } from "zustand/middleware";

export const FONT_OPTIONS = [
  { id: "inter", label: "Default", family: "var(--font-inter)" },
  {
    id: "system",
    label: "System",
    family: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  { id: "poppins", label: "Poppins", family: "var(--font-poppins)" },
  { id: "dm-sans", label: "DM Sans", family: "var(--font-dm-sans)" },
  { id: "jakarta", label: "Plus Jakarta Sans", family: "var(--font-jakarta)" },
  { id: "nunito", label: "Nunito", family: "var(--font-nunito)" },
  { id: "atkinson", label: "Atkinson Hyperlegible", family: "var(--font-atkinson)" },
  { id: "jetbrains", label: "JetBrains Mono", family: "var(--font-jetbrains)" },
];

const applyFont = (font) => {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-font", font);
  }
};

export const useAppearanceStore = create(
  persist(
    (set) => ({
      font: "inter",

      setFont: (font) => {
        applyFont(font);
        set({ font });
      },

      resetFont: () => {
        applyFont("inter");
        set({ font: "inter" });
      },
    }),
    {
      name: "xoomgrid-appearance",
      partialize: (state) => ({ font: state.font }),
    }
  )
);