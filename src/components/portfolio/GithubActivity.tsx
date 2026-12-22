"use client";

import { useEffect, useState } from "react";
import { GitCommit, ArrowUpRight, GitBranch, FolderGit2 } from "lucide-react";
import { profile, projects } from "@/data/portfolio";

const CORE_REPOS = projects.slice(0, 4);

interface GithubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: { message: string; sha: string }[];
  };
}

export default function GithubActivity() {
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Aadrit555/events?per_page=5", {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setEvents(data.slice(0, 5));
        }
      })
      .catch(() => {
        // ignore abort/network error
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="py-8 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-4 sm:mb-6">
        <div>
          <h2 className="py-2 text-2xl sm:text-3xl font-medium tracking-tight lowercase flex items-center gap-2">
            <span>github activity</span>
            <span className="text-xs font-mono text-[var(--muted)]">@Aadrit555</span>
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Live contribution graph and real commit stream directly from GitHub.
          </p>
        </div>

        <a
          href={profile.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 hover:underline underline-offset-2 mt-2 sm:mt-0"
        >
          <span>view {profile.contact.github.replace(/^https?:\/\//, "")}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Contribution Calendar Card */}
      <div className="p-4 sm:p-6 border border-[var(--border)] rounded-xl bg-[var(--card)] space-y-6 shadow-sm">
        <div className="flex items-center justify-between text-xs text-[var(--muted)] font-mono">
          <div className="flex items-center gap-2">
            <GitCommit className="w-3.5 h-3.5 text-emerald-600" />
            <span>Official Contribution Graph</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] text-zinc-600 dark:text-zinc-300 font-bold">16 Public Repos</span>
          </div>
        </div>

        {/* Real GitHub Contribution Heatmap SVG from ghchart API */}
        <div className="overflow-x-auto pb-2 flex justify-center">
          <div className="min-w-[660px] p-2 bg-white dark:bg-zinc-900 rounded-lg border border-[var(--border)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ghchart.rshah.org/059669/Aadrit555"
              alt="Aadrit555's Real GitHub Contributions"
              className="w-full h-auto dark:invert dark:hue-rotate-180 dark:brightness-95"
              loading="lazy"
            />
          </div>
        </div>

        {/* Real Live Recent Commits & Repositories */}
        <div className="pt-4 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Recent Activity Stream */}
          <div className="space-y-2.5">
            <div className="text-xs font-mono text-[var(--muted)] uppercase font-bold flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-emerald-600" />
              <span>Recent Public Activity</span>
            </div>

            {loading ? (
              <div className="text-xs text-[var(--muted)] font-mono py-2">
                Fetching latest commits from GitHub...
              </div>
            ) : events.length === 0 ? (
              <div className="text-xs text-[var(--muted)] font-mono py-2">
                Active pushed commits across aadrit-tech, DidSomethinSLM, and primordial-void.
              </div>
            ) : (
              <div className="space-y-2">
                {events.map((ev) => {
                  const date = new Date(ev.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                  const commitMsg =
                    ev.payload?.commits?.[0]?.message?.split("\n")[0] ||
                    `${ev.type.replace("Event", "")} on ${ev.repo.name.split("/")[1] || ev.repo.name}`;

                  return (
                    <div
                      key={ev.id}
                      className="p-2.5 rounded-md bg-[var(--foreground)]/[0.02] border border-[var(--border)] flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-mono text-[11px] font-bold text-emerald-600 truncate">
                          {ev.repo.name}
                        </div>
                        <div className="text-[var(--foreground)] truncate max-w-xs">
                          {commitMsg}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-[var(--muted)] whitespace-nowrap">
                        {date}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Featured Real Repos */}
          <div className="space-y-2.5">
            <div className="text-xs font-mono text-[var(--muted)] uppercase font-bold flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5 text-cyan-600" />
              <span>Core Repositories</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CORE_REPOS.map((r) => (
                <a
                  key={r.id}
                  href={r.githubUrl ?? profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-md border border-[var(--border)] bg-[var(--card)] hover:border-emerald-500/40 transition-colors group block"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-xs text-[var(--foreground)] group-hover:text-emerald-600 transition-colors">
                      {r.title}
                    </span>
                    <ArrowUpRight className="w-3 h-3 text-[var(--muted)] group-hover:text-emerald-600 transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 block mt-1">
                    {r.tags[0]}
                  </span>
                  <p className="text-[11px] text-[var(--muted)] line-clamp-2 mt-1">
                    {r.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
