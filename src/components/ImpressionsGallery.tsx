"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import type { Chapter, Media } from "@/lib/content";
import MediaSlider from "./MediaSlider";
import { useEdgeFade } from "@/lib/useEdgeFade";

const ease = [0.22, 1, 0.36, 1] as const;
const GAP = 8;

// Impressions: Kapitel-Tabs (Fotos im gleichen Look, Videos getrennt als "Reels").
// Desktop: Akkordeon – das Bild unter der Maus klappt auf, die anderen werden zu dunklen Streifen. Klick = Vollbild.
// Handy: dieselben Kapitel als Wisch-Slider.
export default function ImpressionsGallery({ chapters }: { chapters: Chapter[] }) {
  const [ci, setCi] = useState(0);
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const chapter = chapters[ci];
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabsFade = useEdgeFade(tabsRef);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div>
      {/* Kapitel-Tabs */}
      <div ref={tabsRef} className={`no-scrollbar mb-10 flex gap-8 overflow-x-auto px-6 md:mb-14 md:gap-12 md:px-12 ${tabsFade}`} role="tablist" aria-label="Impressions">
        {chapters.map((c, i) => (
          <button key={c.id} role="tab" aria-selected={i === ci} onClick={() => setCi(i)}
            className={`group flex shrink-0 items-baseline gap-3 pb-2 transition duration-500 ${i === ci ? "text-fg" : "text-muted hover:text-fg"}`}>
            <span className={`label ${i === ci ? "text-accent" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="copy text-xl md:text-3xl">{c.label}</span>
            <span className="label opacity-60">{c.items.length}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={chapter.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.6, ease }}>
          {desktop === true && <Accordion items={chapter.items} onOpen={setLightbox} />}
          {desktop === false && <MediaSlider items={chapter.items} />}
        </motion.div>
      </AnimatePresence>

      {lightbox !== null && (
        <Lightbox items={chapter.items} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />
      )}
    </div>
  );
}

function Accordion({ items, onOpen }: { items: Media[]; onOpen: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(Math.min(1, items.length - 1));

  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Breite des aufgeklappten Bildes = sein echtes Seitenverhältnis (höchstens 60 % der Breite), Rest teilen sich die Streifen
  const a = items[active];
  const openW = size.h ? Math.min((size.h * a.w) / a.h, size.w * 0.6) : 0;
  const restW = items.length > 1 ? (size.w - openW - GAP * (items.length - 1)) / (items.length - 1) : 0;

  return (
    <div className="px-12">
    <div ref={box} className="h-gallery flex max-h-[820px] min-h-[480px]" style={{ gap: GAP }}>
      {items.map((m, i) => {
        const on = i === active;
        return (
          <button key={m.src} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => onOpen(i)}
            aria-label={`Bild ${i + 1} von ${items.length} groß ansehen`}
            className="relative h-full shrink-0 cursor-zoom-in overflow-hidden bg-white/5 outline-none focus-visible:ring-1 focus-visible:ring-accent"
            style={{ width: size.w ? (on ? openW : Math.max(restW, 6)) : undefined, flex: size.w ? undefined : 1,
              transition: "width 900ms cubic-bezier(0.22,1,0.36,1)" }}>
            {m.type === "video" ? (
              <AccordionVideo m={m} on={on} />
            ) : (
              <img src={m.src} alt="VENYOU Event" loading={i < 6 ? "eager" : "lazy"} decoding="async" draggable={false}
                className="absolute inset-0 h-full w-full object-cover transition duration-[900ms]"
                style={{ filter: on ? "none" : "grayscale(0.7) brightness(0.45)", transform: on ? "scale(1)" : "scale(1.08)" }} />
            )}
            <span className={`label absolute bottom-4 left-4 transition duration-700 ${on ? "opacity-100" : "opacity-0"}`}>
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </button>
        );
      })}
    </div>
    </div>
  );
}

function AccordionVideo({ m, on }: { m: Extract<Media, { type: "video" }>; on: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (on) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
  }, [on]);
  return (
    <video ref={ref} src={m.src} poster={m.poster} muted loop playsInline preload="none"
      className="absolute inset-0 h-full w-full object-cover transition duration-[900ms]"
      style={{ filter: on ? "none" : "grayscale(0.7) brightness(0.45)" }} />
  );
}

function Lightbox({ items, index, onIndex, onClose }: { items: Media[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const lenis = useLenis();
  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lenis?.start(); };
  }, [go, onClose, lenis]);

  const m = items[index];
  return (
    <div className="surface-2 fixed inset-0 z-[80] flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Bild im Vollbild" onClick={onClose}>
      <AnimatePresence mode="wait">
        <motion.div key={m.src} className="h-lightbox flex max-w-[88vw] items-center justify-center"
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
          onClick={(e) => e.stopPropagation()}>
          {m.type === "video" ? (
            <video src={m.src} poster={m.poster} autoPlay muted loop playsInline className="max-h-full max-w-full object-contain" />
          ) : (
            <img src={m.src} alt="VENYOU Event" className="max-h-full max-w-full object-contain" />
          )}
        </motion.div>
      </AnimatePresence>
      <span className="label absolute left-8 top-8 text-muted">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
      <button onClick={onClose} aria-label="Schließen" className="label absolute right-8 top-8 transition hover:text-accent">Close ✕</button>
      <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Vorheriges Bild"
        className="label absolute left-8 top-1/2 surface-1 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-line-strong transition hover:border-accent hover:text-accent">←</button>
      <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Nächstes Bild"
        className="label absolute right-8 top-1/2 surface-1 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-line-strong transition hover:border-accent hover:text-accent">→</button>
    </div>
  );
}
