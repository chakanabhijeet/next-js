"use client";

/*
 * Path: src/features/departments/components/department-select.jsx
 *
 * A dropdown of the departments of one tenant.
 *
 * The tenant is taken from the logged-in user's login token, so no tenantId
 * is needed. (Pass tenantId only to show another tenant's departments.)
 *
 * With react-hook-form:
 *   <DepartmentSelect {...register("departmentId")} />
 *
 * On its own:
 *   <DepartmentSelect value={deptId} onChange={(e) => setDeptId(e.target.value)} />
 *
 * Props: tenantId (optional), value, onChange, onBlur, name, id, disabled, invalid,
 *        placeholder, className.
 * The chosen value is the department id (as text, e.g. "4").
 */

import { forwardRef } from "react";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

import { useDepartmentOptions } from "../view-models/use-department-options";

const DepartmentSelect = forwardRef(function DepartmentSelect(
  {
    tenantId,
    value,
    onChange,
    onBlur,
    name,
    id,
    disabled = false,
    invalid = false,
    placeholder = "Select department",
    className = "",
  },
  ref
) {
  const {
    options,
    isLoading,
    isFetching,
    isError,
    errorMessage,
    needsTenant,
    needsLogin,
    isEmpty,
    retry,
  } = useDepartmentOptions(tenantId);

  const blocked = disabled || needsTenant || needsLogin || isLoading;

  // The text shown while the list cannot be chosen from
  const hint = needsLogin
    ? "Please log in again"
    : needsTenant
    ? "No tenant found in your login"
    : isLoading
    ? "Loading departments..."
    : isError
    ? "Could not load departments"
    : isEmpty
    ? "No departments for this tenant"
    : placeholder;

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <select
          ref={ref}
          id={id}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          disabled={blocked}
          aria-invalid={invalid || isError}
          className={`h-11 w-full appearance-none rounded-xl border bg-white px-3.5 pr-10 text-sm font-medium text-slate-800 outline-none transition focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:bg-slate-900 dark:text-slate-100 dark:disabled:bg-slate-800 ${
            invalid || isError
              ? "border-red-400 focus:ring-red-100"
              : "border-slate-200 focus:border-blue-500 focus:ring-blue-100 dark:border-slate-700"
          } ${className}`}
        >
          <option value="">{hint}</option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
          {isLoading || isFetching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.5 7.5l4.5 4.5 4.5-4.5z" />
            </svg>
          )}
        </span>
      </div>

      {isError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{errorMessage}</span>
          </span>

          <button
            type="button"
            onClick={retry}
            className="inline-flex shrink-0 items-center gap-1 font-semibold hover:underline"
          >
            <RefreshCw className="h-3 w-3" />
            Retry
          </button>
        </div>
      )}
    </div>
  );
});

export default DepartmentSelect;