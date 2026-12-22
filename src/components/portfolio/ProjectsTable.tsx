"use client";

import { useEffect, useRef } from "react";
import { Github, ExternalLink, AlertTriangle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";

const PROJECT_DATES: Record<string, { label: string; flag?: string }> = {
  slm: { label: "Jan 2026" },
  hemlock: {
    label: "Jan 2026",
    flag: "Date mismatch: award badge & timeline say 2025",
  },
  "primordial-void": { label: "Dec 2026" },
  superrag: { label: "Feb 2026" },
  "aadrit-tech": { label: "Sep 2026" },
  "tune-em": { label: "2026 (TODO: add month)", flag: "Missing month" },
  forkdpo: { label: "2026 (TODO: add month)", flag: "Missing month" },
  contextproof: { label: "2026 (TODO: add month)", flag: "Missing month" },
};

const ONE_LINE_DESC: Record<string, string> = {
  slm: "Small language model built from scratch in PyTorch with REINFORCE and self-attention.",
  hemlock: "C security tool using ECDSA signatures and perceptual hashing to detect image tampering.",
  "primordial-void":
    "Adversarial specification-compliance auditor for AI agents with Paper 26.3 3D overlays.",
  superrag: "FastAPI search pipeline combining vector similarity, knowledge graphs, and reranking.",
  "aadrit-tech": "Personal developer portfolio hosted at aadrit.space.",
  "tune-em": "Typed, uncertainty-aware decision runtime extracting decisions from LLM probabilities.",
  forkdpo: "Finds failed tool-calling agent decisions, tests cloned state, trains LoRA DPO adapters.",
  contextproof: "TODO: add one-line description (deployed at pascal.aadrit.space).",
};

export default function ProjectsTable() {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const cards = el.querySelectorAll<HTMLElement>(".stack-card");
    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.85,
          ease: "none",
          scrollTrigger: {
            trigger: cards[idx + 1],
            start: "top 72%",
            end: "top 24%",
            scrub: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-6 sm:mb-8 lowercase group flex items-center">
        <span className="group-hover:underline underline-offset-2 font-medium">projects</span>
        <span className="inline-block group-hover:rotate-45 transition-transform duration-200 ml-1 text-emerald-600">
          ↑
        </span>
      </h2>

      {/* Scroll Stack Cards (sticky CSS + GSAP depth; zero scroll-jacking) */}
      <div ref={stackRef} className="space-y-5">
        {projects.map((proj, idx) => {
          const dateInfo = PROJECT_DATES[proj.id] ?? { label: "TODO: date", flag: "Missing date" };
          const oneLine = ONE_LINE_DESC[proj.id] ?? "TODO: add one-line description.";

          return (
            <article
              key={proj.id}
              className="stack-card sticky rounded-xl border border-[var(--border)] bg-white/95 backdrop-blur-md p-5 sm:p-7 shadow-sm will-change-transform transition-shadow hover:shadow-md"
              style={{
                top: `${76 + Math.min(idx, 5) * 10}px`,
                zIndex: idx + 1,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 text-emerald-400 font-mono text-xs font-bold">
                    {proj.tmNumber}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-600 font-semibold">
                    {proj.category}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-600">
                  <span>{dateInfo.label}</span>
                  {dateInfo.flag && (
                    <span
                      title={dateInfo.flag}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-800 text-[10px]"
                    >
                      <AlertTriangle className="w-3 h-3" />
                      {dateInfo.flag}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 mb-1.5">
                {proj.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed mb-4">
                {oneLine}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono border border-zinc-200 bg-zinc-50 text-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-mono font-medium transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>live</span>
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-mono font-medium transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>github</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
