"use client";

/*
 * Path: src/features/departments/components/create-department-dialog.jsx
 *
 * The "Add department" popup.
 * Open it with:  useDepartmentsStore.getState().openCreate()
 * (the Departments page has an "Add department" button for this).
 *
 *   - smooth open animation
 *   - tenant shown in the header
 *   - quick-pick suggestions (names that already exist are hidden)
 *   - live preview of how the name will look, and a letter counter
 *   - animated success screen
 */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  Plus,
  Sparkles,
  X,
} from "lucide-react";

import {
  cleanDepartmentName,
  formatDepartmentLabel,
} from "../models/department.model";
import { useCreateDepartmentViewModel } from "../view-models/use-create-department-view-model";

const MAX_LENGTH = 50;

// Ideas shown as quick picks (hidden when the department already exists)
const SUGGESTIONS = [
  "Assembly",
  "Moulding",
  "Quality",
  "Maintenance",
  "Store",
  "Packing",
  "Dispatch",
  "Tool Room",
];

export default function CreateDepartmentDialog() {
  const {
    isOpen,
    tenantId,
    existingNames,
    form,
    onSubmit,
    close,
    isSaving,
    serverError,
    createdDepartment,
    addAnother,
  } = useCreateDepartmentViewModel();

  const {
    register,
    watch,
    setValue,
    setFocus,
    formState: { errors },
  } = form;

  // Open animation + tick animation
  const [entered, setEntered] = useState(false);
  const [tickIn, setTickIn] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setEntered(false);
      return;
    }

    const id = requestAnimationFrame(() => setEntered(true));

    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  useEffect(() => {
    if (!createdDepartment) {
      setTickIn(false);
      return;
    }

    const id = setTimeout(() => setTickIn(true), 40);

    return () => clearTimeout(id);
  }, [createdDepartment]);

  // Esc closes the popup (not while saving)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isSaving]);

  if (!isOpen || typeof document === "undefined") return null;

  const typed = watch("department") ?? "";
  const cleaned = cleanDepartmentName(typed);

  const suggestions = SUGGESTIONS.filter(
    (name) => !existingNames.includes(name.toLowerCase())
  ).slice(0, 6);

  const pick = (name) => {
    setValue("department", name, { shouldValidate: true, shouldDirty: true });
    setFocus("department");
  };

  const { ref: fieldRef, ...fieldProps } = register("department");

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-department-title"
    >
      {/* Dim layer */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`absolute inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity duration-300 ${
          entered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Card */}
      <div
        className={`relative w-full max-w-[440px] overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl shadow-blue-950/40 transition-all duration-300 dark:border-slate-700 dark:bg-slate-900 ${
          entered
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-3 scale-95 opacity-0"
        }`}
      >
        {/* Blue header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#06194a] via-[#123b9e] to-[#087fca] px-6 pb-6 pt-6 text-white">
          <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-cyan-300/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-blue-400/30 blur-3xl" />

          <button
            type="button"
            onClick={close}
            disabled={isSaving}
            aria-label="Close"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              {createdDepartment ? (
                <CheckCircle2 className="h-6 w-6" />
              ) : (
                <Building2 className="h-6 w-6" />
              )}
            </div>

            <div className="min-w-0">
              <h2
                id="create-department-title"
                className="text-lg font-bold leading-tight"
              >
                {createdDepartment ? "Department created" : "Add department"}
              </h2>

              <p className="mt-0.5 text-xs font-medium text-blue-100/85">
                {tenantId
                  ? `Tenant ID ${tenantId}`
                  : "Your tenant"}
              </p>
            </div>
          </div>
        </div>

        {createdDepartment ? (
          /* ---------------- success ---------------- */
          <div className="px-6 pb-6 pt-7 text-center">
            <div className="relative mx-auto h-16 w-16">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30" />

              <div
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/40"
                style={{
                  transform: tickIn ? "scale(1)" : "scale(0.4)",
                  opacity: tickIn ? 1 : 0,
                  transition:
                    "transform 500ms cubic-bezier(.34,1.56,.64,1), opacity 300ms ease-out",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-8 w-8"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    style={{
                      strokeDasharray: 28,
                      strokeDashoffset: tickIn ? 0 : 28,
                      transition: "stroke-dashoffset 500ms ease-out 250ms",
                    }}
                  />
                </svg>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {createdDepartment.label}
              </span>
              <br />
              has been added to your tenant.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={addAnother}
                className="h-11 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Add another
              </button>

              <button
                type="button"
                onClick={close}
                className="h-11 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#0891d1] text-sm font-semibold text-white shadow-sm shadow-blue-600/30 transition hover:opacity-90"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* ---------------- form ---------------- */
          <form onSubmit={onSubmit} noValidate className="px-6 pb-6 pt-5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="department-name"
                className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Department name
              </label>

              <span
                className={`text-[11px] font-semibold tabular-nums ${
                  cleaned.length > MAX_LENGTH
                    ? "text-red-500"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {cleaned.length}/{MAX_LENGTH}
              </span>
            </div>

            <input
              id="department-name"
              type="text"
              autoFocus
              autoComplete="off"
              placeholder="e.g. Assembly"
              aria-invalid={Boolean(errors.department)}
              disabled={isSaving}
              className={`mt-1.5 h-12 w-full rounded-xl border bg-slate-50 px-4 text-[15px] font-semibold text-slate-800 outline-none transition focus:bg-white focus:ring-4 disabled:opacity-60 dark:bg-slate-950 dark:text-white ${
                errors.department
                  ? "border-red-400 focus:ring-red-100"
                  : "border-slate-200 focus:border-blue-500 focus:ring-blue-100 dark:border-slate-700"
              }`}
              ref={fieldRef}
              {...fieldProps}
            />

            {errors.department ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.department.message}
              </p>
            ) : cleaned.length >= 2 ? (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Will be shown as{" "}
                <span className="font-bold text-blue-700 dark:text-sky-300">
                  {formatDepartmentLabel(cleaned)}
                </span>
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-400 dark:text-slate-500">
                It is added to your own tenant.
              </p>
            )}

            {/* Quick picks */}
            {suggestions.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  <Sparkles className="h-3.5 w-3.5" />
                  Quick pick
                </p>

                <div className="flex flex-wrap gap-2">
                  {suggestions.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => pick(name)}
                      disabled={isSaving}
                      className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100 disabled:opacity-50 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-200 dark:hover:bg-blue-500/20"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3.5 py-3 text-xs text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
              >
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={close}
                disabled={isSaving}
                className="h-11 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#0891d1] text-sm font-semibold text-white shadow-sm shadow-blue-600/30 transition hover:opacity-90 disabled:opacity-70"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add department
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}