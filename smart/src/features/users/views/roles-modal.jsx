"use client";

import { useState } from "react";
import { Check, Loader2, Plus } from "lucide-react";
import { AccessErrorAlert } from "@/components/common/access-error-state";
import { useTokenTenantId } from "@/features/departments/view-models/use-token-tenant-id";
import { DialogShell } from "../components/dialog-shell";
import { ROLE_PRESETS } from "../models/user.model";
import { useCreateRoleMutation, useRolesQuery } from "../queries/user.queries";
import { getErrorMessage } from "../services/user.service";
import { useUsersStore } from "../store/users.store";

const clean = (v) => v.trim().toLowerCase().replace(/\s+/g, " ");

function RolesBody({ onClose }) {
  const rolesQuery = useRolesQuery();
  const createRole = useCreateRoleMutation();
  const tokenTenantId = useTokenTenantId();
  const rolesError = useUsersStore((s) => s.rolesError);
  const rolesErrorObj = useUsersStore((s) => s.rolesErrorObj);
  const setRolesError = useUsersStore((s) => s.setRolesError);

  const [name, setName] = useState("");
  const [selected, setSelected] = useState([]);
  const [saving, setSaving] = useState(false);

  const roles = rolesQuery.data ?? [];
  const existing = new Set(roles.map((r) => r.name.toLowerCase()));
  const suggestions = ROLE_PRESETS.filter((p) => !existing.has(p));
  // the tenant id comes from the roles this account already has, or the login token
  const parsedTokenTenantId = tokenTenantId ? Number(tokenTenantId) || tokenTenantId : undefined;
  const tenantId = roles.find((r) => r.tenantId != null)?.tenantId ?? parsedTokenTenantId;

  const toggle = (value) =>
    setSelected((s) => (s.includes(value) ? s.filter((x) => x !== value) : [...s, value]));

  const customValue = clean(name);
  const toCreate = [...selected, ...(customValue && !selected.includes(customValue) ? [customValue] : [])];

  const save = async () => {
    setRolesError("", null);
    if (toCreate.length === 0) return setRolesError("Select a role or type a custom one");
    const bad = toCreate.find((v) => v.length > 40 || existing.has(v));
    if (bad) return setRolesError(existing.has(bad) ? `"${bad}" already exists` : "Keep names under 40 characters");
    if (!tenantId) return setRolesError("Could not find your tenant. Reload the page and try again.");

    setSaving(true);
    const done = [];
    for (const value of toCreate) {
      try {
        await createRole.mutateAsync({ name: value, tenantId });
        done.push(value);
      } catch (e) {
        setRolesError(`Could not add "${value}": ${getErrorMessage(e)}`, e);
        break;
      }
    }
    setSelected((s) => s.filter((v) => !done.includes(v)));
    if (done.includes(customValue)) setName("");
    setSaving(false);
    if (done.length === toCreate.length) onClose();
  };

  return (
    <>
      <div className="space-y-6 px-6 py-5">
        {rolesQuery.isError && (
          <AccessErrorAlert
            error={rolesQuery.error}
            resourceLabel="roles"
            fallback="Unable to load roles."
            onRetry={() => rolesQuery.refetch()}
          />
        )}

        <div>
          <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Current roles</p>
          {rolesQuery.isLoading ? (
            <div className="h-8 w-48 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
          ) : roles.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No roles yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <span key={r.id} className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 dark:bg-violet-500/10 px-3 py-1 text-sm capitalize text-violet-700 dark:text-violet-300 ring-1 ring-violet-100 dark:ring-violet-500/20">
                  <Check className="h-3.5 w-3.5" /> {r.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Suggested for production</p>
            {suggestions.length > 0 && (
              <button
                type="button"
                onClick={() => setSelected(selected.length === suggestions.length ? [] : suggestions)}
                className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                {selected.length === suggestions.length ? "Clear selection" : "Select all"}
              </button>
            )}
          </div>
          {suggestions.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">All suggested roles are added.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => {
                const on = selected.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm capitalize transition ${
                      on
                        ? "border-violet-600 bg-violet-600 text-white"
                        : "border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10"
                    }`}
                  >
                    {on ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    {s}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="custom-role">
            Custom role
          </label>
          <input
            id="custom-role"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setRolesError("", null);
            }}
            placeholder="e.g. tool room incharge"
            className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 dark:focus:ring-violet-500/20"
          />
        </div>

        {(rolesErrorObj || rolesError) && (
          <AccessErrorAlert
            error={rolesErrorObj || rolesError}
            actionLabel="create roles"
            fallback="Unable to add role."
          />
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 px-6 py-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">Nothing is added until you click Save.</p>
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving || toCreate.length === 0}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {toCreate.length > 0 ? `Save ${toCreate.length} role${toCreate.length > 1 ? "s" : ""}` : "Save roles"}
          </button>
        </div>
      </div>
    </>
  );
}

export function RolesModal() {
  const open = useUsersStore((s) => s.rolesOpen);
  const close = useUsersStore((s) => s.closeRoles);
  return (
    <DialogShell open={open} onClose={close} title="Manage roles" subtitle="Pick the roles you need, then save. They appear in the Add user form." maxWidth="max-w-xl">
      <RolesBody onClose={close} />
    </DialogShell>
  );
}