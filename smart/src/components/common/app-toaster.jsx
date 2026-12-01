"use client";

/*
 * Path: src/components/common/app-toaster.jsx
 *
 * Added once in src/app/layout.js.
 * Shows toasts at the top of the screen (react-toastify) and holds the
 * small tick animation used by the login success toast.
 */

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TOAST_ANIMATIONS = `
@keyframes lt-pop {
  0%   { transform: scale(.6); opacity: 0; }
  70%  { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}
@keyframes lt-draw {
  to { stroke-dashoffset: 0; }
}

.lt-badge { animation: lt-pop .35s ease-out both; }
.lt-check { stroke-dasharray: 28; stroke-dashoffset: 28; animation: lt-draw .35s ease-out .2s forwards; }

/* Progress line: one blue gradient (the library default is a rainbow) */
.Toastify__progress-bar {
  height: 3px !important;
  background: linear-gradient(90deg, #2563eb, #08a4d4) !important;
}
.Toastify__progress-bar--bg {
  background: #dbeafe !important;
  opacity: 1 !important;
}

@media (prefers-reduced-motion: reduce) {
  .lt-badge { animation: none; }
  .lt-check { animation: none; stroke-dashoffset: 0; }
}
`;

export default function AppToaster() {
  return (
    <>
      <style>{TOAST_ANIMATIONS}</style>

      <ToastContainer
        position="top-center"
        autoClose={2000}
        limit={1}
        closeOnClick
        pauseOnFocusLoss={false}
        pauseOnHover={false}
        draggable={false}
        theme="light"
        style={{
          // Small toast, centred at the top of the screen
          top: "16px",
          left: 0,
          right: 0,
          margin: "0 auto",
          transform: "none",
          width: "min(330px, calc(100vw - 24px))",
          padding: 0,
          zIndex: 9999,
          "--toastify-toast-width": "100%",
          "--toastify-toast-min-height": "0px",
        }}
      />
    </>
  );
}