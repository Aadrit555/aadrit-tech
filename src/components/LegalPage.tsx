import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalPageProps {
  tag: string;
  title: string;
  lastModified: string;
  effectiveDate: string;
  crossLinkHref: string;
  crossLinkLabel: string;
  children: ReactNode;
}

export default function LegalPage({
  tag,
  title,
  lastModified,
  effectiveDate,
  crossLinkHref,
  crossLinkLabel,
  children,
}: LegalPageProps) {
  return (
    <div className="py-16 md:py-24 bg-white min-h-[calc(100vh-64px)] relative z-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-950 mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Workstation</span>
        </Link>

        {/* Document Header */}
        <div className="pb-6 border-b border-border-dim mb-8">
          <div className="text-xs font-mono text-[#f9452d] tracking-wider uppercase mb-1 font-semibold">
            [{tag}]
          </div>
          <h1 className="text-3xl sm:text-4xl font-normal tracking-tight text-zinc-950 font-sans">
            {title}
          </h1>
          <p className="text-xs font-mono text-zinc-500 mt-2">
            Last modified: {lastModified} | Effective Date: {effectiveDate}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans">
          {children}
        </div>

        {/* Bottom Legal Navigation */}
        <div className="mt-16 pt-8 border-t border-border-dim flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <Link
            href="/"
            className="text-zinc-600 hover:text-zinc-950 transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Workstation</span>
          </Link>

          <div className="flex items-center gap-4 text-zinc-600">
            <Link href={crossLinkHref} className="hover:text-zinc-950 transition-colors">
              {crossLinkLabel}
            </Link>
          </div>

          <div>(c) {new Date().getFullYear()} Aadrit. All rights reserved.</div>
        </div>
      </div>
    </div>
  );
}
