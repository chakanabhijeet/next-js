import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const sameUser = (a, b) =>
  a.employeeId === b.employeeId &&
  (a.tenantId == null || b.tenantId == null || Number(a.tenantId) === Number(b.tenantId));

const POPUPS_CLOSED = {
  createOpen: false,
  createError: "",
  createErrorObj: null,

  verifyTarget: null,
  verifyResult: null,
  verifyError: "",
  verifyErrorObj: null,

  rolesOpen: false,
  rolesError: "",
  rolesErrorObj: null,
};

// UI state + a small list of users created from this browser.
// Server data lives in TanStack Query. sessionUsers is only a stopgap until
// a "list users" endpoint is available.
export const useUsersStore = create(
  persist(
    (set) => ({
      search: "",
      filter: "all", // all | verified | unverified
      sort: "oldest", // oldest | newest
      ...POPUPS_CLOSED,
      sessionUsers: [],
      verifiedEmployeeIds: [],

      setSearch: (search) => set({ search }),
      setFilter: (filter) => set({ filter }),
      toggleSort: () => set((s) => ({ sort: s.sort === "oldest" ? "newest" : "oldest" })),

      openCreate: () =>
        set({ createOpen: true, createError: "", createErrorObj: null }),
      closeCreate: () =>
        set({ createOpen: false, createError: "", createErrorObj: null }),
      setCreateError: (createError, createErrorObj = null) =>
        set({ createError, createErrorObj }),

      openRoles: () =>
        set({ rolesOpen: true, rolesError: "", rolesErrorObj: null }),
      closeRoles: () =>
        set({ rolesOpen: false, rolesError: "", rolesErrorObj: null }),
      setRolesError: (rolesError, rolesErrorObj = null) =>
        set({ rolesError, rolesErrorObj }),

      openVerify: (user) =>
        set({
          verifyTarget: user,
          verifyResult: null,
          verifyError: "",
          verifyErrorObj: null,
        }),
      closeVerify: () =>
        set({
          verifyTarget: null,
          verifyResult: null,
          verifyError: "",
          verifyErrorObj: null,
        }),
      setVerifyResult: (verifyResult) => set({ verifyResult }),
      setVerifyError: (verifyError, verifyErrorObj = null) =>
        set({ verifyError, verifyErrorObj }),

      resetPopups: () => set(POPUPS_CLOSED),

      addSessionUser: (user) =>
        set((s) => ({
          sessionUsers: [...s.sessionUsers.filter((u) => !sameUser(u, user)), user],
        })),
      markSessionUserVerified: ({ employeeId, tenantId }) =>
        set((s) => ({
          sessionUsers: s.sessionUsers.map((u) =>
            sameUser(u, { employeeId, tenantId }) ? { ...u, isVerified: true } : u
          ),
          verifiedEmployeeIds: employeeId && !s.verifiedEmployeeIds.includes(employeeId)
            ? [...s.verifiedEmployeeIds, employeeId]
            : s.verifiedEmployeeIds,
        })),
    }),
    {
      name: "users-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        sessionUsers: s.sessionUsers,
        verifiedEmployeeIds: s.verifiedEmployeeIds,
      }),
    }
  )
);
