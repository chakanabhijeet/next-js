"use client";

/*
 * Path: src/features/departments/views/departments-view.jsx
 *
 * Departments page (same look as the Tenants page):
 *   header + Add button, three number tiles, search + sort, and a table.
 * The tenant id is read from the login (JWT) token, and the list is loaded
 * with that same token as the Bearer token.
 */

import { useEffect } from "react";
import {
  ArrowUpDown,
  Building2,
  CalendarCheck,
  Clock3,
  Loader2,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";

import DashboardLayout from "@/components/layout/dashboard-layout";
import {
  AccessErrorAlert,
  AccessErrorState,
} from "@/components/common/access-error-state";

import { useDepartmentOptions } from "../view-models/use-department-options";
import { useDepartmentsStore } from "../store/departments.store";
import CreateDepartmentDialog from "../components/create-department-dialog";

/* ---------------- helpers ---------------- */

function toDate(value) {
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value) {
  const date = toDate(value);

  if (!date) return "—";

  return date.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function dayKey(value) {
  const date = toDate(value);

  return date
    ? date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })
    : "";
}

/* ---------------- small pieces ---------------- */

const TILE_TONES = {
  violet: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
  green: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
  amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
};

function StatTile({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${TILE_TONES[tone]}`}
      >
        <Icon className="h-6 w-6" />
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </p>

        <p className="mt-0.5 truncate text-2xl font-extrabold leading-tight tabular-nums text-slate-900 dark:text-white">
          {value}
        </p>
      </div>
    </div>
  );
}

function Notice({ tone, children }) {
  const look =
    tone === "red"
      ? "border-red-100 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
      : "border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400";

  return (
    <div
      className={`rounded-2xl border p-8 text-center text-sm font-medium shadow-sm ${look}`}
    >
      {children}
    </div>
  );
}

/* ---------------- page ---------------- */

export default function DepartmentsView() {
  // No argument: the tenant comes from the login token
  const {
    departments,
    isLoading,
    isFetching,
    isError,
    error,
    isAccessDenied,
    needsTenant,
    needsLogin,
    isEmpty,
    retry,
  } = useDepartmentOptions();

  // Screen state (Zustand)
  const search = useDepartmentsStore((state) => state.search);
  const setSearch = useDepartmentsStore((state) => state.setSearch);
  const sortOrder = useDepartmentsStore((state) => state.sortOrder);
  const toggleSortOrder = useDepartmentsStore((state) => state.toggleSortOrder);
  const openCreate = useDepartmentsStore((state) => state.openCreate);
  const resetPopups = useDepartmentsStore((state) => state.resetPopups);

  // Leaving the page closes the popup if it is still open
  useEffect(() => () => resetPopups(), [resetPopups]);

  /* ---------- numbers ---------- */

  const today = dayKey(new Date());

  const addedToday = departments.filter(
    (item) => dayKey(item.createdAt) === today
  ).length;

  const byDate = (a, b) =>
    (toDate(a.createdAt)?.getTime() ?? 0) -
      (toDate(b.createdAt)?.getTime() ?? 0) || a.id - b.id;

  const lastAdded = [...departments].sort(byDate).at(-1);

  /* ---------- search + sort ---------- */

  const term = search.trim().toLowerCase();

  const rows = departments
    .filter(
      (item) =>
        !term ||
        item.label.toLowerCase().includes(term) ||
        item.name.toLowerCase().includes(term)
    )
    .sort((a, b) => (sortOrder === "asc" ? byDate(a, b) : byDate(b, a)));

  const blocked = needsTenant || needsLogin;
  const showFullErrorCard =
    blocked || (isError && (isAccessDenied || departments.length === 0));

  return (
    <DashboardLayout>
      <main className="min-h-screen min-w-0 overflow-x-hidden bg-slate-50 p-3 pt-16 dark:bg-slate-950 sm:p-6 sm:pt-16 lg:px-8 lg:pt-6">
        <div className="mx-auto w-full max-w-[1400px] min-w-0">
          {/* HEADER */}
          <header className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 shadow-md shadow-violet-600/30">
                <Building2 className="h-5 w-5 text-white" />
              </div>

              <div className="min-w-0">
                <h1 className="truncate text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Departments
                </h1>

                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-[13px]">
                  Create departments for your tenant
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={retry}
                disabled={blocked || isFetching}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
                />
                Refresh
              </button>

              <button
                type="button"
                onClick={openCreate}
                disabled={blocked || isAccessDenied}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-500 px-4 text-sm font-semibold text-white shadow-md shadow-indigo-600/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                Add department
              </button>
            </div>
          </header>

          {showFullErrorCard ? (
            needsLogin ? (
              <AccessErrorState
                error={{
                  response: { status: 401 },
                  message: "You are not logged in. Please log in again.",
                }}
                resourceLabel="departments"
              />
            ) : needsTenant ? (
              <AccessErrorState
                error={{
                  response: { status: 403 },
                  message:
                    "Your account does not contain a tenant ID, so departments cannot be accessed. Please log out and sign in again.",
                }}
                resourceLabel="departments"
                titleOverride="Tenant access unavailable"
              />
            ) : (
              <AccessErrorState
                error={error}
                resourceLabel="departments"
                fallback="Unable to load departments."
                onRetry={retry}
                isRetrying={isFetching}
              />
            )
          ) : (
            <>
              {/* NUMBER TILES */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <StatTile
                  icon={Building2}
                  label="Total departments"
                  value={isLoading ? "—" : departments.length}
                  tone="violet"
                />

                <StatTile
                  icon={CalendarCheck}
                  label="Added today"
                  value={isLoading ? "—" : addedToday}
                  tone="green"
                />

                <StatTile
                  icon={Clock3}
                  label="Last added"
                  value={isLoading || !lastAdded ? "—" : lastAdded.label}
                  tone="amber"
                />
              </div>

              {/* SEARCH + SORT */}
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-[380px]">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by department name"
                    aria-label="Search departments"
                    className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm font-medium text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-violet-500/20"
                  />
                </div>

                <button
                  type="button"
                  onClick={toggleSortOrder}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  <ArrowUpDown className="h-4 w-4 text-slate-500" />
                  {sortOrder === "asc" ? "Oldest first" : "Newest first"}
                </button>
              </div>

              {/* INLINE REFRESH ERROR */}
              {isError && (
                <AccessErrorAlert
                  error={error}
                  resourceLabel="departments"
                  fallback="Unable to refresh departments."
                  onRetry={retry}
                  className="mb-4"
                />
              )}

              {/* TABLE / STATES */}
              {isLoading ? (
                <Notice>
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading departments...
                  </span>
                </Notice>
              ) : isEmpty ? (
                <Notice>Your tenant has no departments yet.</Notice>
              ) : rows.length === 0 ? (
                <Notice>No department matches your search.</Notice>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse text-left">
                      <thead className="bg-slate-50 dark:bg-slate-800/60">
                        <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          <th className="px-5 py-3.5">Department</th>
                          <th className="px-5 py-3.5">ID</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5">Created</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {rows.map((item) => (
                          <tr
                            key={item.id}
                            className="transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                          >
                            <td className="px-5 py-4">
                              <p className="text-sm font-bold text-slate-900 dark:text-white">
                                {item.label}
                              </p>

                              <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                {item.name}
                              </span>
                            </td>

                            <td className="px-5 py-4 text-sm font-medium tabular-nums text-slate-600 dark:text-slate-300">
                              #{item.id}
                            </td>

                            <td className="px-5 py-4">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                                Active
                              </span>
                            </td>

                            <td className="px-5 py-4 text-sm font-medium text-slate-600 dark:text-slate-300">
                              {formatDate(item.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          <CreateDepartmentDialog />
        </div>
      </main>
    </DashboardLayout>
  );
}