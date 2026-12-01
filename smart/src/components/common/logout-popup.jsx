"use client";

/*
 * Path: src/components/common/logout-popup.jsx
 *
 * Logout popup used on the Settings page:
 *   1. "Log out?"            Cancel / Yes, log out
 *   2. "Signing you out..."  spinner
 *   3. "Logout successful"   animated tick, then the real logout runs
 *
 * Usage:
 *   <LogoutPopup
 *     open={logoutOpen}
 *     name={displayName}
 *     onClose={() => setLogoutOpen(false)}
 *     onLoggedOut={() => { logout(); router.replace(ROUTES.LOGIN); }}
 *   />
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LogOut } from "lucide-react";

// "Signing you out..." first, then "Logout successful"
const SIGNING_MS = 800;
const SUCCESS_MS = 1600;

const SPARKLES = [
  { top: "-6px", left: "50%", color: "bg-cyan-300", delay: "0ms" },
  { top: "14%", left: "100%", color: "bg-blue-300", delay: "150ms" },
  { top: "78%", left: "100%", color: "bg-sky-300", delay: "300ms" },
  { top: "100%", left: "50%", color: "bg-cyan-300", delay: "450ms" },
  { top: "78%", left: "0%", color: "bg-blue-300", delay: "200ms" },
  { top: "14%", left: "0%", color: "bg-sky-300", delay: "350ms" },
];

export default function LogoutPopup({ open, name, onClose, onLoggedOut }) {
  const [step, setStep] = useState("confirm"); // confirm | signing | success
  const [tickIn, setTickIn] = useState(false);

  const onLoggedOutRef = useRef(onLoggedOut);
  onLoggedOutRef.current = onLoggedOut;

  // Every time the popup opens, start from the question
  useEffect(() => {
    if (open) {
      setStep("confirm");
      setTickIn(false);
    }
  }, [open]);

  // Esc closes the question (not while signing out)
  useEffect(() => {
    if (!open || step !== "confirm") return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, step, onClose]);

  // Start the tick + progress animation right after "success" is shown
  useEffect(() => {
    if (step !== "success") {
      setTickIn(false);
      return;
    }

    const timer = window.setTimeout(() => setTickIn(true), 40);

    return () => window.clearTimeout(timer);
  }, [step]);

  const confirmLogout = () => {
    setStep("signing");

    window.setTimeout(() => setStep("success"), SIGNING_MS);

    window.setTimeout(() => {
      onLoggedOutRef.current?.();
    }, SIGNING_MS + SUCCESS_MS);
  };

  if (!open || typeof document === "undefined") return null;

  const loggingOut = step === "signing" || step === "success";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-title"
    >
      {/* Dim layer (always) */}
      <div
        onClick={step === "confirm" ? onClose : undefined}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Blue gradient screen: fades in once the user confirms */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-br from-[#06194a] via-[#123b9e] to-[#087fca] transition-opacity duration-700 ${
          loggingOut ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] animate-pulse rounded-full bg-[#315dcc] opacity-60 blur-[110px]" />
        <div className="absolute -bottom-40 -right-32 h-[480px] w-[480px] animate-pulse rounded-full bg-[#18b9df] opacity-50 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <div className="relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-2xl shadow-blue-950/50 dark:border-slate-700 dark:bg-slate-900">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563eb] to-[#08a4d4]" />

        {step === "confirm" && (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <LogOut className="h-6 w-6" />
            </div>

            <h2
              id="logout-title"
              className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
            >
              Log out?
            </h2>

            <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Are you sure you want to log out of your account?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="h-11 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmLogout}
                className="h-11 rounded-xl bg-red-600 text-sm font-semibold text-white shadow-sm shadow-red-600/30 transition hover:bg-red-700"
              >
                Yes, log out
              </button>
            </div>
          </>
        )}

        {step === "signing" && (
          <>
            <div className="relative mx-auto h-14 w-14">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100 dark:border-slate-700" />
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#2563eb]" />
              <LogOut className="absolute inset-0 m-auto h-5 w-5 text-[#2563eb]" />
            </div>

            <h2
              id="logout-title"
              className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
            >
              Signing you out...
            </h2>

            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Please wait a moment
            </p>
          </>
        )}

        {step === "success" && (
          <>
            <div className="relative mx-auto h-14 w-14">
              <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/40" />

              {SPARKLES.map((dot, index) => (
                <span
                  key={index}
                  className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full ${dot.color}`}
                  style={{
                    top: dot.top,
                    left: dot.left,
                    animationDelay: dot.delay,
                  }}
                />
              ))}

              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#0891d1] shadow-lg shadow-blue-500/40"
                style={{
                  transform: tickIn ? "scale(1)" : "scale(0.4)",
                  opacity: tickIn ? 1 : 0,
                  transition:
                    "transform 500ms cubic-bezier(.34,1.56,.64,1), opacity 300ms ease-out",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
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

            <h2
              id="logout-title"
              className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
              style={{
                opacity: tickIn ? 1 : 0,
                transform: tickIn ? "none" : "translateY(6px)",
                transition:
                  "opacity 400ms ease-out 200ms, transform 400ms ease-out 200ms",
              }}
            >
              Logout successful
            </h2>

            <p
              className="mt-1.5 text-sm text-slate-500 dark:text-slate-400"
              style={{
                opacity: tickIn ? 1 : 0,
                transition: "opacity 400ms ease-out 350ms",
              }}
            >
              See you soon,{" "}
              <span className="font-semibold text-blue-700 dark:text-sky-300">
                {name || "User"}
              </span>
            </p>

            <p className="mt-3 text-[12px] font-medium text-slate-400 dark:text-slate-500">
              Redirecting to login...
            </p>

            <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-blue-100 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#08a4d4]"
                style={{
                  width: tickIn ? "100%" : "0%",
                  transition: `width ${SUCCESS_MS}ms linear`,
                }}
              />
              
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}