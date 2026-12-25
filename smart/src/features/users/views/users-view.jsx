"use client";

import {
  ArrowUpDown, BadgeCheck, Plus, RefreshCw, Search,
  ShieldAlert, UserCog, Users,
} from "lucide-react";
import {
  AccessErrorAlert,
  AccessErrorState,
} from "@/components/common/access-error-state";
import { useUsersViewModel } from "../view-models/use-users-view-model";
import { useUsersStore } from "../store/users.store";
import { CreateUserModal } from "./create-user-modal";
import { VerifyUserModal } from "./verify-user-modal";

const card = "rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_4px_20px_rgba(15,23,42,0.06)] dark:shadow-none";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "—";

function StatCard({ icon: Icon, label, value, tone }) {
  const tones = {
    violet: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400",
    green: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    amber: "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
  };
  return (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <div className={`grid h-12 w-12 place-items-center rounded-xl ${tones[tone]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
      </div>
    </div>
  );
}

function VerificationBadge({ user, onVerify }) {
  if (user.isVerified === undefined) {
    return <span className="text-sm text-slate-400 dark:text-slate-500">—</span>;
  }
  if (user.isVerified) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-100 dark:ring-emerald-900/30">
        <BadgeCheck className="h-3.5 w-3.5" /> Verified
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onVerify(user)}
      className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-900/30 transition hover:-translate-y-0.5 hover:bg-amber-100 dark:hover:bg-amber-900/50 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      title="Click to verify this user"
    >
      <ShieldAlert className="h-3.5 w-3.5" />
      Not verified
      <span className="font-medium opacity-70">· Verify</span>
    </button>
  );
}

function StatusBadge({ active }) {
  if (active === undefined) return <span className="text-sm text-slate-400 dark:text-slate-500">—</span>;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${active ? "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-sky-500" : "bg-slate-400"}`} />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "verified", label: "Verified" },
  { id: "unverified", label: "Not verified" },
];

export function UsersView() {
  const vm = useUsersViewModel();
  const { search, filter, sort, setSearch, setFilter, toggleSort, openCreate, openVerify } = useUsersStore();
  const { has } = vm;

  // Columns show Name, Employee ID, Role, Email, Mobile, Verification, Created.
  const columns = [
    {
      key: "name",
      label: "Name",
      width: "1.3fr",
      render: (u) => (
        <span className="block truncate font-semibold text-slate-900 dark:text-white">
          {u.userName || "—"}
        </span>
      ),
    },
    ...(has.employeeId
      ? [{
          key: "employeeId",
          label: "Employee ID",
          width: "1.2fr",
          render: (u) =>
            u.employeeId ? (
              <span className="inline-block rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                {u.employeeId}
              </span>
            ) : (
              <span className="text-sm text-slate-400 dark:text-slate-500">—</span>
            ),
        }]
      : []),
    {
      key: "role",
      label: "Role",
      width: "1.1fr",
      render: (u) => (
        <span className="text-sm font-medium capitalize text-slate-800 dark:text-slate-100">
          {u.roleName || vm.roleNameById.get(u.roleId) || (u.roleId ? `Role #${u.roleId}` : "—")}
        </span>
      ),
    },
    ...(has.email
      ? [{
          key: "email",
          label: "Email",
          width: "2fr",
          render: (u) => (
            <span className="block break-all text-sm text-slate-600 dark:text-slate-300">
              {u.email || "—"}
            </span>
          ),
        }]
      : []),
    ...(has.phone
      ? [{
          key: "phone",
          label: "Mobile",
          width: "1.1fr",
          render: (u) => (
            <span className="block truncate text-sm text-slate-600 dark:text-slate-300">
              {u.phone || "—"}
            </span>
          ),
        }]
      : []),
    {
      key: "verification",
      label: "Verification",
      width: "1.4fr",
      render: (u) => <VerificationBadge user={u} onVerify={openVerify} />,
    },
    {
      key: "created",
      label: "Created",
      width: "1fr",
      render: (u) => <span className="text-sm text-slate-600 dark:text-slate-300">{formatDate(u.createdAt)}</span>,
    },
  ];
  const gridStyle = { gridTemplateColumns: columns.map((c) => c.width).join(" ") };

  const stats = [
    { icon: Users, label: "Total users", value: vm.stats.total, tone: "violet" },
    ...(has.verification
      ? [
          { icon: BadgeCheck, label: "Verified", value: vm.stats.verified, tone: "green" },
          { icon: ShieldAlert, label: "Waiting for verification", value: vm.stats.unverified, tone: "amber" },
        ]
      : []),
  ];

  const showFullErrorCard =
    Boolean(vm.error) && (vm.isAccessDenied || vm.stats.total === 0);

  return (
    <div className="mx-auto w-full max-w-[1400px] min-w-0 space-y-5 overflow-x-hidden px-4 pb-6 pt-16 sm:px-6 lg:px-8 lg:pt-6">
      {/* Header */}
      <div className={`${card} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5`}>
        <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-600 text-white sm:h-12 sm:w-12">
            <UserCog className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl">Users</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Create users, assign roles and verify them</p>
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          <button
            type="button"
            onClick={vm.refresh}
            disabled={vm.isRefreshing}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 sm:flex-none"
          >
            <RefreshCw className={`h-4 w-4 ${vm.isRefreshing ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            disabled={vm.isAccessDenied}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <Plus className="h-4 w-4" /> Add user
          </button>
        </div>
      </div>

      {showFullErrorCard ? (
        <AccessErrorState
          error={vm.error}
          resourceLabel="users"
          fallback="Could not load users."
          onRetry={vm.refresh}
          isRetrying={vm.isRefreshing}
        />
      ) : (
        <>
          {/* Stats */}
          <div className={`grid grid-cols-1 gap-3 sm:gap-4 ${stats.length === 3 ? "sm:grid-cols-3" : ""}`}>
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          {/* Toolbar */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, employee ID, role or contact"
                className="h-11 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {has.verification && (
                <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
                  {FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:px-3 sm:text-sm ${
                        filter === f.id ? "bg-violet-600 text-white" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={toggleSort}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 sm:h-11 sm:px-4 sm:text-sm"
              >
                <ArrowUpDown className="h-4 w-4" /> {sort === "oldest" ? "Oldest first" : "Newest first"}
              </button>
            </div>
          </div>

          {/* Inline error when refreshing cached data or roles */}
          {(vm.error || vm.rolesError) && (
            <AccessErrorAlert
              error={vm.error || vm.rolesError}
              resourceLabel={vm.error ? "users" : "user roles"}
              fallback={vm.error ? "Could not refresh users." : "Could not load user roles."}
              onRetry={vm.refresh}
            />
          )}

          {/* Mobile Cards (< md) */}
          <div className="space-y-3 md:hidden">
            {vm.isLoading &&
              [0, 1, 2].map((i) => (
                <div key={i} className={`${card} p-4`}>
                  <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                  <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                </div>
              ))}

            {!vm.isLoading && !vm.error && vm.visibleUsers.length === 0 && (
              <div className={`${card} px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400`}>
                {vm.stats.total === 0 ? "No users yet. Add your first user to get started." : "No users match your search or filter."}
              </div>
            )}

            {vm.visibleUsers.map((u) => (
              <div key={`m-${u.employeeId ? "user" : "role"}-${u.tenantId}-${u.id ?? u.employeeId}`} className={`${card} space-y-3 p-4`}>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-900 dark:text-white">
                    {u.userName || "—"}
                  </p>
                  {u.employeeId && (
                    <span className="mt-1 inline-block rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {u.employeeId}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Role</p>
                    <p className="mt-0.5 font-medium capitalize text-slate-800 dark:text-slate-100">
                      {u.roleName || vm.roleNameById.get(u.roleId) || (u.roleId ? `Role #${u.roleId}` : "—")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Created</p>
                    <p className="mt-0.5 font-medium">{formatDate(u.createdAt)}</p>
                  </div>
                  {u.phone && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Mobile</p>
                      <p className="mt-0.5">{u.phone}</p>
                    </div>
                  )}
                  {u.email && (
                    <div className="col-span-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Email</p>
                      <p className="mt-0.5 break-all">{u.email}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="text-xs font-medium text-slate-400">Verification</span>
                  <VerificationBadge user={u} onVerify={openVerify} />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (>= md) */}
          <div className={`${card} hidden overflow-hidden md:block`}>
            <div className="overflow-x-auto">
              <div className="min-w-[720px]">
                <div style={gridStyle} className="grid items-center gap-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                  {columns.map((c) => (
                    <span key={c.key}>{c.label}</span>
                  ))}
                </div>

                {vm.isLoading &&
                  [0, 1, 2].map((i) => (
                    <div key={i} className="px-6 py-5">
                      <div className="h-5 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
                    </div>
                  ))}

                {!vm.isLoading && !vm.error && vm.visibleUsers.length === 0 && (
                  <div className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                    {vm.stats.total === 0 ? "No users yet. Add your first user to get started." : "No users match your search or filter."}
                  </div>
                )}

                {vm.visibleUsers.map((u) => (
                  <div
                    key={`${u.employeeId ? "user" : "role"}-${u.tenantId}-${u.id ?? u.employeeId}`}
                    style={gridStyle}
                    className="grid items-center gap-4 border-b border-slate-100 dark:border-slate-800 px-6 py-4 last:border-0"
                  >
                    {columns.map((c) => (
                      <div key={c.key} className="min-w-0">
                        {c.render(u)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      <CreateUserModal />
      <VerifyUserModal roleNameById={vm.roleNameById} />
    </div>
  );
}