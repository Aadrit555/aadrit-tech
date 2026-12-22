"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-driven sky wash shifting from day -> sunset -> night.
 * Uses subtle translucent tint behind frosted cards so text stays crisp at every scroll position.
 */
export default function ScrollSkyOverlay() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.max(0, Math.min(1, window.scrollY / max)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Day (0.0) -> Sunset (0.5) -> Night (1.0)
  const dayOpacity = Math.max(0, 1 - progress * 2);
  const sunsetOpacity = progress < 0.5 ? progress * 2 : (1 - progress) * 2;
  const nightOpacity = Math.max(0, (progress - 0.5) * 2);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[1]">
      <div
        className="absolute inset-0 transition-opacity duration-150"
        style={{
          opacity: dayOpacity * 0.25,
          background: "linear-gradient(180deg, rgba(224,242,254,0.65) 0%, rgba(255,255,255,0.2) 100%)",
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-150"
        style={{
          opacity: sunsetOpacity * 0.36,
          background: "linear-gradient(180deg, rgba(251,146,60,0.45) 0%, rgba(244,63,94,0.25) 55%, rgba(254,243,199,0.2) 100%)",
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-150"
        style={{
          opacity: nightOpacity * 0.42,
          background: "linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(30,27,75,0.55) 60%, rgba(15,23,42,0.45) 100%)",
        }}
      />
    </div>
  );
}
