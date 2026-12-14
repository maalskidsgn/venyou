"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo, Cross } from "./Logo";
import { hero, heroDesktopPool, type HeroItem } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;
const PHOTO_MS = 6000; // so lange steht ein Foto, bevor weich gewechselt wird
const VIDEO_MS = 6000; // Länge des Hero-Clips (nur Handy)
const FADE_S = 1.6; // Dauer der Überblendung
const ZOOM_FROM = 1.15; // Startzoom der Fotos, zoomt langsam auf 1 heraus

// Hero (Inhalte: src/lib/content.ts → hero / heroDesktopPool)
// Desktop: Fotostreifen nebeneinander, das Foto unter der Maus wird fließend breit (Logo steht oben im Header).
// Handy: Videos + Fotos im Wechsel, ohne großes Logo (Logo steht im Header).
export default function Hero() {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [logo, setLogo] = useState(false);
  // Desktop: bei jedem Besuch neu gemischt, höchstens ein Foto mit Tanju
  const [desktopPhotos] = useState<string[]>(() => {
    const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    const pick = shuffle(heroDesktopPool.crowd).slice(0, 9);
    const t = heroDesktopPool.tanju[Math.floor(Math.random() * heroDesktopPool.tanju.length)];
    pick.splice(1 + Math.floor(Math.random() * 8), 0, t);
    return pick;
  });
  // Handy: Aftermovie und Atoukolu immer zuerst, in zufälliger Reihenfolge
  const [mobileItems] = useState<HeroItem[]>(() => {
    if (typeof window === "undefined" || Math.random() < 0.5) return hero;
    return [hero[1], hero[0], ...hero.slice(2)];
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="h-screen-safe relative overflow-hidden bg-bg" aria-label="VENYOU">
      <h1 className="sr-only">VENYOU – Driven by sound. Connected by people.</h1>
      {desktop === true && <MouseStrips photos={desktopPhotos} />}
      {desktop === false && (
        <>
          <Slideshow items={mobileItems} onItem={(it) => setLogo(!it.src.includes("aftermovie"))} />
          <div className="hero-shade pointer-events-none absolute inset-0" />
          {/* Logo mittig, nur während der anderen Clips/Fotos (das Aftermovie hat sein eigenes Logo).
              Größe wie im Aftermovie: Schriftzug = 36,9 % der Breite des bildschirmfüllend zugeschnittenen 9:16-Videos
              (die SVG hat Rand, der Schriftzug füllt 82,7 % davon → 44,6 %). */}
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center"
            initial={false} animate={{ opacity: logo ? 1 : 0 }} transition={{ duration: logo ? 1.6 : 0.6, ease }}>
            <Logo className="h-auto" style={{ width: "calc(0.446 * max(100vw, 56.25svh))" }} />
          </motion.div>
        </>
      )}
      <Cross variant="accent" className="pointer-events-none absolute bottom-10 right-6 z-10 h-10 w-auto md:right-12 md:h-12" />
    </section>
  );
}

// Fotostreifen wie bei Circo Loco: Breite folgt fließend der Maus. Ohne Maus wandert der Fokus langsam von selbst.
function MouseStrips({ photos }: { photos: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const items = [...el.children] as HTMLElement[];
    const imgs = items.map((it) => it.querySelector("img") as HTMLImageElement);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = items.length, SIGMA = 0.11, AMP = 7;
    let target = 0.5, cur = 0.5, hover = false, t0 = performance.now(), raf = 0;
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); target = (e.clientX - r.left) / r.width; hover = true; };
    const leave = () => { hover = false; };
    const tick = (t: number) => {
      if (!hover) target = 0.5 + 0.42 * Math.sin((t - t0) / 5200); // langsames Wandern ohne Maus
      cur += (target - cur) * (reduce ? 1 : 0.07);
      let max = 0; const w: number[] = [];
      for (let i = 0; i < n; i++) { const d = (i + 0.5) / n - cur; const v = 1 + AMP * Math.exp(-(d * d) / (2 * SIGMA * SIGMA)); w.push(v); max = Math.max(max, v); }
      for (let i = 0; i < n; i++) {
        items[i].style.flexGrow = w[i].toFixed(3);
        const k = (w[i] - 1) / (max - 1 || 1); // 0 = schmal, 1 = im Fokus
        imgs[i].style.filter = `grayscale(${(0.6 * (1 - k)).toFixed(2)}) brightness(${(0.35 + 0.65 * k).toFixed(2)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <motion.div ref={box} className="absolute inset-x-0 bottom-0 top-[72px] flex gap-[2px]"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }}>
      {photos.map((src, i) => (
        <div key={src} className="relative h-full min-w-0 overflow-hidden" style={{ flex: "1 1 0" }}>
          <img src={src} alt="" aria-hidden="true" loading={i < 5 ? "eager" : "lazy"} decoding="async" draggable={false}
            className="absolute inset-0 h-full w-full object-cover" />
        </div>
      ))}
    </motion.div>
  );
}

function Slideshow({ items, startDelay = 0, onItem }: { items: HeroItem[]; startDelay?: number; onItem?: (it: HeroItem) => void }) {
  const [i, setI] = useState(0);
  const item = items[i % items.length];
  useEffect(() => { onItem?.(item); }, [item]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (items.length < 2) return;
    // Nächstes Foto schon vorladen, damit die Überblendung nicht ins Leere geht
    const upcoming = items[(i + 1) % items.length];
    if (upcoming.type === "image") new Image().src = upcoming.src;
    else new Image().src = upcoming.poster; // Standbild des nächsten Videos vorladen
    // Fester Takt, damit es auch weiterläuft, wenn der Browser Autoplay blockiert
    const wait = (item.type === "video" ? item.ms ?? VIDEO_MS : PHOTO_MS) + (i === 0 ? startDelay : 0);
    const id = setTimeout(() => setI((cur) => cur + 1), wait);
    return () => clearTimeout(id);
  }, [i, items.length, item.type, startDelay]);

  return (
    <AnimatePresence initial={false}>
      <motion.div key={`${item.src}-${i}`} className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: FADE_S, ease }}>
        {item.type === "video" ? (
          <video src={item.src} poster={item.poster} autoPlay muted playsInline loop={items.length === 1}
            preload="auto" aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <motion.img src={item.src} alt="" aria-hidden="true" decoding="async"
            style={{ objectPosition: item.position ?? "50% 50%" }}
            initial={{ scale: ZOOM_FROM }} animate={{ scale: 1 }}
            transition={{ duration: (PHOTO_MS + (i === 0 ? startDelay : 0)) / 1000 + FADE_S, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0 h-full w-full object-cover" />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
