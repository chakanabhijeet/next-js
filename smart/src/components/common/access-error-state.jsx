"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  KeyRound,
  LockKeyhole,
  RefreshCw,
  ShieldAlert,
  WifiOff,
} from "lucide-react";

import { ROUTES } from "@/constants/routes";
import { getApiErrorInfo } from "@/lib/api-error";

const STATE_STYLES = {
  forbidden: {
    Icon: ShieldAlert,
    badgeIcon: LockKeyhole,
    badgeText: "Access restricted",
    cardBorder: "border-rose-200/80 dark:border-rose-500/25",
    iconWrap:
      "bg-rose-50 text-rose-600 ring-8 ring-rose-50/70 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/10",
    pill: "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/25",
  },
  auth: {
    Icon: KeyRound,
    badgeIcon: KeyRound,
    badgeText: "Session required",
    cardBorder: "border-amber-200/80 dark:border-amber-500/25",
    iconWrap:
      "bg-amber-50 text-amber-600 ring-8 ring-amber-50/70 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-500/10",
    pill: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25",
  },
  network: {
    Icon: WifiOff,
    badgeIcon: WifiOff,
    badgeText: "Connection issue",
    cardBorder: "border-amber-200/80 dark:border-amber-500/25",
    iconWrap:
      "bg-amber-50 text-amber-600 ring-8 ring-amber-50/70 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-500/10",
    pill: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25",
  },
  error: {
    Icon: AlertCircle,
    badgeIcon: AlertCircle,
    badgeText: "Request failed",
    cardBorder: "border-slate-200 dark:border-slate-800",
    iconWrap:
      "bg-rose-50 text-rose-600 ring-8 ring-rose-50/70 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-500/10",
    pill: "bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  },
};

/*
 * Full-card error / access-restricted state for pages (Tenants, Departments, Users).
 * Shows a clean permission card on 403/401 or a structured retry card on other errors.
 */
export function AccessErrorState({
  error,
  resourceLabel = "this page",
  fallback,
  titleOverride,
  messageOverride,
  onRetry,
  isRetrying = false,
  showDashboardLink = true,
}) {
  const info = getApiErrorInfo(error, { resourceLabel, fallback });
  const style = STATE_STYLES[info.type] || STATE_STYLES.error;
  const Icon = style.Icon;
  const BadgeIcon = style.badgeIcon;

  const title = titleOverride || info.title;
  const message = messageOverride || info.message;

  return (
    <div
      role="alert"
      className={`flex min-h-[46vh] items-center justify-center rounded-2xl border bg-white p-6 shadow-sm dark:bg-slate-900 sm:p-10 ${style.cardBorder}`}
    >
      <div className="mx-auto w-full max-w-md text-center">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${style.iconWrap}`}
        >
          <Icon className="h-8 w-8" />
        </div>

        <div className="mt-5 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.pill}`}
          >
            <BadgeIcon className="h-3.5 w-3.5" />
            {info.status ? `${info.status} · ` : ""}
            {style.badgeText}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {message}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {showDashboardLink && (
            <Link
              href={ROUTES.DASHBOARD}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3453e0] to-[#1f84d6] px-5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
          )}

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              disabled={isRetrying}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RefreshCw
                className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`}
              />
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/*
 * Compact inline alert for modals / forms (create / verify / dropdown load errors).
 * Automatically highlights 403/401 access restrictions clearly.
 */
export function AccessErrorAlert({
  error,
  actionLabel = "",
  resourceLabel = "this action",
  fallback,
  onRetry,
  className = "",
}) {
  if (!error) return null;

  const info = getApiErrorInfo(error, { resourceLabel, actionLabel, fallback });
  const isRestricted = info.type === "forbidden" || info.type === "auth";
  const Icon = info.type === "auth" ? KeyRound : isRestricted ? ShieldAlert : AlertCircle;

  const boxTone =
    info.type === "auth"
      ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
      : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200";

  return (
    <div
      role="alert"
      className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-sm ${boxTone} ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="min-w-0">
          {isRestricted && (
            <p className="font-semibold leading-tight">
              {info.title}
              {info.status ? ` (${info.status})` : ""}
            </p>
          )}
          <p className={`${isRestricted ? "mt-1 text-xs opacity-90" : "text-xs sm:text-sm"} break-words`}>
            {info.message}
          </p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 rounded-lg border border-current/25 bg-white/80 px-2.5 py-1 text-xs font-semibold transition hover:bg-white dark:bg-slate-900/60 dark:hover:bg-slate-900"
        >
          Retry
        </button>
      )}
    </div>
  );
}
