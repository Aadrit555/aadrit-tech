"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { playSound, stopSound } from "@/lib/client";
import CommandPalette from "./CommandPalette";

const NAV_LINKS = [
  { label: "home", href: "/#hero" },
  { label: "projects", href: "/#projects" },
  { label: "skills", href: "/#skills" },
  { label: "timeline", href: "/#timeline" },
  { label: "services", href: "/#services" },
  { label: "gallery", href: "/gallery" },
  { label: "contact", href: "/#contact" },
];

export default function Header() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pathname = usePathname();
  const isDarkHeader = pathname === "/gallery" || pathname === "/galllery";

  const headerContainerClass = isDarkHeader
    ? isScrolled
      ? "bg-black/75 border-white/15 shadow-lg"
      : "bg-black/35 border-white/10"
    : isScrolled
      ? "bg-white/80 border-[var(--border)] shadow-sm"
      : "bg-transparent border-transparent";
  const linkColorClass = isDarkHeader ? "text-zinc-100" : "text-[var(--foreground)]";
  const cueColorClass = isDarkHeader ? "text-zinc-300" : "text-[var(--muted)]";
  const cmdButtonClass = isDarkHeader
    ? "text-zinc-200 bg-black/50 hover:bg-black/70 border-white/20 hover:text-white hover:border-white/35"
    : "text-[var(--foreground)]/70 bg-[var(--background)] hover:bg-[var(--foreground)]/5 border-[var(--border)] hover:text-[var(--foreground)] hover:border-[var(--foreground)]/20";
  const cmdKbdClass = isDarkHeader
    ? "bg-white/10 border-white/15 text-zinc-300 group-hover:text-emerald-400 group-hover:bg-emerald-500/15 group-hover:border-emerald-400/40"
    : "bg-[var(--foreground)]/5 group-hover:bg-emerald-500/10 border-[var(--border)] text-[var(--foreground)]/60 group-hover:text-emerald-600 group-hover:border-emerald-500/30";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      stopSound(audioRef);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerCry = () => {
    playSound("/sounds/rayquaza_cry.mp3", 0.7, audioRef);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full flex justify-center px-4 py-3 backdrop-blur-md border-b transition-all duration-300 overflow-x-hidden ${headerContainerClass}`}
      >
        <div className="w-full max-w-5xl flex items-center justify-between px-2 sm:px-4">
          {/* Left Navigation */}
          <div className="flex-1 flex items-center">
            {/* Mobile Horizontal Scroll */}
            <div className="md:hidden flex items-center gap-3 overflow-x-auto py-1 text-xs">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`font-medium lowercase transition-colors whitespace-nowrap ${
                    pathname === item.href
                      ? "text-emerald-500 opacity-100"
                      : `${linkColorClass} opacity-75 hover:opacity-100`
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium lowercase">
              {/* Subtle Audio Status Indicator */}
              <button
                type="button"
                onClick={triggerCry}
                aria-label="Play audio cue"
                title="Audio Cue // Click to trigger"
                className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity cursor-pointer mr-1"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
                <span className={`font-mono text-[11px] ${cueColorClass}`}>cue</span>
              </button>

              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative group flex items-center ${
                    pathname === item.href
                      ? isDarkHeader
                        ? "text-emerald-400"
                        : "text-emerald-600"
                      : linkColorClass
                  }`}
                >
                  <span className="transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0 flex items-center gap-1.5">
                    {item.label}
                  </span>
                  <span className="absolute opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-emerald-500 font-bold">
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Controls: Command Palette Trigger & Social Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Command Palette Button */}
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md border transition-all duration-200 group ${cmdButtonClass}`}
              aria-label="Open command palette"
              title="Open command palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className={`hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 border rounded text-[10px] font-mono transition-all ${cmdKbdClass}`}>
                <span className="font-semibold">Ctrl</span>
                <span className="opacity-50">+</span>
                <span className="font-semibold">K</span>
              </div>
            </button>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`${linkColorClass} hover:text-emerald-500 transition-colors p-1`}
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`${linkColorClass} hover:text-emerald-500 transition-colors p-1`}
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email"
                className={`${linkColorClass} hover:text-[#f9452d] transition-colors p-1`}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Global Command Palette Modal */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onTriggerCry={triggerCry}
      />
    </>
  );
}
