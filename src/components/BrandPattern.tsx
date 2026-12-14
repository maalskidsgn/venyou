"use client";
import { useEffect, useRef } from "react";

// Grafisches Element aus dem Branding: die Kreuz-Kette (weiß mit gelbem "vy"), riesig und angeschnitten,
// so wie auf den Plakaten und im Pitch-Deck. Bewegt sich leicht mit der Maus und beim Scrollen.
// Datei: public/brand/pattern.svg (aus Uncolr: Venyou-Logo-RGBPattern_4C, für dunklen Hintergrund weiß).
export default function BrandPattern({ className = "", style, rotate = 0, strength = 18, lockX = false }: {
  className?: string; style?: React.CSSProperties; rotate?: number; strength?: number; lockX?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = 0, my = 0, cx = 0, cy = 0, raf = 0, visible = false;
    const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(el);
    const tick = () => {
      if (visible) {
        cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
        const r = el.getBoundingClientRect();
        const scroll = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1 … 1 beim Durchscrollen
        el.style.transform = `translate3d(${lockX ? 0 : (-cx * strength).toFixed(2)}px, ${(-cy * strength + scroll * strength * 3).toFixed(2)}px, 0) rotate(${rotate}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [rotate, strength, lockX]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute select-none will-change-transform ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      <img src="/brand/pattern.svg" alt="" className="grain block h-auto w-full" draggable={false} />
    </div>
  );
}
