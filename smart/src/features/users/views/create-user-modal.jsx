"use client";

import { Loader2 } from "lucide-react";
import { AccessErrorAlert } from "@/components/common/access-error-state";
import { DialogShell } from "../components/dialog-shell";
import { PERMISSION_FIELDS } from "../models/user.model";
import { useCreateUserViewModel } from "../view-models/use-create-user-view-model";
import { useUsersStore } from "../store/users.store";

const inputCls =
  "h-10 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20 disabled:bg-slate-50 dark:disabled:bg-slate-800/60 dark:[color-scheme:dark]";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-600 dark:text-rose-400">{error}</span>}
    </label>
  );
}

function CreateUserForm({ onClose }) {
  const vm = useCreateUserViewModel({ onDone: onClose });
  const { form, errors } = vm;

  return (
    <form onSubmit={vm.submit} noValidate>
      <div className="space-y-6 px-6 py-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Role" error={errors.role_id}>
            <select
              className={inputCls}
              value={form.role_id}
              onChange={(e) => vm.setField("role_id", e.target.value)}
              disabled={vm.rolesLoading}
            >
              <option value="">{vm.rolesLoading ? "Loading roles…" : "Select role"}</option>
              {vm.roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Department" error={errors.department_id}>
            <select
              className={inputCls}
              value={form.department_id}
              onChange={(e) => vm.setField("department_id", e.target.value)}
              disabled={vm.deptLoading}
            >
              <option value="">{vm.deptLoading ? "Loading departments…" : "Select department"}</option>
              {vm.departments.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Full name" error={errors.user_name}>
            <input className={inputCls} value={form.user_name} onChange={(e) => vm.setField("user_name", e.target.value)} placeholder="Rohan Badhe " />
          </Field>

          <Field label="Employee ID" error={errors.employee_id}>
            <input className={inputCls} value={form.employee_id} onChange={(e) => vm.setField("employee_id", e.target.value)} placeholder="rohan@chakan" autoComplete="off" />
          </Field>

          <Field label="Phone" error={errors.phone}>
            <input className={inputCls} inputMode="numeric" value={form.phone} onChange={(e) => vm.setField("phone", e.target.value.replace(/\D/g, ""))} placeholder="9876543210" />
          </Field>

          <Field label="Email" error={errors.email}>
            <input className={inputCls} type="email" value={form.email} onChange={(e) => vm.setField("email", e.target.value)} placeholder="name@company.com" />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Password" error={errors.password}>
              <input className={inputCls} type="password" value={form.password} onChange={(e) => vm.setField("password", e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" />
            </Field>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Department permissions</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {PERMISSION_FIELDS.map((p) => {
              const on = vm.permissions[p.key];
              return (
                <label
                  key={p.key}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                    on ? "border-violet-300 dark:border-violet-500/50 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => vm.togglePermission(p.key)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-600 accent-violet-600"
                  />
                  <span>
                    <span className="block text-sm font-medium text-slate-800 dark:text-slate-100">{p.label}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{p.hint}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {vm.rolesError && (
          <AccessErrorAlert
            error={vm.rolesError}
            resourceLabel="roles"
            fallback="Unable to load roles."
            onRetry={vm.retryRoles}
          />
        )}

        {vm.deptError && (
          <AccessErrorAlert
            error={vm.deptError}
            resourceLabel="departments"
            fallback="Unable to load departments."
            onRetry={vm.retryDepts}
          />
        )}

        {(vm.submitErrorObj || vm.submitError) && (
          <AccessErrorAlert
            error={vm.submitErrorObj || vm.submitError}
            actionLabel="create users"
            fallback="Unable to create user."
          />
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">New users must be verified before they can sign in.</p>
        <div className="flex gap-2 sm:shrink-0">
          <button type="button" onClick={onClose} className="h-10 flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 sm:flex-none">
            Cancel
          </button>
          <button
            type="submit"
            disabled={vm.isSubmitting}
            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
          >
            {vm.isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Create user
          </button>
        </div>
      </div>
    </form>
  );
}

export function CreateUserModal() {
  const open = useUsersStore((s) => s.createOpen);
  const close = useUsersStore((s) => s.closeCreate);
  return (
    <DialogShell open={open} onClose={close} title="Add user" subtitle="Create a user, assign a role and set department permissions.">
      <CreateUserForm onClose={close} />
    </DialogShell>
  );
}