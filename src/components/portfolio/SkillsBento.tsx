"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ROW_ONE = [
  "C (C99/C11)",
  "Embedded C",
  "Linux syscalls",
  "POSIX threads",
  "Makefiles",
  "GCC/Clang",
  "GDB",
  "Valgrind",
  "Memory management",
];

const ROW_TWO = [
  "Python",
  "PyTorch",
  "Policy Models",
  "ECDSA",
  "Perceptual Hash",
  "FastAPI",
  "TypeScript",
  "Next.js",
  "Docker",
  "Git & GitHub",
];

export default function SkillsBento() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!r1 || !r2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(r1, {
        xPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: "#skills",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.fromTo(
        r2,
        { xPercent: -22 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#skills",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="py-10 sm:py-16 w-full overflow-hidden relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-4 sm:mb-8 lowercase font-medium">
          skills
        </h2>
      </div>

      {/* Two opposing ScrollVelocity rows */}
      <div className="space-y-4">
        <div className="w-full overflow-hidden">
          <div ref={row1Ref} className="flex gap-3 whitespace-nowrap will-change-transform px-4">
            {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-[var(--border)] bg-white/95 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-mono text-xs sm:text-sm font-semibold shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div ref={row2Ref} className="flex gap-3 whitespace-nowrap will-change-transform px-4">
            {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-emerald-500/25 bg-zinc-950/90 text-emerald-300 font-mono text-xs sm:text-sm font-semibold shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
