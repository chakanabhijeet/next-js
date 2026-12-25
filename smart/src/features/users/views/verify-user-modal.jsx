"use client";

import { BadgeCheck, RefreshCw, ShieldAlert } from "lucide-react";
import { AccessErrorAlert } from "@/components/common/access-error-state";
import { useTokenTenantId } from "@/features/departments/view-models/use-token-tenant-id";
import { DialogShell } from "../components/dialog-shell";
import { useVerifyUserMutation } from "../queries/user.queries";
import { getErrorMessage } from "../services/user.service";
import { useUsersStore } from "../store/users.store";

function VerifyBody({ user, roleName, result, verifyError, verifyErrorObj, onVerified, onError, onClose }) {
  const tokenTenantId = useTokenTenantId();
  const resolvedTenant = user.tenantId ?? (tokenTenantId ? Number(tokenTenantId) || tokenTenantId : undefined);
  const displayName = user.userName || user.employeeId;
  const resolvedRole = user.roleName || roleName;

  const mutation = useVerifyUserMutation();

  if (result) {
    return (
      <>
        <div className="px-6 py-5">
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-4">
            <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
              {displayName}
            </p>
            <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
              Employee ID:{" "}
              <span className="rounded bg-white dark:bg-slate-900 px-1.5 py-0.5 font-mono font-semibold">
                {user.employeeId}
              </span>
            </p>
            <p className="mt-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
              {result.message}
            </p>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#3453e0] to-[#1f84d6] px-6 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:brightness-110"
          >
            Done
          </button>
        </div>
      </>
    );
  }

  const verify = () => {
    onError("", null);
    mutation.mutate(
      { employeeId: user.employeeId, tenantId: resolvedTenant },
      {
        onSuccess: (res) => onVerified(res),
        onError: (err) => onError(getErrorMessage(err), err),
      }
    );
  };

  const activeError = verifyErrorObj || (mutation.isError ? mutation.error : null) || verifyError;

  return (
    <>
      <div className="space-y-4 px-6 py-5">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {displayName}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Employee ID:{" "}
            <span className="rounded bg-white dark:bg-slate-900 px-1.5 py-0.5 font-mono font-semibold text-slate-800 dark:text-slate-200">
              {user.employeeId}
            </span>
          </p>
          {resolvedRole && (
            <p className="mt-1.5 text-xs capitalize text-slate-500 dark:text-slate-400">
              Role: {resolvedRole}
            </p>
          )}
          {user.email && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Email: {user.email}
            </p>
          )}
          {user.phone && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Phone: {user.phone}
            </p>
          )}
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>This user cannot sign in until you verify them.</span>
        </div>

        {activeError && (
          <AccessErrorAlert
            error={activeError}
            actionLabel="verify users"
            fallback="Unable to verify this user."
          />
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 px-6 py-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={mutation.isPending}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={verify}
          disabled={mutation.isPending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              <BadgeCheck className="h-4 w-4" />
              {activeError ? "Try again" : "Verify user"}
            </>
          )}
        </button>
      </div>
    </>
  );
}

export function VerifyUserModal({ roleNameById }) {
  const user = useUsersStore((s) => s.verifyTarget);
  const result = useUsersStore((s) => s.verifyResult);
  const verifyError = useUsersStore((s) => s.verifyError);
  const verifyErrorObj = useUsersStore((s) => s.verifyErrorObj);
  const setVerifyResult = useUsersStore((s) => s.setVerifyResult);
  const setVerifyError = useUsersStore((s) => s.setVerifyError);
  const close = useUsersStore((s) => s.closeVerify);

  const title = result
    ? result.alreadyVerified
      ? "Already verified"
      : "User verified"
    : "Verify user";

  const subtitle = result ? undefined : "Please check the details below before verifying.";

  return (
    <DialogShell open={Boolean(user)} onClose={close} title={title} subtitle={subtitle} maxWidth="max-w-md">
      {user && (
        <VerifyBody
          key={user.employeeId || user.id}
          user={user}
          roleName={roleNameById.get(user.roleId)}
          result={result}
          verifyError={verifyError}
          verifyErrorObj={verifyErrorObj}
          onVerified={setVerifyResult}
          onError={setVerifyError}
          onClose={close}
        />
      )}
    </DialogShell>
  );
}
