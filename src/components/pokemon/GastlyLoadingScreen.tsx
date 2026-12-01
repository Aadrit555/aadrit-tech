"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

function getStatusText(progress: number): string {
  if (progress < 25) return "INITIALIZING WORKSTATION...";
  if (progress < 55) return "LOADING SYSTEMS & ML MODELS...";
  if (progress < 85) return "MOUNTING DIAGNOSTICS...";
  if (progress < 100) return "CONFIGURING INTERFACE...";
  return "WORKSTATION READY";
}

export default function GastlyLoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Mandatory 4.5-second loading sequence (skipped when reduced motion requested)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false);
      return;
    }

    const startTime = Date.now();
    const duration = 4500; // 4.5s mandatory display duration
    let delayTimer: ReturnType<typeof setTimeout> | undefined;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    const updateInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(updateInterval);
        delayTimer = setTimeout(() => {
          setIsFading(true);
          fadeTimer = setTimeout(() => {
            setLoading(false);
          }, 500);
        }, 300);
      }
    }, 25);

    return () => {
      clearInterval(updateInterval);
      if (delayTimer) clearTimeout(delayTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, []);

  if (!loading) return null;

  const statusText = getStatusText(progress);

  return (
    <aside
      aria-label="Loading Portfolio"
      aria-busy={!isFading}
      role="status"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#c5b6f2] select-none transition-opacity duration-500 ease-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Telemetry Header */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 font-mono text-xs text-[#2e2154]">
        <span className="w-2 h-2 rounded-full bg-[#2e2154] animate-ping" />
        <span className="font-bold tracking-wider">AADRIT.SPACE // SYSTEM BOOT</span>
      </div>

      {/* Gastly Animation */}
      <div className="flex flex-col items-center justify-center max-w-sm px-4">
        <div className="relative w-64 h-52 sm:w-80 sm:h-64 flex items-center justify-center">
          <Image
            src="/images/gastly_loader.gif"
            alt="Gastly loading animation"
            width={400}
            height={300}
            priority
            unoptimized
            className="object-contain w-full h-full pointer-events-none"
          />
        </div>

        {/* Loading Readout & Progress Bar */}
        <div className="w-64 sm:w-80 mt-3 space-y-2 font-mono">
          {/* Status Label + Percentage */}
          <div className="flex items-center justify-between text-[11px] text-[#2e2154] font-bold tracking-wider">
            <span className="truncate">{statusText}</span>
            <span className="tabular-nums font-mono">{progress}%</span>
          </div>

          {/* Segmented Retro Progress Bar */}
          <div className="h-2 w-full bg-[#b29de0] rounded-sm p-0.5 border border-[#8f77c4] overflow-hidden">
            <div
              className="h-full bg-[#2e2154] rounded-sm transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Footer Metadata */}
          <div className="flex items-center justify-between text-[10px] text-[#4a377d] pt-0.5">
            <span>GASTLY // NO. 0092</span>
            <span className="hidden sm:inline">TYPE: GHOST / POISON</span>
            <span>SYSTEM v3.0</span>
          </div>
        </div>
      </div>

      {/* Bottom Status Prompt */}
      <div className="absolute bottom-6 sm:bottom-8 flex flex-col items-center gap-1 z-10 font-mono text-[11px] text-[#4a377d]">
        <span className="tracking-widest uppercase">
          {progress < 100 ? "Loading environment..." : "Entering..."}
        </span>
      </div>
    </aside>
  );
}
