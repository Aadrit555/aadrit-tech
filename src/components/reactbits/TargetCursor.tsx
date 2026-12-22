"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Global desktop TargetCursor (corner reticle snapping smoothly to pointer).
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function TargetCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;
    setEnabled(true);

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let hovering = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target as HTMLElement | null;
      hovering = Boolean(target?.closest("a, button, [role='button'], input, textarea"));
    };

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      if (ref.current) {
        const scale = hovering ? 1.35 : 1;
        ref.current.style.transform = `translate3d(${cx - 14}px, ${cy - 14}px, 0) scale(${scale})`;
        ref.current.style.borderColor = hovering
          ? "rgba(16,185,129,0.95)"
          : document.documentElement.classList.contains("dark")
            ? "rgba(244,244,245,0.6)"
            : "rgba(9,9,11,0.55)";
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed top-0 left-0 w-7 h-7 rounded-sm border-2 pointer-events-none z-[60] will-change-transform transition-colors duration-150"
    >
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-emerald-600" />
    </div>
  );
}
