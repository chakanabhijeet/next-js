/*
 * ====================================================================
 *  DEPARTMENTS STORE (Zustand)
 * ====================================================================
 *
 *  Path: src/features/departments/store/departments.store.js
 *
 *  Holds the screen state of the Departments page:
 *    - toolbar: search text and sort order
 *    - "Add department" popup:
 *    - open / closed
 *    - the department that was just created (success screen)
 *    - the server error
 *
 *  The department LIST itself is not here. It lives in TanStack Query
 *  (see ../queries/department.queries.js).
 *
 *    const isOpen = useDepartmentsStore((state) => state.isCreateOpen);
 */

import { create } from "zustand";

const POPUP_CLOSED = {
  isCreateOpen: false,
  createdDepartment: null,
  createError: "",
  createErrorObj: null,
};

export const useDepartmentsStore = create((set) => ({
  /* ---------------- toolbar ---------------- */

  search: "",
  sortOrder: "asc", // "asc" = oldest first, "desc" = newest first

  setSearch: (search) => set({ search }),
  toggleSortOrder: () =>
    set((state) => ({ sortOrder: state.sortOrder === "asc" ? "desc" : "asc" })),

  /* ---------------- popup ---------------- */

  ...POPUP_CLOSED,

  openCreate: () =>
    set({
      isCreateOpen: true,
      createdDepartment: null,
      createError: "",
      createErrorObj: null,
    }),

  closeCreate: () => set(POPUP_CLOSED),

  setCreatedDepartment: (createdDepartment) => set({ createdDepartment }),

  setCreateError: (createError, createErrorObj = null) =>
    set({ createError, createErrorObj }),

  // "Add another" button on the success screen
  addAnother: () =>
    set({ createdDepartment: null, createError: "", createErrorObj: null }),

  // Closes the popup (called when the Departments page is left)
  resetPopups: () => set(POPUP_CLOSED),
}));