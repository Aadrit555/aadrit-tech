"use client";

import { useState, useRef, PointerEvent } from "react";
import { profile } from "@/data/portfolio";

/**
 * Draggable spring-physics CSS 3D Lanyard Badge (zero extra WebGL context).
 * Static under prefers-reduced-motion.
 */
export default function LanyardBadge() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const originRef = useRef({ x: 0, y: 0 });

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDragging(true);
    originRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const nx = Math.max(-90, Math.min(90, e.clientX - originRef.current.x));
    const ny = Math.max(-40, Math.min(80, e.clientY - originRef.current.y));
    setOffset({ x: nx, y: ny });
  };

  const onPointerUp = () => {
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  const tilt = offset.x * 0.22;

  return (
    <div className="flex flex-col items-center select-none">
      {/* Lanyard strap */}
      <div
        aria-hidden="true"
        className="w-1 h-10 bg-zinc-900 dark:bg-zinc-300 rounded-full origin-top"
        style={{
          transform: `rotate(${-offset.x * 0.3}deg)`,
          transition: dragging ? "none" : "transform 500ms cubic-bezier(0.22, 1.4, 0.36, 1)",
        }}
      />
      {/* Badge */}
      <div
        role="img"
        aria-label="Draggable Aadrit developer lanyard badge"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-56 rounded-xl border-2 border-zinc-900 dark:border-emerald-400/70 bg-white dark:bg-zinc-900 shadow-lg p-4 cursor-grab active:cursor-grabbing will-change-transform touch-none"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${tilt}deg)`,
          transition: dragging ? "none" : "transform 550ms cubic-bezier(0.22, 1.5, 0.36, 1)",
        }}
      >
        <div className="w-10 h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2">
          <span>ID // 001</span>
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            OPEN
          </span>
        </div>
        <div className="text-xl font-bold lowercase text-zinc-950 dark:text-zinc-50 leading-tight">
          {profile.name}
        </div>
        <div className="text-xs font-mono text-zinc-600 dark:text-zinc-300 mt-0.5">{profile.role}</div>
        <div className="mt-3 pt-2.5 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-600 dark:text-zinc-400">
          <span>SRM AP</span>
          <span>drag me</span>
        </div>
      </div>
    </div>
  );
}
