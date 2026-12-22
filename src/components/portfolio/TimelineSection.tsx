"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface TimelineItem {
  role: string;
  organization: string;
  period: string;
  location: string;
}

// Chronological order (2024 -> 2026 - present)
const TIMELINE_ITEMS: TimelineItem[] = [
  {
    role: "National MANAK Inspire Awardee",
    organization: "DST, Govt. of India",
    period: "2024",
    location: "new delhi, india",
  },
  {
    role: "JUST A HACKATHON (Hemlock)",
    organization: "FOSS United Foundation",
    period: "2025",
    location: "india",
  },
  {
    role: "B.Tech in Computer Science & Engineering",
    organization: "SRM University AP",
    period: "2025 - 2029",
    location: "amaravati, ap",
  },
  {
    role: "Member & Systems/ML Researcher",
    organization: "Next Tech Lab AP",
    period: "nov 2025 - present",
    location: "amaravati, ap",
  },
  {
    role: "Co-Lead & Student Developer Mentor",
    organization: "FOSS SRMAP",
    period: "2026 - present",
    location: "amaravati, ap",
  },
];

/** Small original 8x8 pixel sprite (emerald/zinc explorer bot) */
function PixelSprite() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="drop-shadow-sm"
    >
      <rect x="2" y="0" width="4" height="1" fill="#09090b" />
      <rect x="1" y="1" width="6" height="3" fill="#10b981" />
      <rect x="2" y="2" width="1" height="1" fill="#09090b" />
      <rect x="5" y="2" width="1" height="1" fill="#09090b" />
      <rect x="2" y="4" width="4" height="2" fill="#09090b" />
      <rect x="3" y="4" width="2" height="1" fill="#34d399" />
      <rect x="2" y="6" width="1" height="2" fill="#047857" />
      <rect x="5" y="6" width="1" height="2" fill="#047857" />
    </svg>
  );
}

export default function TimelineSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    const sprite = spriteRef.current;
    if (!wrap || !line || !sprite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.3,
          },
        }
      );

      gsap.fromTo(
        sprite,
        { y: 0 },
        {
          y: () => Math.max(0, wrap.offsetHeight - 24),
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.3,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" className="py-8 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-6 sm:mb-8 lowercase font-medium">
        timeline
      </h2>

      <div ref={wrapRef} className="relative pl-9 sm:pl-11">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute left-3 top-2 bottom-2 w-0.5 bg-zinc-200 dark:bg-zinc-700 rounded-full"
        />
        {/* Scroll-drawn active line */}
        <div
          ref={lineRef}
          aria-hidden="true"
          className="absolute left-3 top-2 bottom-2 w-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full origin-top will-change-transform"
        />
        {/* Walking pixel sprite */}
        <div
          ref={spriteRef}
          aria-hidden="true"
          className="absolute left-[2px] top-0 z-10 will-change-transform"
        >
          <PixelSprite />
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm rounded-lg px-4">
          {TIMELINE_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-4 hover:bg-emerald-500/[0.04] transition-colors"
            >
              <div className="flex-1 min-w-0 flex flex-wrap items-baseline gap-1.5 text-sm sm:text-base">
                <span className="font-semibold text-zinc-950 dark:text-zinc-50">{item.role}</span>
                <span className="text-zinc-500 dark:text-zinc-400 font-mono text-xs font-bold">@</span>
                <span className="text-zinc-700 dark:text-zinc-200 font-medium">{item.organization}</span>
              </div>

              <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-mono font-medium sm:text-right whitespace-nowrap">
                <span>{item.period}</span>
                <span className="mx-1.5 opacity-50">·</span>
                <span className="text-zinc-600 dark:text-zinc-400">{item.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
