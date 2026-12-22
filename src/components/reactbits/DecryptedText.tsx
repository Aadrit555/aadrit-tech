"use client";

import { useEffect, useState, useRef } from "react";

interface DecryptedTextProps {
  text: string;
  className?: string;
  characters?: string;
  speedMs?: number;
}

export default function DecryptedText({
  text,
  className = "",
  characters = "abcdefghijklmnopqrstuvwxyz0123456789#$%@",
  speedMs = 45,
}: DecryptedTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const runScramble = () => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }
    if (timerRef.current) clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = setInterval(() => {
      iteration += 0.45;
      const out = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < iteration) return text[idx];
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join("");
      setDisplay(out);
      if (iteration >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speedMs);
  };

  useEffect(() => {
    runScramble();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={runScramble}
      aria-label={text}
    >
      {display}
    </span>
  );
}
