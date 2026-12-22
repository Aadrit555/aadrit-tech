"use client";

import { useState, MouseEvent } from "react";
import Image from "next/image";
import { Trophy, ExternalLink, Award } from "lucide-react";

const HEMLOCK = {
  title: "FOSS United JUST A HACKATHON",
  date: "2025",
  description:
    "Engineered Hemlock, a low-level C cryptographic media integrity system combining perceptual hashing, ECDSA signatures, and adversarial pixel perturbation to detect unauthorized modification and preserve media provenance.",
  prizeText: "FOSS United Foundation",
  link: "https://github.com/Aadrit555/Hemlock",
  imageUrl: "/images/just-a-hack.png",
};

const MANAK = {
  title: "National MANAK Inspire Award",
  date: "2024",
  description:
    "Conferred the prestigious National MANAK Inspire Award by the Department of Science and Technology, Government of India, recognizing original applied engineering innovation and problem-solving.",
  prizeText: "National Honor · Department of Science & Technology",
};

export default function AchievementsCarousel() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <section id="achievements" className="py-8 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-4 sm:mb-8 lowercase font-medium">
        achievements
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
        {/* Hemlock HoloCard */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          className="lg:col-span-3 relative rounded-2xl border border-zinc-800 bg-zinc-950 text-white overflow-hidden shadow-xl will-change-transform"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: tilt.active ? "transform 60ms linear" : "transform 350ms ease-out",
          }}
        >
          {/* Holographic foil overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: tilt.active ? 0.55 : 0.18,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(52,211,153,0.45), rgba(56,189,248,0.28) 28%, rgba(251,191,36,0.22) 52%, transparent 72%)`,
              mixBlendMode: "screen",
            }}
          />

          <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-700 p-1.5 flex items-center justify-center overflow-hidden">
                  <Image
                    src={HEMLOCK.imageUrl}
                    alt={HEMLOCK.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">
                    <Trophy className="w-3 h-3" />
                    Holo Card · Hackathon
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight mt-0.5">
                    {HEMLOCK.title}
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-400">{HEMLOCK.date}</span>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">{HEMLOCK.description}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800">
              <span className="text-xs font-mono text-emerald-400 font-semibold">
                {HEMLOCK.prizeText}
              </span>
              <a
                href={HEMLOCK.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-white hover:text-emerald-400 transition-colors"
              >
                <span>View Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* MANAK Award card */}
        <div className="lg:col-span-2 rounded-2xl border border-[var(--border)] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-6 flex flex-col justify-between gap-4 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-bold">
                <Award className="w-3.5 h-3.5" />
                National Award
              </span>
              <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">{MANAK.date}</span>
            </div>
            <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50 leading-snug mb-2">{MANAK.title}</h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{MANAK.description}</p>
          </div>
          <p className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 pt-3 border-t border-[var(--border)]">
            {MANAK.prizeText}
          </p>
        </div>
      </div>
    </section>
  );
}
