"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { FONT_OPTIONS, useAppearanceStore } from "../store/appearance.store";

export function FontPicker() {
  const font = useAppearanceStore((state) => state.font);
  const setFont = useAppearanceStore((state) => state.setFont);

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // avoids a server/client mismatch on the selected font
  useEffect(() => setMounted(true), []);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeId = mounted ? font : "inter";
  const active =
    FONT_OPTIONS.find((option) => option.id === activeId) ?? FONT_OPTIONS[0];

  const handleSelect = (id) => {
    setFont(id);
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Interface font
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Choose the font used across the dashboard.
        </p>
      </div>

      <div ref={wrapperRef} className="relative w-full sm:w-auto">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((previous) => !previous)}
          className="flex h-10 w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-56 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-blue-500/60 dark:hover:bg-slate-800"
        >
          <span style={{ fontFamily: active.family }} className="truncate">
            {active.label}
          </span>

          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <ul
            role="listbox"
            aria-label="Interface font"
            className="absolute right-0 z-50 mt-2 max-h-72 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-xl sm:w-64 dark:border-slate-700 dark:bg-slate-900"
          >
            {FONT_OPTIONS.map((option) => {
              const isActive = option.id === activeId;

              return (
                <li key={option.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleSelect(option.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      style={{ fontFamily: option.family }}
                      className="truncate"
                    >
                      {option.label}
                    </span>

                    {isActive && (
                      <Check className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}