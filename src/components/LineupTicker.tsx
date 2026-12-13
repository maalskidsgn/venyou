"use client";
import { useEffect, useRef } from "react";
import { lineup2026 } from "@/lib/site";
import { T } from "./Locale";

const BASE_SPEED = 40; // px pro Sekunde, läuft von links nach rechts
const MAX_SPEED = 4000; // Obergrenze beim Anschubsen
const SETTLE = 1.6; // wie schnell es nach dem Anschubsen wieder aufs normale Tempo zurückfällt

// Line-up-Laufband: läuft von selbst langsam von links nach rechts.
// Mit Finger oder Maus kann man es ziehen und anschubsen (dreht dann schneller und wird langsam wieder normal).
// Namen pflegen: src/lib/site.ts (lineup2026).
export default function LineupTicker() {
  const half = [...lineup2026, ...lineup2026, ...lineup2026];
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current, box = wrap.current;
    if (!el || !box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = reduce ? 0 : BASE_SPEED;
    let x = 0, vel = base, last = performance.now(), raf = 0;
    let drag: { id: number; lastX: number; lastT: number; v: number } | null = null;

    const halfW = () => el.scrollWidth / 2;
    const render = () => {
      const w = halfW();
      if (!w) return;
      const pos = ((x % w) + w) % w;
      el.style.transform = `translate3d(${pos - w}px,0,0)`;
    };
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!drag) {
        vel += (base - vel) * (1 - Math.exp(-dt * SETTLE));
        x += vel * dt;
      }
      render();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      drag = { id: e.pointerId, lastX: e.clientX, lastT: performance.now(), v: 0 };
      try { box.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ }
      box.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const now = performance.now();
      const dx = e.clientX - drag.lastX, dtm = Math.max(1, now - drag.lastT);
      x += dx;
      drag.v = drag.v * 0.6 + (dx / dtm) * 1000 * 0.4; // geglättete Wischgeschwindigkeit
      drag.lastX = e.clientX; drag.lastT = now;
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      vel = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, drag.v));
      drag = null;
      box.style.cursor = "";
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // nur seitliches Wischen auf dem Trackpad
      e.preventDefault();
      vel = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, vel - e.deltaX * 25));
    };

    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("wheel", wheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      box.removeEventListener("wheel", wheel);
    };
  }, []);

  return (
    <section aria-labelledby="lineup-label" className="border-y border-line py-4 md:py-5">
      <h2 id="lineup-label" className="sr-only"><T k="lineup_2026" /></h2>
      <p className="sr-only">{lineup2026.join(", ")}</p>
      <div className="flex items-center gap-6 md:gap-10" aria-hidden="true">
        <span className="label shrink-0 pl-6 text-accent md:pl-12"><T k="lineup_2026" /></span>
        <div ref={wrap} data-lenis-prevent-wheel className="ticker-mask relative flex-1 cursor-grab select-none overflow-hidden"
          style={{ touchAction: "pan-y" }}>
          <div ref={track} className="flex w-max will-change-transform">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {half.map((name, i) => (
                  <li key={i} className="copy flex items-center whitespace-nowrap text-lg md:text-2xl">
                    <span className="px-5 md:px-8">{name}</span>
                    <span className="text-accent">·</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
