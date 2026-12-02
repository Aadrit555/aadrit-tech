"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FolderGit2,
  Cpu,
  History,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Terminal,
  Copy,
  Check,
  X,
  Volume2,
  Trophy,
  Image as ImageIcon,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { useCopyFeedback } from "@/lib/client";

interface CommandDef {
  id: string;
  label: string;
  category: "Navigation" | "Actions" | "External";
  icon: React.ReactNode;
  navTarget?: string;
  route?: string;
  externalUrl?: string;
  actionType?: "copy-email" | "cry";
}

const COMMAND_ITEMS: CommandDef[] = [
  {
    id: "nav-projects",
    label: "Go to Projects",
    category: "Navigation",
    icon: <FolderGit2 className="w-4 h-4 text-emerald-600" />,
    navTarget: "projects",
  },
  {
    id: "nav-github",
    label: "Go to GitHub Activity",
    category: "Navigation",
    icon: <Github className="w-4 h-4 text-zinc-700" />,
    navTarget: "github",
  },
  {
    id: "nav-achievements",
    label: "Go to Achievements",
    category: "Navigation",
    icon: <Trophy className="w-4 h-4 text-amber-500" />,
    navTarget: "achievements",
  },
  {
    id: "nav-skills",
    label: "Go to Skills",
    category: "Navigation",
    icon: <Cpu className="w-4 h-4 text-cyan-600" />,
    navTarget: "skills",
  },
  {
    id: "nav-volunteering",
    label: "Go to Volunteering / Lab",
    category: "Navigation",
    icon: <Briefcase className="w-4 h-4 text-emerald-600" />,
    navTarget: "volunteering",
  },
  {
    id: "nav-timeline",
    label: "Go to Timeline",
    category: "Navigation",
    icon: <History className="w-4 h-4 text-purple-600" />,
    navTarget: "timeline",
  },
  {
    id: "nav-services",
    label: "Go to Services & Collab",
    category: "Navigation",
    icon: <Briefcase className="w-4 h-4 text-blue-600" />,
    navTarget: "services",
  },
  {
    id: "nav-contact",
    label: "Go to Contact",
    category: "Navigation",
    icon: <Mail className="w-4 h-4 text-[#f9452d]" />,
    navTarget: "contact",
  },
  {
    id: "nav-terminal",
    label: "Open Terminal Console",
    category: "Navigation",
    icon: <Terminal className="w-4 h-4 text-emerald-500" />,
    navTarget: "terminal",
  },
  {
    id: "nav-gallery",
    label: "Open Gallery",
    category: "Navigation",
    icon: <ImageIcon className="w-4 h-4 text-emerald-500" />,
    route: "/gallery",
  },
  {
    id: "act-copy-email",
    label: "Copy Email Address",
    category: "Actions",
    icon: <Copy className="w-4 h-4 text-zinc-500" />,
    actionType: "copy-email",
  },
  {
    id: "act-rayquaza-sound",
    label: "Play Rayquaza Dex Cry",
    category: "Actions",
    icon: <Volume2 className="w-4 h-4 text-emerald-600" />,
    actionType: "cry",
  },
  {
    id: "ext-github",
    label: "Open GitHub (Aadrit555)",
    category: "External",
    icon: <Github className="w-4 h-4 text-zinc-800" />,
    externalUrl: profile.contact.github,
  },
  {
    id: "ext-linkedin",
    label: "Open LinkedIn (Aadrit)",
    category: "External",
    icon: <Linkedin className="w-4 h-4 text-[#0077b5]" />,
    externalUrl: profile.contact.linkedin,
  },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerCry?: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onTriggerCry,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { copied, copy } = useCopyFeedback();

  const copyEmail = useCallback(() => {
    void copy(profile.contact.email);
  }, [copy]);

  const navigateTo = useCallback(
    (id: string) => {
      onClose();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${id}`);
      }
    },
    [onClose, router]
  );

  const runCommand = useCallback(
    (item: CommandDef) => {
      if (item.navTarget) {
        navigateTo(item.navTarget);
      } else if (item.route) {
        onClose();
        router.push(item.route);
      } else if (item.actionType === "copy-email") {
        copyEmail();
      } else if (item.actionType === "cry") {
        onTriggerCry?.();
        onClose();
      } else if (item.externalUrl) {
        window.open(item.externalUrl, "_blank", "noopener,noreferrer");
        onClose();
      }
    },
    [navigateTo, copyEmail, onTriggerCry, onClose, router]
  );

  const filteredItems = useMemo(() => {
    const q = query.toLowerCase();
    return COMMAND_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev <= 0 ? filteredItems.length - 1 : prev - 1
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          runCommand(filteredItems[selectedIndex]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, runCommand, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-[var(--background)] border border-[var(--border)] rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--muted)] flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or jump to section..."
            aria-label="Search commands"
            autoFocus
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 rounded text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--muted)]">
              No matching commands found.
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const isSelected = index === selectedIndex;
              const isCopiedEmail = item.actionType === "copy-email" && copied;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runCommand(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-xs transition-colors ${isSelected
                      ? "bg-[var(--foreground)]/5 text-[var(--foreground)] font-medium"
                      : "text-[var(--foreground)]/80 hover:bg-[var(--foreground)]/5"
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex-shrink-0">
                      {isCopiedEmail ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        item.icon
                      )}
                    </span>
                    <span>
                      {isCopiedEmail ? "Email Copied to Clipboard!" : item.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--muted)] opacity-60">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-[var(--border)] bg-[var(--foreground)]/[0.02] flex items-center justify-between text-[11px] text-[var(--muted)] font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="text-[10px] text-emerald-600 font-bold">WORKSTATION // CMD</span>
        </div>
      </div>
    </div>
  );
}
