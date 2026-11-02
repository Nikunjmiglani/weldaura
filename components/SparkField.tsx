"use client";

import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
};

// A spark cools through the same colours steel goes through when it is tempered:
// white-hot, straw, bronze, violet, blue.
const HEAT: [number, number, number][] = [
  [255, 252, 244],
  [236, 208, 130],
  [214, 146, 78],
  [140, 98, 200],
  [58, 98, 220],
];

function heat(t: number): string {
  const c = Math.min(1, Math.max(0, t)) * (HEAT.length - 1);
  const i = Math.min(HEAT.length - 2, Math.floor(c));
  const f = c - i;
  const a = HEAT[i];
  const b = HEAT[i + 1];
  const r = Math.round(a[0] + (b[0] - a[0]) * f);
  const g = Math.round(a[1] + (b[1] - a[1]) * f);
  const bl = Math.round(a[2] + (b[2] - a[2]) * f);
  return `${r},${g},${bl}`;
}

const MAX_SPARKS = 420;

/**
 * Welding sparks. Move the pointer across the section to throw sparks off it;
 * press to send out a burst. A weld point also fires on its own every couple of seconds,
 * so touch screens and idle visitors still see it. Fills its parent element.
 */
export default function SparkField({
  origin = { x: 0.7, y: 0.65 },
  className = "",
}: {
  origin?: { x: number; y: number };
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let nextWeld = 900;
    let flash = 0;
    let lastX = -1;
    let lastY = -1;
    const sparks: Spark[] = [];

    const resize = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const emit = (x: number, y: number, count: number, dx: number, dy: number, speed: number, spread = 1.6) => {
      const base = Math.atan2(dy, dx);
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) return;
        const a = base + (Math.random() - 0.5) * spread;
        const v = speed * (0.4 + Math.random() * 0.9);
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 90 * Math.random(),
          age: 0,
          life: 0.6 + Math.random() * 0.95,
          size: 0.8 + Math.random() * 1.5,
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (lastX >= 0) {
        const dx = x - lastX;
        const dy = y - lastY;
        const d = Math.hypot(dx, dy);
        if (d > 2) {
          emit(x, y, Math.min(6, 1 + Math.floor(d / 8)), -dx / d, -dy / d, 170 + Math.min(d * 14, 420));
        }
      }
      lastX = x;
      lastY = y;
    };
    const onLeave = () => {
      lastX = -1;
      lastY = -1;
    };
    const onDown = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      emit(e.clientX - r.left, e.clientY - r.top, 36, 0, -1, 520, Math.PI * 2);
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        last = t;
        return;
      }
      const dt = Math.min(0.033, (t - last) / 1000 || 0.016);
      last = t;

      const ox = origin.x * w;
      const oy = origin.y * h;

      nextWeld -= dt * 1000;
      if (nextWeld <= 0) {
        emit(ox, oy, 14 + Math.floor(Math.random() * 14), (Math.random() - 0.5) * 1.4, -1, 300 + Math.random() * 260, 1.9);
        flash = 1;
        nextWeld = 1500 + Math.random() * 1900;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      if (flash > 0) {
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, 130);
        g.addColorStop(0, `rgba(255,250,235,${0.32 * flash})`);
        g.addColorStop(1, "rgba(255,250,235,0)");
        ctx.fillStyle = g;
        ctx.fillRect(ox - 130, oy - 130, 260, 260);
        flash = Math.max(0, flash - dt * 3.5);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) {
          sparks.splice(i, 1);
          continue;
        }
        s.vy += 900 * dt;
        s.vx *= 1 - 1.4 * dt;
        s.vy *= 1 - 0.6 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const k = s.age / s.life;
        ctx.strokeStyle = `rgba(${heat(k)},${(1 - k * k).toFixed(3)})`;
        ctx.lineWidth = s.size * (1 - k * 0.5);
        ctx.beginPath();
        ctx.moveTo(s.x - s.vx * 0.025, s.y - s.vy * 0.025);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [origin.x, origin.y]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
