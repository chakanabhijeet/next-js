// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export const useAuthStore = create(
//   persist(
//     (set) => ({
//       user: null,
//       token: null,
//       isAuthenticated: false,

//       // true once the saved login has been read back from localStorage.
//       // Pages wait for this before deciding "logged in" or "logged out".
//       hasHydrated: false,

//       setHasHydrated: (value) => {
//         set({ hasHydrated: value });
//       },

//       setAuth: ({ user, token }) => {
//         set({
//           user,
//           token,
//           isAuthenticated: true,
//         });
//       },

//       setUser: (user) => {
//         set({
//           user,
//         });
//       },

//       // The ONLY place a saved login is removed.
//       logout: () => {
//         if (typeof window !== "undefined") {
//           localStorage.removeItem("token");
//           localStorage.removeItem("user");
//         }

//         set({
//           user: null,
//           token: null,
//           isAuthenticated: false,
//         });
//       },
//     }),
//     {
//       name: "xoomgrid-auth",

//       // Save only the login data (not the hasHydrated flag)
//       partialize: (state) => ({
//         user: state.user,
//         token: state.token,
//         isAuthenticated: state.isAuthenticated,
//       }),

//       onRehydrateStorage: () => (state) => {
//         state?.setHasHydrated(true);
//       },
//     }
//   )
// );


























import { create } from "zustand";
import { persist } from "zustand/middleware";

const SESSION_COOKIE = "xoomgrid-session";

/*
| Session cookie (no expiry): the browser deletes it when it fully closes.
| Used to tell "same browser session" from "browser was closed and reopened".
*/
const setSessionCookie = () => {
  if (typeof document === "undefined") return;

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SESSION_COOKIE}=1; path=/; SameSite=Lax${secure}`;
};

const hasSessionCookie = () => {
  if (typeof document === "undefined") return false;

  return document.cookie
    .split("; ")
    .some((item) => item.startsWith(`${SESSION_COOKIE}=`));
};

const clearSessionCookie = () => {
  if (typeof document === "undefined") return;

  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // true when the user ticked "Remember me" at login
      rememberMe: false,

      // true once the saved login has been read back from localStorage.
      // Pages wait for this before deciding "logged in" or "logged out".
      hasHydrated: false,

      setHasHydrated: (value) => {
        set({ hasHydrated: value });
      },

      setAuth: ({ user, token, rememberMe = false }) => {
        // Mark this browser session as active
        setSessionCookie();

        set({
          user,
          token,
          isAuthenticated: true,
          rememberMe: !!rememberMe,
        });
      },

      setUser: (user) => {
        set({
          user,
        });
      },

      // The ONLY place a saved login is removed.
      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }

        clearSessionCookie();

        set({
          user: null,
          token: null,
          isAuthenticated: false,
          rememberMe: false,
        });
      },
    }),
    {
      name: "xoomgrid-auth",

      // Save only the login data (not the hasHydrated flag)
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        rememberMe: state.rememberMe,
      }),

      onRehydrateStorage: () => (state) => {
        // Not remembered + browser was closed since login -> log out
        if (
          state?.isAuthenticated &&
          !state.rememberMe &&
          !hasSessionCookie()
        ) {
          state.logout();
        }

        state?.setHasHydrated(true);
      },
    }
  )
);