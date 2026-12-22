"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

const VERTEX = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uTint;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  float cols = floor(uResolution.x / 18.0);
  float rows = floor(uResolution.y / 18.0);
  vec2 grid = vec2(floor(uv.x * cols), floor(uv.y * rows));
  float t = floor(uTime * 5.0);
  float n = hash(grid + t * 0.17);
  float scan = 0.85 + 0.15 * sin(uv.y * uResolution.y * 0.45 + uTime * 2.0);
  float glitch = step(0.965, hash(vec2(grid.y, t))) * 0.35;
  float cell = step(0.62, n) * 0.22 + glitch;
  float vignette = smoothstep(0.95, 0.15, length((uv - 0.5) * vec2(1.2, 1.1)));
  vec3 color = uTint * (cell * scan * vignette);
  float alpha = clamp(cell * 0.52 * vignette, 0.0, 0.38);
  gl_FragColor = vec4(color, alpha);
}
`;

/**
 * Single lazy-loaded WebGL background for the Hero section.
 * Automatically pauses when off-screen, on touch devices, or under reduced motion.
 */
export default function FaultyTerminal() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (reduced || isTouch) return;

    let renderer: Renderer | null = null;
    try {
      renderer = new Renderer({ alpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 1.5) });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX,
      fragment: FRAGMENT,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uTint: { value: [0.06, 0.65, 0.45] },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!renderer || !container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };
    resize();
    window.addEventListener("resize", resize);

    let visible = true;
    let rafId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      if (!visible || !renderer) return;
      program.uniforms.uTime.value = (now - start) * 0.001;
      renderer.render({ scene: mesh });
      rafId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const next = Boolean(entry?.isIntersecting);
        if (next && !visible) {
          visible = true;
          rafId = requestAnimationFrame(loop);
        } else if (!next && visible) {
          visible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);
    rafId = requestAnimationFrame(loop);

    return () => {
      visible = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none opacity-80"
    />
  );
}
