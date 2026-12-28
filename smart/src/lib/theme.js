export const THEME_STORAGE_KEY = "theme";
export const THEME_CHANGE_EVENT = "xoomgrid-theme-change";
export const THEME_BOUNDARY_EVENT = "xoomgrid-theme-boundary";

// Daytime (Light): 07:00 <= hour < 19:00 (7:00 AM to 7:00 PM)
// Nighttime (Dark): hour < 7 or hour >= 19 (7:00 PM to 7:00 AM)
export const DAY_START_HOUR = 7;
export const NIGHT_START_HOUR = 19;

const VALID_THEMES = new Set(["light", "dark", "system"]);

export function isNightTime(date = new Date()) {
  const hour = date.getHours();
  return hour < DAY_START_HOUR || hour >= NIGHT_START_HOUR;
}

export function getStoredTheme() {
  if (typeof window === "undefined") return "system";

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return VALID_THEMES.has(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

export function resolveIsDark(theme, date = new Date()) {
  if (theme === "dark") return true;
  if (theme === "light") return false;
  return isNightTime(date);
}

export function applyDocumentTheme(theme = getStoredTheme(), date = new Date()) {
  const isDark = resolveIsDark(theme, date);

  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", isDark);
  }

  return isDark;
}

export function saveAndApplyTheme(theme) {
  const normalized = VALID_THEMES.has(theme) ? theme : "system";

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  const isDark = applyDocumentTheme(normalized);

  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(THEME_CHANGE_EVENT, {
        detail: { theme: normalized, isDark },
      })
    );
  }

  return isDark;
}

export function subscribeToTheme(callback) {
  if (typeof window === "undefined") return () => {};

  const onStorage = (event) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener(THEME_BOUNDARY_EVENT, callback);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener(THEME_BOUNDARY_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

// Milliseconds until the next 7:00 AM or 7:00 PM local time boundary (+50ms buffer)
export function msUntilNextThemeBoundary(now = new Date()) {
  const next = new Date(now);
  const hour = now.getHours();

  if (hour < DAY_START_HOUR) {
    next.setHours(DAY_START_HOUR, 0, 0, 50);
  } else if (hour < NIGHT_START_HOUR) {
    next.setHours(NIGHT_START_HOUR, 0, 0, 50);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(DAY_START_HOUR, 0, 0, 50);
  }

  return Math.max(1000, next.getTime() - now.getTime());
}
