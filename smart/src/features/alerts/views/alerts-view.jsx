// "use client";

// /*
//  * Path: src/features/alerts/views/alerts-view.jsx
//  *
//  * Alerts overview: one bar per area (Assembly, Moulding) with that area's
//  * four numbers under it. Click a bar to open the stopped machines of that area.
//  */

// import Link from "next/link";

// import DashboardLayout from "@/components/layout/dashboard-layout";
// import {
//   AlertTriangle,
//   CheckCircle2,
//   ChevronRight,
//   Cog,
//   Factory,
//   Layers,
//   RefreshCw,
//   ShieldAlert,
// } from "lucide-react";

// import {
//   AREAS,
//   CRITICAL_AFTER_MS,
//   STOPPED_AFTER_MS,
// } from "../config/alerts.config";
// import { useAlertsViewModel } from "../view-models/use-alerts-view-model";

// const STOPPED_MINUTES = Math.round(STOPPED_AFTER_MS / 60000);
// const CRITICAL_MINUTES = Math.round(CRITICAL_AFTER_MS / 60000);

// // Where each bar goes when it is clicked
// const AREA_LINKS = {
//   [AREAS.ASSEMBLY]: "/dashboard/alerts/assembly",
//   [AREAS.MOULDING]: "/dashboard/alerts/moulding",
// };

// /* ============================================================
//    UI PIECES
//    ============================================================ */

// /* SUMMARY TILE (same look as the other dashboards) */

// function SummaryTile({
//   icon: Icon,
//   label,
//   shortLabel,
//   value,
//   sub,
//   tone = "blue",
// }) {
//   const tones = {
//     blue: {
//       box: "border-blue-100 from-blue-50 to-white dark:border-blue-400/15 dark:from-blue-500/10 dark:to-slate-900",
//       bar: "bg-blue-600",
//       icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200",
//       value: "text-blue-700 dark:text-white",
//     },
//     green: {
//       box: "border-emerald-100 from-emerald-50 to-white dark:border-emerald-400/15 dark:from-emerald-500/10 dark:to-slate-900",
//       bar: "bg-emerald-500",
//       icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
//       value: "text-emerald-700 dark:text-white",
//     },
//     amber: {
//       box: "border-amber-100 from-amber-50 to-white dark:border-amber-400/15 dark:from-amber-500/10 dark:to-slate-900",
//       bar: "bg-amber-500",
//       icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200",
//       value: "text-amber-700 dark:text-white",
//     },
//     red: {
//       box: "border-rose-100 from-rose-50 to-white dark:border-rose-400/15 dark:from-rose-500/10 dark:to-slate-900",
//       bar: "bg-rose-600",
//       icon: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
//       value: "text-rose-700 dark:text-white",
//     },
//   }[tone];

//   return (
//     <div
//       className={`relative min-w-0 overflow-hidden rounded-2xl border bg-gradient-to-br px-2 py-3 shadow-sm sm:px-4 sm:py-4 ${tones.box}`}
//     >
//       <div className={`absolute inset-y-0 left-0 w-1 sm:w-1.5 ${tones.bar}`} />

//       {/* Phone: icon, number and short name stacked. sm and up: icon beside the text */}
//       <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:pl-1.5 sm:text-left">
//         <div
//           className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${tones.icon}`}
//         >
//           <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
//         </div>

//         <div className="flex min-w-0 max-w-full flex-col">
//           <p
//             className={`text-2xl font-extrabold leading-none tabular-nums sm:order-2 sm:mt-0.5 sm:text-3xl ${tones.value}`}
//           >
//             {value}
//           </p>

//           <p className="mt-1 truncate text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-300 sm:order-1 sm:mt-0 sm:tracking-widest">
//             <span className="sm:hidden">{shortLabel || label}</span>
//             <span className="hidden sm:inline">{label}</span>
//           </p>
//         </div>
//       </div>

//       {sub && (
//         <p className="mt-2 hidden truncate pl-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
//           {sub}
//         </p>
//       )}
//     </div>
//   );
// }

// /* ============================================================
//    ONE AREA: clickable bar + its four numbers
//    ============================================================ */

// function AreaOverview({ section }) {
//   const Icon = section.area === AREAS.ASSEMBLY ? Cog : Factory;
//   const href = AREA_LINKS[section.area] ?? "#";

//   // "Stopped" = 15 to 60 minutes. Past 60 minutes a machine counts as Critical only.
//   const stopped = section.stopped - section.critical;

//   return (
//     <section className="min-w-0">
//       {/* AREA BAR */}
//       <Link
//         href={href}
//         aria-label={`Open stopped ${section.area} machines`}
//         className="group relative mb-3 flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-blue-600 bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3.5 text-white shadow-md shadow-blue-700/25 transition hover:from-blue-800 hover:to-blue-700 hover:shadow-lg sm:gap-4 sm:px-6 sm:py-4"
//       >
//         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 sm:h-12 sm:w-12">
//           <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
//         </div>

//         <div className="min-w-0 flex-1">
//           <p className="truncate text-lg font-extrabold sm:text-xl">
//             {section.area}
//           </p>

//           <p className="truncate text-xs font-medium text-blue-100 sm:text-sm">
//             {section.running}/{section.total} running
//           </p>
//         </div>

//         {section.hasAlerts ? (
//           <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
//             <AlertTriangle className="h-3 w-3" />
//             {section.stopped} stopped
//           </span>
//         ) : (
//           <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white">
//             <CheckCircle2 className="h-3 w-3" />
//             {section.isLoading ? "Checking" : "All running"}
//           </span>
//         )}

//         <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-blue-100 sm:inline-flex">
//           View stopped machines
//         </span>

//         <ChevronRight className="h-5 w-5 shrink-0 text-blue-100 transition-transform group-hover:translate-x-1" />
//       </Link>

//       {/* AREA NUMBERS (one line) */}
//       <div className="grid grid-cols-4 gap-2 sm:gap-4">
//         <SummaryTile
//           icon={Layers}
//           label="Machines checked"
//           shortLabel="Total"
//           value={section.total}
//           sub={`${section.area} machines`}
//           tone="blue"
//         />

//         <SummaryTile
//           icon={CheckCircle2}
//           label="Running"
//           value={section.running}
//           sub={`Data within ${STOPPED_MINUTES} minutes`}
//           tone="green"
//         />

//         <SummaryTile
//           icon={AlertTriangle}
//           label="Stopped"
//           value={stopped}
//           sub={`${STOPPED_MINUTES} to ${CRITICAL_MINUTES} minutes`}
//           tone="amber"
//         />

//         <SummaryTile
//           icon={ShieldAlert}
//           label="Critical"
//           value={section.critical}
//           sub={`More than ${CRITICAL_MINUTES} minutes`}
//           tone="red"
//         />
//       </div>
//     </section>
//   );
// }

// /* ============================================================
//    PAGE
//    ============================================================ */

// export default function AlertsView() {
//   const { sections, isRefreshing, refresh } = useAlertsViewModel();

//   // Header pill: alerts across both areas
//   const totalAlerts = sections.reduce((sum, item) => sum + item.stopped, 0);
//   const hasAlerts = totalAlerts > 0;

//   return (
//     <DashboardLayout>
//       <main className="alerts-dashboard min-h-screen min-w-0 overflow-x-hidden bg-gradient-to-b from-blue-50/80 via-slate-50 to-slate-50 p-3 pt-16 dark:from-blue-950/40 dark:via-slate-950 dark:to-slate-950 sm:p-6 sm:pt-16 lg:pt-6">
//         <div className="mx-auto w-full max-w-[1800px] min-w-0">
//           {/* HEADER */}
//           <header className="relative mb-6 flex flex-col gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:mb-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
//             <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-sky-400 to-blue-700" />

//             <div className="flex min-w-0 items-center gap-3.5">
//               <div
//                 className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg sm:h-12 sm:w-12 ${
//                   hasAlerts
//                     ? "from-rose-500 to-rose-800 shadow-rose-700/30"
//                     : "from-blue-500 to-blue-800 shadow-blue-700/30"
//                 }`}
//               >
//                 <Layers className="h-5 w-5 text-white sm:h-6 sm:w-6" />
//               </div>

//               <div className="min-w-0">
//                 <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
//                   Machine Alerts
//                 </h1>

//                 {/* <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
//                   Assembly and Moulding machines stopped for more than{" "}
//                   {STOPPED_MINUTES} minutes
//                 </p> */}
//               </div>
//             </div>

//             <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
//               <div
//                 className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
//                   hasAlerts
//                     ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-300"
//                     : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300"
//                 }`}
//               >
//                 <span className="relative flex h-2 w-2">
//                   <span
//                     className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${
//                       hasAlerts ? "bg-rose-500" : "bg-emerald-500"
//                     }`}
//                   />
//                   <span
//                     className={`relative inline-flex h-2 w-2 rounded-full ${
//                       hasAlerts ? "bg-rose-500" : "bg-emerald-500"
//                     }`}
//                   />
//                 </span>

//                 <span className="whitespace-nowrap">
//                   {hasAlerts
//                     ? `${totalAlerts} active alert${totalAlerts > 1 ? "s" : ""}`
//                     : "No active alerts"}
//                 </span>
//               </div>

//               <button
//                 type="button"
//                 onClick={refresh}
//                 disabled={isRefreshing}
//                 className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
//               >
//                 <RefreshCw
//                   className={`h-3.5 w-3.5 ${
//                     isRefreshing ? "animate-spin" : ""
//                   }`}
//                 />
//                 Refresh
//               </button>
//             </div>
//           </header>

//           {/* ASSEMBLY, then MOULDING: each is a clickable bar with its numbers */}
//           <div className="space-y-8">
//             {sections.map((section) => (
//               <AreaOverview key={section.area} section={section} />
//             ))}
//           </div>

//           <footer className="mt-8 border-t border-slate-200 py-4 text-center text-xs font-medium text-slate-400 dark:border-slate-800 dark:text-slate-500">
//             ABHIJEET Smart Monitoring System
//           </footer>
//         </div>
//       </main>
//     </DashboardLayout>
//   );
// }


































"use client";

/*
 * Path: src/features/alerts/views/alerts-view.jsx
 *
 * Alerts overview: one bar per area (Assembly, Moulding) with that area's
 * four numbers under it. Click a bar to open the stopped machines of that area.
 */

import Link from "next/link";

import DashboardLayout from "@/components/layout/dashboard-layout";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Cog,
  Factory,
  Layers,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

import {
  AREAS,
  CRITICAL_AFTER_MS,
  STOPPED_AFTER_MS,
} from "../config/alerts.config";
import { useAlertsViewModel } from "../view-models/use-alerts-view-model";

const STOPPED_MINUTES = Math.round(STOPPED_AFTER_MS / 60000);
const CRITICAL_MINUTES = Math.round(CRITICAL_AFTER_MS / 60000);

// Where each bar goes when it is clicked
const AREA_LINKS = {
  [AREAS.ASSEMBLY]: "/dashboard/alerts/assembly",
  [AREAS.MOULDING]: "/dashboard/alerts/moulding",
};

/* ============================================================
   UI PIECES
   ============================================================ */

/* SUMMARY TILE (same look as the other dashboards) */

function SummaryTile({
  icon: Icon,
  label,
  shortLabel,
  value,
  sub,
  tone = "blue",
}) {
  const tones = {
    blue: {
      box: "border-blue-100 from-blue-50 to-white dark:border-blue-400/15 dark:from-blue-500/10 dark:to-slate-900",
      bar: "bg-blue-600",
      icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200",
      value: "text-blue-700 dark:text-white",
    },
    green: {
      box: "border-emerald-100 from-emerald-50 to-white dark:border-emerald-400/15 dark:from-emerald-500/10 dark:to-slate-900",
      bar: "bg-emerald-500",
      icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
      value: "text-emerald-700 dark:text-white",
    },
    amber: {
      box: "border-amber-100 from-amber-50 to-white dark:border-amber-400/15 dark:from-amber-500/10 dark:to-slate-900",
      bar: "bg-amber-500",
      icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200",
      value: "text-amber-700 dark:text-white",
    },
    red: {
      box: "border-rose-100 from-rose-50 to-white dark:border-rose-400/15 dark:from-rose-500/10 dark:to-slate-900",
      bar: "bg-rose-600",
      icon: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
      value: "text-rose-700 dark:text-white",
    },
  }[tone];

  return (
    <div
      className={`relative min-w-0 overflow-hidden rounded-2xl border bg-gradient-to-br px-2 py-3 shadow-sm sm:px-4 sm:py-4 ${tones.box}`}
    >
      <div className={`absolute inset-y-0 left-0 w-1 sm:w-1.5 ${tones.bar}`} />

      {/* Phone: icon, number and short name stacked. sm and up: icon beside the text */}
      <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:pl-1.5 sm:text-left">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${tones.icon}`}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>

        <div className="flex min-w-0 max-w-full flex-col">
          <p
            className={`text-2xl font-extrabold leading-none tabular-nums sm:order-2 sm:mt-0.5 sm:text-3xl ${tones.value}`}
          >
            {value}
          </p>

          <p className="mt-1 truncate text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-300 sm:order-1 sm:mt-0 sm:tracking-widest">
            <span className="sm:hidden">{shortLabel || label}</span>
            <span className="hidden sm:inline">{label}</span>
          </p>
        </div>
      </div>

      {sub && (
        <p className="mt-2 hidden truncate pl-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
          {sub}
        </p>
      )}
    </div>
  );
}

const BAR_CLASS =
  "relative mb-3 flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-blue-600 bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3.5 text-white shadow-md shadow-blue-700/25 transition sm:gap-4 sm:px-6 sm:py-4";

/* ============================================================
   ONE AREA: clickable bar + its four numbers
   ============================================================ */

function AreaOverview({ section }) {
  const Icon = section.area === AREAS.ASSEMBLY ? Cog : Factory;
  const href = AREA_LINKS[section.area] ?? "#";

  // "Stopped" = 15 to 60 minutes. Past 60 minutes a machine counts as Critical only.
  const stopped = section.stopped - section.critical;

  // Icon + name + status badge (same for the clickable and the plain bar)
  const barContent = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 sm:h-12 sm:w-12">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-lg font-extrabold sm:text-xl">
          {section.area}
        </p>

        <p className="truncate text-xs font-medium text-blue-100 sm:text-sm">
          {section.running}/{section.total} running
        </p>
      </div>

      {section.hasAlerts ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
          <AlertTriangle className="h-3 w-3" />
          {section.stopped} stopped
        </span>
      ) : (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold text-white">
          <CheckCircle2 className="h-3 w-3" />
          {section.isLoading ? "Checking" : "All running"}
        </span>
      )}
    </>
  );

  return (
    <section className="min-w-0">
      {/* AREA BAR: clickable only when something is stopped in this area */}
      {section.hasAlerts ? (
        <Link
          href={href}
          aria-label={`Open stopped ${section.area} machines`}
          className={`group hover:from-blue-800 hover:to-blue-700 hover:shadow-lg ${BAR_CLASS}`}
        >
          {barContent}

          <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-blue-100 sm:inline-flex">
            View stopped machines
          </span>

          <ChevronRight className="h-5 w-5 shrink-0 text-blue-100 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : (
        <div className={BAR_CLASS}>{barContent}</div>
      )}

      {/* AREA NUMBERS (one line) */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        <SummaryTile
          icon={Layers}
          label="Machines checked"
          shortLabel="Total"
          value={section.total}
          sub={`${section.area} machines`}
          tone="blue"
        />

        <SummaryTile
          icon={CheckCircle2}
          label="Running"
          value={section.running}
          sub={`Data within ${STOPPED_MINUTES} minutes`}
          tone="green"
        />

        <SummaryTile
          icon={AlertTriangle}
          label="Stopped"
          value={stopped}
          sub={`${STOPPED_MINUTES} to ${CRITICAL_MINUTES} minutes`}
          tone="amber"
        />

        <SummaryTile
          icon={ShieldAlert}
          label="Critical"
          value={section.critical}
          sub={`More than ${CRITICAL_MINUTES} minutes`}
          tone="red"
        />
      </div>
    </section>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function AlertsView() {
  const { sections, isRefreshing, refresh } = useAlertsViewModel();

  // Header pill: alerts across both areas
  const totalAlerts = sections.reduce((sum, item) => sum + item.stopped, 0);
  const hasAlerts = totalAlerts > 0;

  return (
    <DashboardLayout>
      <main className="alerts-dashboard min-h-screen min-w-0 overflow-x-hidden bg-gradient-to-b from-blue-50/80 via-slate-50 to-slate-50 p-3 pt-16 dark:from-blue-950/40 dark:via-slate-950 dark:to-slate-950 sm:p-6 sm:pt-16 lg:pt-6">
        <div className="mx-auto w-full max-w-[1800px] min-w-0">
          {/* HEADER */}
          <header className="relative mb-6 flex flex-col gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:mb-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-700 via-sky-400 to-blue-700" />

            <div className="flex min-w-0 items-center gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg sm:h-12 sm:w-12 ${
                  hasAlerts
                    ? "from-rose-500 to-rose-800 shadow-rose-700/30"
                    : "from-blue-500 to-blue-800 shadow-blue-700/30"
                }`}
              >
                <Layers className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>

              <div className="min-w-0">
                <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  Machine Alerts
                </h1>

                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                  Assembly and Moulding machines stopped for more than{" "}
                  {STOPPED_MINUTES} minutes
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-2.5">
              <div
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  hasAlerts
                    ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/10 dark:text-rose-300"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${
                      hasAlerts ? "bg-rose-500" : "bg-emerald-500"
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      hasAlerts ? "bg-rose-500" : "bg-emerald-500"
                    }`}
                  />
                </span>

                <span className="whitespace-nowrap">
                  {hasAlerts
                    ? `${totalAlerts} active alert${totalAlerts > 1 ? "s" : ""}`
                    : "No active alerts"}
                </span>
              </div>

              <button
                type="button"
                onClick={refresh}
                disabled={isRefreshing}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                />
                Refresh
              </button>
            </div>
          </header>

          {/* ASSEMBLY, then MOULDING: each is a clickable bar with its numbers */}
          <div className="space-y-8">
            {sections.map((section) => (
              <AreaOverview key={section.area} section={section} />
            ))}
          </div>

          <footer className="mt-8 border-t border-slate-200 py-4 text-center text-xs font-medium text-slate-400 dark:border-slate-800 dark:text-slate-500">
            ABHIJEET Smart Monitoring System
          </footer>
        </div>
      </main>
    </DashboardLayout>
  );
}