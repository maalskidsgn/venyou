"use client";
import { useEffect, useRef } from "react";

// Großes Kreuz wie auf den Event-Flyern: riesig, nur teilweise im Bild (von der Kante angeschnitten).
// variant "white" = komplett weiß, "accent" = offizielles Gelb-Weiß-Kreuz.
// Bewegt sich beim Scrollen (Parallaxe) und leicht mit der Maus.
export default function BigCross({ variant = "white", className = "", scroll = 240, mouse = 36, still = false, alignTo }: {
  variant?: "white" | "accent"; className?: string; scroll?: number; mouse?: number; still?: boolean;
  alignTo?: string; // id einer Überschrift: das Kreuz steht mittig unter deren erster Zeile
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current; if (!el || !alignTo) return;
    const place = () => {
      const target = document.getElementById(alignTo); const box = el.offsetParent as HTMLElement | null;
      if (!target || !box) return;
      const range = document.createRange(); range.selectNodeContents(target);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0);
      if (!rects.length) return;
      const top = Math.min(...rects.map((r) => r.top));
      const line = rects.filter((r) => Math.abs(r.top - top) < 8);
      const center = (Math.min(...line.map((r) => r.left)) + Math.max(...line.map((r) => r.right))) / 2;
      // Mitte des sichtbaren V (obere Hälfte des Kreuzes) liegt bei 41,9 % der Breite
      el.style.left = `${center - box.getBoundingClientRect().left - el.offsetWidth * 0.419}px`;
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(document.body);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [alignTo]);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = 0, my = 0, cx = 0, cy = 0, sy = 0, raf = 0, visible = false;
    const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { rootMargin: "200px" });
    io.observe(el.parentElement ?? el);
    const tick = () => {
      if (visible) {
        const r = (el.parentElement ?? el).getBoundingClientRect();
        // -0.5 … 0.5, während der Bereich durchs Bild scrollt
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height))) ;
        cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06; sy += (p - sy) * 0.12;
        el.style.transform = `translate3d(${(cx * mouse).toFixed(1)}px, ${(sy * scroll + cy * mouse).toFixed(1)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [scroll, mouse, still]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute select-none will-change-transform ${className}`}>
      <img src={variant === "white" ? "/brand/cross-white-v.svg" : "/brand/cross-accent-v.svg"} alt=""
        className="block h-full w-auto max-w-none" draggable={false} />
    </div>
  );
}
