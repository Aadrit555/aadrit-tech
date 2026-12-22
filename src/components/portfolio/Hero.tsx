"use client";

import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { Mail, Volume2, VolumeX } from "lucide-react";
import { playSound, stopSound } from "@/lib/client";
import DecryptedText from "@/components/reactbits/DecryptedText";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

const FaultyTerminal = lazy(() => import("@/components/reactbits/FaultyTerminal"));

const ROLES = [
  "Machine Learning & Systems",
  "C & Low-Level Software",
  "PyTorch Models",
  "FOSS SRMAP Co-Lead",
  "MANAK Inspire Awardee",
];

const QUICK_LINKS: [string, string][] = [
  ["#projects", "view projects"],
  ["#skills", "skills"],
  ["#timeline", "timeline"],
  ["#services", "services"],
  ["#contact", "contact me"],
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [mounted, setMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setMounted(true);
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setFadeState("out");
      timeoutId = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setFadeState("in");
      }, 300);
    }, 3200);

    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
      stopSound(audioRef);
    };
  }, []);

  const toggleSound = () => {
    if (isPlayingAudio) {
      stopSound(audioRef);
      setIsPlayingAudio(false);
      return;
    }

    setIsPlayingAudio(true);
    playSound("/sounds/rayquaza_cry.mp3", 0.75, audioRef, () => setIsPlayingAudio(false));
  };

  return (
    <section
      id="hero"
      className="pt-24 sm:pt-32 pb-8 sm:pb-16 flex flex-col max-w-5xl mx-auto px-4 sm:px-6 relative z-10"
    >
      {mounted && (
        <Suspense fallback={null}>
          <FaultyTerminal />
        </Suspense>
      )}
      <div className="flex items-start relative z-10">
        <div className="w-full">
          {/* Main Title + Rotated "open to work." badge */}
          <div className="flex flex-col sm:flex-row sm:items-center">
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-semibold lowercase tracking-tight font-sans text-zinc-950 dark:text-zinc-50"
              style={{ lineHeight: 1.05 }}
            >
              <DecryptedText text="aadrit" />
            </h1>

            <a
              href="#contact"
              className="group self-start sm:rotate-[90deg] sm:ml-6 mt-3 sm:mt-0 bg-white dark:bg-zinc-900 px-3 py-1 text-xs border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 font-mono tracking-widest hover:shadow-sm transition-all duration-300 hover:scale-105 relative cursor-pointer"
              style={{ height: "fit-content" }}
            >
              <span className="inline-flex items-center gap-1.5 transition-all duration-300 group-hover:opacity-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                open to work.
              </span>
              <span className="absolute inset-0 flex items-center justify-center gap-1.5 transition-all duration-300 opacity-0 group-hover:opacity-100 font-bold text-emerald-600">
                <Mail className="w-3 h-3" />
                contact me
              </span>
            </a>
          </div>

          {/* Dynamic Cycling Role */}
          <div className="block text-base sm:text-lg mt-4 mb-3 font-medium lowercase">
            <span className="text-zinc-600 dark:text-zinc-400 font-mono text-xs mr-2 font-bold">
              {"//"}
            </span>
            <span
              className={`inline-block font-bold text-zinc-950 dark:text-zinc-50 transition-all duration-300 ${fadeState === "in"
                ? "opacity-100 translate-y-0 blur-none"
                : "opacity-0 -translate-y-1 blur-[2px]"
                }`}
            >
              {ROLES[roleIndex]}
            </span>
          </div>
        </div>
      </div>

      {/* Description Paragraph with Word-by-Word Scroll Reveal */}
      <div className="mt-4 sm:mt-8 text-base sm:text-[1.10rem] text-zinc-900 dark:text-zinc-100 font-sans leading-relaxed relative z-10">
        <ScrollReveal
          text="i build and ship lightweight machine learning systems in Python and systems software in C. computer science undergrad at SRM University AP, member at Next Tech Lab, and co-lead at FOSS SRMAP."
          className="mb-4 max-w-3xl font-medium"
        />
        <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded font-mono text-sm tracking-wide border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-medium inline-block">
          loves systems &amp; ml
        </span>
      </div>

      {/* Quick Jump Links with 45° Arrow Rotation and Hoenn Audio Pill */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-1 text-sm font-medium">
        {QUICK_LINKS.map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="hover:underline underline-offset-2 group text-zinc-900 dark:text-zinc-100 font-semibold flex items-center gap-1"
          >
            <span>{label}</span>
            <span className="inline-block group-hover:rotate-45 transition-transform duration-200 text-emerald-600 font-bold">
              ↑
            </span>
          </a>
        ))}

        {/* Sound Pill */}
        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-100 font-semibold hover:border-emerald-500 transition-all cursor-pointer ml-auto shadow-sm"
          title="Play Sound (Rayquaza Cry)"
        >
          {isPlayingAudio ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#f9452d] animate-pulse" />
              <span className="text-[11px] text-[#f9452d] font-bold">playing...</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11px]">sound</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
