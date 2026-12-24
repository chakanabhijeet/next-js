"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], select, label[for], [data-cursor="pointer"]';

const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

export default function CustomCursor() {
  const coreRef = useRef(null);
  const hudRef = useRef(null);
  const rippleRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [isHand, setIsHand] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouchOnly = window.matchMedia(
      "(hover: none) and (pointer: coarse)"
    ).matches;

    if (isTouchOnly) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let hudX = -100;
    let hudY = -100;
    let angle = 0;
    let isVisible = false;
    let isPointer = false;
    let isText = false;
    let isPressed = false;
    let rafId = 0;

    const updateCursor = () => {
      const core = coreRef.current;
      const hud = hudRef.current;
      if (!core || !hud) return;

      core.style.opacity = isVisible ? (isText ? "0.2" : "1") : "0";
      hud.style.opacity = isVisible ? (isText ? "0" : "1") : "0";

      const coreScale = isPressed ? 0.8 : isPointer ? 1.15 : 1;
      const hudScale = isPressed ? 0.82 : isPointer ? 1.45 : 1;

      core.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${coreScale})`;
      hud.style.transform = `translate3d(${hudX}px, ${hudY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${hudScale})`;

      if (isPointer) {
        hud.classList.add("text-blue-500", "dark:text-cyan-400");
        hud.classList.remove("text-slate-800/70", "dark:text-slate-200/75");
      } else {
        hud.classList.remove("text-blue-500", "dark:text-cyan-400");
        hud.classList.add("text-slate-800/70", "dark:text-slate-200/75");
      }
    };

    const animate = () => {
      hudX += (mouseX - hudX) * 0.2;
      hudY += (mouseY - hudY) * 0.2;
      angle = (angle + (isPointer ? 1.6 : 0.45)) % 360;
      updateCursor();
      rafId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        hudX = mouseX;
        hudY = mouseY;
        isVisible = true;
      }

      const target = e.target;
      if (target instanceof Element) {
        isText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
        const hasPointerClass =
          !isText &&
          (Boolean(target.closest(INTERACTIVE_SELECTOR)) ||
            window.getComputedStyle(target).cursor === "pointer");
        if (hasPointerClass !== isPointer) {
          isPointer = hasPointerClass;
          setIsHand(hasPointerClass);
        }
      } else {
        isText = false;
        if (isPointer) {
          isPointer = false;
          setIsHand(false);
        }
      }
    };

    const handleMouseDown = (e) => {
      isPressed = true;
      const ripple = rippleRef.current;
      if (ripple) {
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        ripple.classList.remove("animate-ping");
        // Force reflow so the pulse restarts on every click
        void ripple.offsetWidth;
        ripple.classList.add("animate-ping");
        ripple.style.opacity = "0.75";
        window.setTimeout(() => {
          if (ripple) ripple.style.opacity = "0";
        }, 350);
      }
    };

    const handleMouseUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    const handleMouseEnter = () => {
      isVisible = true;
    };

    document.documentElement.classList.add("custom-cursor-active");
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Click pulse ripple */}
      <div
        ref={rippleRef}
        className="fixed h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue-500/70 dark:border-cyan-400/70"
        style={{ opacity: 0, willChange: "transform, opacity" }}
      />

      {/* Rotating HUD reticle */}
      <div
        ref={hudRef}
        className="fixed left-0 top-0 text-slate-800/70 transition-[opacity,color] duration-150 dark:text-slate-200/75"
        style={{ opacity: 0, willChange: "transform, opacity" }}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Corner brackets */}
          <path
            d="M9 3H5C3.89543 3 3 3.89543 3 5V9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M25 3H29C30.1046 3 31 3.89543 31 5V9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M9 31H5C3.89543 31 3 30.1046 3 29V25"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M25 31H29C30.1046 31 31 30.1046 31 29V25"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Sharp futuristic pointer -> transforms into hand on clickable elements */}
      <div
        ref={coreRef}
        className="fixed left-0 top-0 text-slate-900 drop-shadow-[0_2px_6px_rgba(37,99,235,0.45)] transition-opacity duration-150 dark:text-white dark:drop-shadow-[0_2px_8px_rgba(34,211,238,0.55)]"
        style={{ opacity: 0, willChange: "transform, opacity" }}
      >
        {isHand ? (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-blue-600 dark:text-cyan-400"
          >
            <path
              d="M9 11.5V5.5C9 4.67157 9.67157 4 10.5 4C11.3284 4 12 4.67157 12 5.5V10.5M12 10.5V8.5C12 7.67157 12.6716 7 13.5 7C14.3284 7 15 7.67157 15 8.5V11M15 11V9.5C15 8.67157 15.6716 8 16.5 8C17.3284 8 18 8.67157 18 9.5V11.5M18 11.5V10.5C18 9.94772 18.4477 9.5 19 9.5C19.5523 9.5 20 9.94772 20 10.5V15.5C20 18.5376 17.5376 21 14.5 21H12.5C10.2909 21 8.5 19.2091 8.5 17V14.5L6.5 12.5C5.94772 11.9477 5.94772 11.0523 6.5 10.5C7.05228 9.94772 7.94772 9.94772 8.5 10.5L9 11.5Z"
              fill="currentColor"
              stroke="white"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 3L19.5 10.5L12.5 12.8L9.8 19.5L4 3Z"
              fill="currentColor"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
