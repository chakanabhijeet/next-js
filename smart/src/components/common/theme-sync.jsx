"use client";

import { useEffect } from "react";
import {
  THEME_BOUNDARY_EVENT,
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  applyDocumentTheme,
  getStoredTheme,
  msUntilNextThemeBoundary,
} from "@/lib/theme";

/*
 * Keeps the active theme synced across the entire app:
 * - Applies "system" day/night theme (Light 7 AM - 7 PM, Dark 7 PM - 7 AM)
 * - Schedules an automatic switch right at 7:00 AM and 7:00 PM
 * - Re-checks when the tab regains focus/visibility (after device sleep)
 * - Syncs across browser tabs via storage events
 */
export default function ThemeSync() {
  useEffect(() => {
    let timerId = null;

    const clearTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const sync = (notifyBoundary = false) => {
      clearTimer();

      const theme = getStoredTheme();
      const wasDark = document.documentElement.classList.contains("dark");
      const isDark = applyDocumentTheme(theme);

      if (notifyBoundary && wasDark !== isDark) {
        window.dispatchEvent(new CustomEvent(THEME_BOUNDARY_EVENT));
      }

      if (theme === "system") {
        timerId = window.setTimeout(
          () => sync(true),
          msUntilNextThemeBoundary()
        );
      }
    };

    sync(false);

    const onThemeChange = () => sync(false);
    const onFocus = () => sync(true);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        sync(true);
      }
    };

    const onStorage = (event) => {
      if (event.key === null || event.key === THEME_STORAGE_KEY) {
        sync(false);
      }
    };

    window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);
    window.addEventListener("focus", onFocus);
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      clearTimer();
      window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return null;
}
