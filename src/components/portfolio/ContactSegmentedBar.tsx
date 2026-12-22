"use client";

import { Github, Linkedin, Mail, MessageSquare, Check } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useCopyFeedback } from "@/lib/client";

const SEGMENT_CLASS =
  "group flex-1 flex items-center justify-center gap-2 py-4 px-3 border border-[var(--border)] -ml-px first:ml-0 hover:bg-[var(--foreground)]/5 transition-all duration-200 bg-[var(--card)]";

const SEGMENTS = [
  {
    key: "github",
    href: profile.contact.github,
    external: true,
    ariaLabel: "GitHub",
    label: "GitHub",
    iconClass: "text-[var(--foreground)]",
    icon: <Github className="w-5 h-5" />,
  },
  {
    key: "linkedin",
    href: profile.contact.linkedin,
    external: true,
    ariaLabel: "LinkedIn",
    label: "LinkedIn",
    iconClass: "text-[#0077b5]",
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    key: "email",
    ariaLabel: "Copy Email",
    label: "Email",
    iconClass: "text-[#f9452d]",
    icon: <Mail className="w-5 h-5" />,
  },
  {
    key: "message",
    href: "#message",
    external: false,
    ariaLabel: "Send Message",
    label: "Message",
    iconClass: "text-emerald-600",
    icon: <MessageSquare className="w-5 h-5" />,
  },
] as const;

export default function ContactSegmentedBar() {
  const { copied, copy } = useCopyFeedback();

  const copyEmail = () => {
    void copy(profile.contact.email);
  };

  return (
    <section id="contact" className="py-8 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <h2 className="py-3 sm:py-4 text-3xl sm:text-4xl mb-4 sm:mb-8 lowercase font-medium">
        connect
      </h2>

      {/* Joined Segmented Bar */}
      <div className="flex w-full overflow-hidden rounded-lg shadow-sm">
        {SEGMENTS.map((seg) => {
          const isEmailCopied = seg.key === "email" && copied;
          const content = (
            <>
              <span className={`group-hover:scale-110 transition-transform duration-200 ${seg.iconClass}`}>
                {isEmailCopied ? <Check className="w-5 h-5 text-emerald-600" /> : seg.icon}
              </span>
              <span className="text-xs sm:text-sm font-medium hidden sm:inline text-[var(--foreground)]">
                {isEmailCopied ? "Copied!" : seg.label}
              </span>
            </>
          );

          return "href" in seg ? (
            <a
              key={seg.key}
              href={seg.href}
              target={seg.external ? "_blank" : undefined}
              rel={seg.external ? "noopener noreferrer" : undefined}
              aria-label={seg.ariaLabel}
              className={SEGMENT_CLASS}
            >
              {content}
            </a>
          ) : (
            <button
              key={seg.key}
              type="button"
              onClick={copyEmail}
              aria-label={seg.ariaLabel}
              className={`${SEGMENT_CLASS} cursor-pointer`}
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}
