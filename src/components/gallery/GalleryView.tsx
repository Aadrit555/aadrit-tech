"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Film, Image as ImageIcon, Maximize2, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

interface GalleryViewProps {
  images: GalleryImage[];
}

const PLACEHOLDER_SLOTS = ["01", "02", "03"];

export default function GalleryView({ images }: GalleryViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const selectedItem = selectedIndex !== null ? images[selectedIndex] : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const stepItem = useCallback(
    (delta: number) => {
      if (images.length === 0) return;
      setSelectedIndex((prev) =>
        prev === null ? 0 : (prev + delta + images.length) % images.length
      );
    },
    [images.length]
  );

  useEffect(() => {
    setPrefersReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepItem(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepItem(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeModal, stepItem]);

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-24 px-4 sm:px-6 max-w-5xl mx-auto relative z-10 text-zinc-100">
      {/* Translucent top bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div className="inline-flex flex-col gap-2 bg-black/45 backdrop-blur-[3px] border border-white/15 rounded-xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.45)] max-w-xl">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>ARCHIVE // GALLERY</span>
            <span className="text-zinc-500">·</span>
            <span className="text-zinc-300">
              {String(images.length).padStart(2, "0")} FRAMES
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold lowercase tracking-tight text-white">
            gallery
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Snapshots, builds, events, and late-night frames under the constellations.
          </p>
        </div>

        <Link
          href="/"
          className="self-start sm:self-end inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/45 hover:bg-black/65 backdrop-blur-[3px] border border-white/15 hover:border-white/30 text-xs font-mono text-zinc-200 transition-all shadow-md"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-emerald-400" />
          <span>back_home</span>
        </Link>
      </div>

      {/* Translucent Black Masonry Grid */}
      {images.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
          {images.map((item, idx) => {
            const isVideo = item.kind === "video";
            const frameLabel = item.tag ?? `FRAME_${String(idx + 1).padStart(2, "0")}`;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open ${item.title ?? frameLabel} preview`}
                className="group break-inside-avoid mb-5 w-full text-left bg-black/45 hover:bg-black/60 backdrop-blur-[3px] border border-white/15 hover:border-emerald-400/50 rounded-xl p-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="relative w-full overflow-hidden rounded-lg bg-black/30">
                  {isVideo ? (
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      autoPlay={!prefersReducedMotion}
                      preload="metadata"
                      aria-label={item.alt}
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width ?? 1200}
                      height={item.height ?? 900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  {isVideo && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/65 border border-white/15 font-mono text-[10px] text-emerald-300">
                      <Film className="w-3 h-3" />
                      <span>CLIP</span>
                    </span>
                  )}
                  <span className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-black/60 border border-white/15 text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 px-1 text-[11px] font-mono text-zinc-400">
                  <span className="group-hover:text-emerald-300 transition-colors">
                    {frameLabel}
                  </span>
                  {item.title ? (
                    <span className="text-zinc-200 truncate">{item.title}</span>
                  ) : item.date ? (
                    <span>{item.date}</span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PLACEHOLDER_SLOTS.map((slot) => (
            <div
              key={slot}
              className="bg-black/40 backdrop-blur-[3px] border border-dashed border-white/20 rounded-xl p-5 flex flex-col justify-between aspect-[4/3] shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>SLOT_{slot}</span>
                <span className="text-emerald-400/80">READY</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 text-center my-auto">
                <div className="w-10 h-10 rounded-lg bg-black/50 border border-white/15 flex items-center justify-center">
                  <ImageIcon className="w-4 h-4 text-zinc-400" />
                </div>
                <p className="text-xs font-mono text-zinc-300">awaiting_frame_{slot}</p>
              </div>
              <div className="text-[10px] font-mono text-zinc-500">
                src/data/gallery.ts
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Translucent Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title ?? `Frame ${selectedIndex + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative w-full max-w-4xl bg-black/85 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-300 min-w-0">
                <span className="text-emerald-400 shrink-0">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
                <span className="text-zinc-600 shrink-0">|</span>
                <span className="text-white font-medium truncate">
                  {selectedItem.title ?? selectedItem.tag ?? selectedItem.id.toUpperCase()}
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close preview"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full h-[60vh] sm:h-[72vh] bg-black/50 flex items-center justify-center">
              {selectedItem.kind === "video" ? (
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-full p-2 sm:p-4 rounded-lg"
                />
              ) : (
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain p-2 sm:p-4"
                  priority
                />
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepItem(-1)}
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepItem(1)}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {(selectedItem.caption || selectedItem.alt || selectedItem.date) && (
              <div className="px-4 sm:px-5 py-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <p className="text-zinc-300">{selectedItem.caption ?? selectedItem.alt}</p>
                {selectedItem.date && (
                  <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                    {selectedItem.date}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
