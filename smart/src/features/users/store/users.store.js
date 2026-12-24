
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const sameUser = (a, b) =>
  a.employeeId === b.employeeId &&
  (a.tenantId == null || b.tenantId == null || Number(a.tenantId) === Number(b.tenantId));

// UI state + a small list of users created from this browser.
// Server data lives in TanStack Query. sessionUsers is only a stopgap until
// a "list users" endpoint is available.
export const useUsersStore = create(
  persist(
    (set) => ({
      search: "",
      filter: "all", // all | verified | unverified
      sort: "oldest", // oldest | newest
      createOpen: false,
      verifyTarget: null,
      rolesOpen: false,
      sessionUsers: [],
      verifiedEmployeeIds: [],

      setSearch: (search) => set({ search }),
      setFilter: (filter) => set({ filter }),
      toggleSort: () => set((s) => ({ sort: s.sort === "oldest" ? "newest" : "oldest" })),

      openCreate: () => set({ createOpen: true }),
      closeCreate: () => set({ createOpen: false }),
      openRoles: () => set({ rolesOpen: true }),
      closeRoles: () => set({ rolesOpen: false }),
      openVerify: (user) => set({ verifyTarget: user }),
      closeVerify: () => set({ verifyTarget: null }),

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