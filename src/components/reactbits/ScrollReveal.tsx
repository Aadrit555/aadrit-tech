"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollRevealProps {
  text: string;
  className?: string;
}

export default function ScrollReveal({ text, className = "" }: ScrollRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const words = el.querySelectorAll<HTMLSpanElement>(".sr-word");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.22, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.035,
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "bottom 58%",
            scrub: 0.4,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      {text.split(" ").map((word, idx) => (
        <span key={idx} className="sr-word inline-block mr-[0.28em] will-change-transform">
          {word}
        </span>
      ))}
    </p>
  );
}
