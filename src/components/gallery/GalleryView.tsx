"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Maximize2, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

interface GalleryViewProps {
  images: GalleryImage[];
}

const PLACEHOLDER_SLOTS = ["01", "02", "03", "04"];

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
    <div className="min-h-screen w-full pt-20 sm:pt-24 pb-24 px-3 sm:px-6 lg:px-8 relative z-10 text-zinc-900">
      <h1 className="sr-only">Aadrit Photo Gallery</h1>

      {/* Full-Width Light Translucent Masonry Grid */}
      {images.length > 0 ? (
        <div className="w-full columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
          {images.map((item, idx) => {
            const isVideo = item.kind === "video";
            const frameLabel = item.tag ?? `FRAME_${String(idx + 1).padStart(2, "0")}`;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open ${item.title ?? frameLabel} preview`}
                className="group break-inside-avoid mb-4 w-full text-left bg-white/55 hover:bg-white/75 backdrop-blur-[3px] border border-white/65 hover:border-emerald-600/60 rounded-xl p-2 sm:p-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.16)] transition-all duration-300 flex flex-col gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="relative w-full overflow-hidden rounded-lg bg-white/30">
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
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  {isVideo && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/85 border border-zinc-200 font-mono text-[10px] text-emerald-700 shadow-sm">
                      <Film className="w-3 h-3" />
                      <span>CLIP</span>
                    </span>
                  )}
                  <span className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-white/85 border border-zinc-200 text-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 px-1 text-[11px] font-mono text-zinc-800">
                  <span className="font-medium group-hover:text-emerald-700 transition-colors">
                    {frameLabel}
                  </span>
                  {item.title ? (
                    <span className="text-zinc-950 truncate">{item.title}</span>
                  ) : item.date ? (
                    <span className="text-zinc-600">{item.date}</span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PLACEHOLDER_SLOTS.map((slot) => (
            <div
              key={slot}
              className="bg-white/55 backdrop-blur-[3px] border border-dashed border-zinc-900/20 rounded-xl p-5 flex flex-col justify-between aspect-[4/3] shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-700">
                <span>SLOT_{slot}</span>
                <span className="text-emerald-700">READY</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2 text-center my-auto">
                <div className="w-10 h-10 rounded-lg bg-white/75 border border-zinc-200 flex items-center justify-center">
                  <ImageIcon className="w-4 h-4 text-zinc-600" />
                </div>
                <p className="text-xs font-mono text-zinc-800">awaiting_frame_{slot}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Light Theme Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title ?? `Frame ${selectedIndex + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative w-full max-w-4xl bg-white/95 backdrop-blur-lg border border-zinc-200 rounded-2xl overflow-hidden shadow-2xl text-zinc-900">
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-zinc-200">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 min-w-0">
                <span className="text-emerald-600 font-semibold shrink-0">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
                <span className="text-zinc-300 shrink-0">|</span>
                <span className="text-zinc-950 font-medium truncate">
                  {selectedItem.title ?? selectedItem.tag ?? selectedItem.id.toUpperCase()}
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close preview"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full h-[60vh] sm:h-[72vh] bg-zinc-950/5 flex items-center justify-center">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 hover:bg-white border border-zinc-200 text-zinc-900 shadow-md transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepItem(1)}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/85 hover:bg-white border border-zinc-200 text-zinc-900 shadow-md transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {(selectedItem.caption || selectedItem.alt || selectedItem.date) && (
              <div className="px-4 sm:px-5 py-3 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <p className="text-zinc-700">{selectedItem.caption ?? selectedItem.alt}</p>
                {selectedItem.date && (
                  <span className="font-mono text-[11px] text-zinc-500 shrink-0">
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
