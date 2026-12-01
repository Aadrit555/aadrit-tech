import { useState, useRef, useEffect, useCallback, type MutableRefObject } from "react";

export function useCopyFeedback(durationMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), durationMs);
      } catch {
        // Clipboard API unavailable or permission denied
      }
    },
    [durationMs]
  );

  return { copied, copy };
}

export function stopSound(audioRef: MutableRefObject<HTMLAudioElement | null>) {
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current = null;
  }
}

export function playSound(
  src: string,
  volume: number,
  audioRef: MutableRefObject<HTMLAudioElement | null>,
  onReset?: () => void
) {
  try {
    stopSound(audioRef);
    const audio = new Audio(src);
    audio.volume = volume;
    audioRef.current = audio;

    const cleanup = () => {
      if (audioRef.current === audio) audioRef.current = null;
      onReset?.();
    };
    audio.onended = cleanup;
    audio.onerror = cleanup;
    audio.play().catch(cleanup);
  } catch {
    audioRef.current = null;
    onReset?.();
  }
}
