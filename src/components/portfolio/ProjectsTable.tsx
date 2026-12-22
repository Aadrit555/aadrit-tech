"use client";

import { useEffect, useRef } from "react";
import { Github, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";

const PROJECT_DATES: Record<string, string> = {
  slm: "Jan 2026",
  hemlock: "2025",
  "primordial-void": "Dec 2026",
  superrag: "Feb 2026",
  "aadrit-tech": "Sep 2026",
  "tune-em": "2026",
  forkdpo: "2026",
  contextproof: "2026",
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
  contextproof: "Deployed at pascal.aadrit.space on Cloudflare Workers.",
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
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-6 sm:mb-8 lowercase group flex items-center text-[var(--foreground)]">
        <span className="group-hover:underline underline-offset-2 font-medium">projects</span>
        <span className="inline-block group-hover:rotate-45 transition-transform duration-200 ml-1 text-emerald-600 dark:text-emerald-400">
          ↑
        </span>
      </h2>

      <div ref={stackRef} className="space-y-5">
        {projects.map((proj, idx) => {
          const dateLabel = PROJECT_DATES[proj.id] ?? "2026";
          const oneLine = ONE_LINE_DESC[proj.id] ?? proj.description;

          return (
            <article
              key={proj.id}
              className="stack-card sticky rounded-xl border border-[var(--border)] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-5 sm:p-7 shadow-sm will-change-transform transition-shadow hover:shadow-md"
              style={{
                top: `${76 + Math.min(idx, 5) * 10}px`,
                zIndex: idx + 1,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 dark:bg-emerald-500 text-emerald-400 dark:text-zinc-950 font-mono text-xs font-bold">
                    {proj.tmNumber}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-semibold">
                    {proj.category}
                  </span>
                </div>

                <span className="text-xs font-mono text-zinc-600 dark:text-zinc-300">
                  {dateLabel}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50 mb-1.5">
                {proj.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                {oneLine}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-700 dark:bg-emerald-500 text-white dark:text-zinc-950 hover:bg-emerald-800 dark:hover:bg-emerald-400 text-xs font-mono font-semibold transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white text-xs font-mono font-semibold transition-colors"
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
