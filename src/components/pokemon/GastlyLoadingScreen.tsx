"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

const COLS = 8;
const ROWS = 5;
const DURATION_MS = 1150;
const DISSOLVE_MS = 320;

function getStatusText(progress: number): string {
  if (progress < 40) return "BOOTING...";
  if (progress < 85) return "MOUNTING...";
  return "READY";
}

export default function GastlyLoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [dissolving, setDissolving] = useState(false);
  const [progress, setProgress] = useState(0);

  // Deterministic pseudo-random stagger per tile so SSR/CSR stay consistent
  const tileDelays = useMemo(() => {
    const out: number[] = [];
    for (let i = 0; i < COLS * ROWS; i++) {
      const seed = ((i * 73 + 19) % (COLS * ROWS)) / (COLS * ROWS);
      out.push(Math.round(seed * 160));
    }
    return out;
  }, []);

  const triggerExit = useCallback(() => {
    setDissolving(true);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - startTime) / DURATION_MS) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setDissolving(true);
      }
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        clearInterval(interval);
        setDissolving(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!dissolving) return;
    const done = setTimeout(() => setLoading(false), DISSOLVE_MS);
    return () => clearTimeout(done);
  }, [dissolving]);

  if (!loading) return null;

  return (
    <aside
      aria-label="Loading Portfolio"
      aria-busy={!dissolving}
      role="status"
      onClick={triggerExit}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center select-none ${
        dissolving ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* Pixel dissolve tile backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        }}
      >
        {tileDelays.map((delay, idx) => (
          <div
            key={idx}
            className="bg-[#c5b6f2] will-change-transform"
            style={{
              opacity: dissolving ? 0 : 1,
              transform: dissolving ? "scale(0.05)" : "scale(1.01)",
              transition: `transform 180ms steps(3, end) ${delay}ms, opacity 180ms linear ${delay}ms`,
            }}
          />
        ))}
      </div>

      {/* Foreground loader content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center max-w-sm px-4"
        style={{
          opacity: dissolving ? 0 : 1,
          transform: dissolving ? "translateY(-8px)" : "translateY(0)",
          transition: "opacity 160ms ease-out, transform 160ms ease-out",
        }}
      >
        <div className="relative w-48 h-40 sm:w-60 sm:h-48 flex items-center justify-center">
          <Image
            src="/images/gastly_loader.gif"
            alt="Gastly loading animation"
            width={320}
            height={240}
            priority
            unoptimized
            className="object-contain w-full h-full pointer-events-none"
          />
        </div>

        <div className="w-56 sm:w-64 mt-2 space-y-2 font-mono">
          <div className="flex items-center justify-between text-[11px] text-[#2e2154] font-bold tracking-wider">
            <span>{getStatusText(progress)}</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="h-2 w-full bg-[#b29de0] rounded-sm p-0.5 border border-[#8f77c4] overflow-hidden">
            <div
              className="h-full bg-[#2e2154] rounded-sm transition-transform duration-75 origin-left"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerExit();
        }}
        className="absolute bottom-6 z-10 font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 rounded border border-[#2e2154]/40 bg-white/60 text-[#2e2154] hover:bg-white transition-colors"
        style={{
          opacity: dissolving ? 0 : 1,
          transition: "opacity 140ms ease-out",
        }}
      >
        skip [esc]
      </button>
    </aside>
  );
}
