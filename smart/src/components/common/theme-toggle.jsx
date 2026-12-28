"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import {
  getStoredTheme,
  resolveIsDark,
  saveAndApplyTheme,
  subscribeToTheme,
} from "@/lib/theme";

const getClientIsDark = () => resolveIsDark(getStoredTheme());

export default function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeToTheme,
    getClientIsDark,
    () => false
  );

  const toggle = () => {
    saveAndApplyTheme(dark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 shadow-sm transition hover:bg-slate-50 dark:hover:bg-slate-950 hover:text-slate-900 dark:hover:text-slate-100"
    >
      <Sun className="h-5 w-5 dark:hidden" />
      <Moon className="h-5 w-5 hidden dark:block" />
      <span className="sr-only">{dark ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}
