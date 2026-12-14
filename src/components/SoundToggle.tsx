"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tracks } from "@/lib/site";
import IconSwap from "./IconSwap";

const VOLUME = 0.5;
const FADE_IN_MS = 3000;  // weiches Einblenden am Startpunkt
const FADE_OUT_S = 5;     // so viele Sekunden vor dem Endpunkt wird ausgeblendet
const ASKED = "venyou-sound-asked"; // pro Besuch (Tab) nur einmal fragen

// Lautstärke über Web Audio (GainNode), damit die Fades auch auf dem iPhone funktionieren
// (iOS Safari erlaubt kein el.volume). Fallback: el.volume.
type Vol = { set: (v: number) => void; ramp: (to: number, ms: number) => void };
const gains = new WeakMap<HTMLAudioElement, Vol>();
function vol(el: HTMLAudioElement): Vol {
  let v = gains.get(el);
  if (v) return v;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const g = ctx.createGain();
    ctx.createMediaElementSource(el).connect(g).connect(ctx.destination);
    el.volume = 1;
    const wake = () => { if (ctx.state === "suspended") ctx.resume(); };
    v = {
      set: (x) => { wake(); g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setValueAtTime(x, ctx.currentTime); },
      // läuft auf der Audio-Uhr, also auch weich, wenn der Tab im Hintergrund ist
      ramp: (to, ms) => {
        wake(); const now = ctx.currentTime;
        g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now);
        g.gain.linearRampToValueAtTime(to, now + ms / 1000);
      },
    };
  } catch {
    v = {
      set: (x) => { el.volume = x; },
      ramp: (to, ms) => {
        const from = el.volume, start = performance.now();
        const id = setInterval(() => {
          const p = Math.min(1, (performance.now() - start) / ms);
          el.volume = Math.max(0, Math.min(1, from + (to - from) * p));
          if (p >= 1) clearInterval(id);
        }, 50);
      },
    };
  }
  gains.set(el, v);
  return v;
}

function fade(el: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  vol(el).ramp(to, ms);
  if (done) setTimeout(done, ms);
}

// Musik: läuft NICHT automatisch. Beim Öffnen fragt ein kleines Fenster mittig im Hero
// „Some music while scrolling?“ → Sound on / No sound / X. Nur bei „Sound on“ startet der Track.
// Track + Ausschnitt (start/end in Sekunden): src/lib/site.ts → tracks. Am Ende weich aus, dann von vorne.
export default function SoundToggle() {
  const ref = useRef<HTMLAudioElement>(null);
  const looping = useRef(false);
  const want = useRef(false); // aktueller Wunsch (gegen verspätete Pausen nach schnellem Umschalten)
  const [ask, setAsk] = useState(false);
  const [onTop, setOnTop] = useState(true);
  const [used, setUsed] = useState(false); // Musik wurde einmal eingeschaltet → kleiner Schalter bleibt
  const [on, setOn] = useState(false);
  const track = tracks[0];

  useEffect(() => {
    let answered = false;
    try { answered = sessionStorage.getItem(ASKED) === "1"; } catch {}
    if (answered) return;
    const id = setTimeout(() => setAsk(true), 1200);
    const onScroll = () => setOnTop(window.scrollY < window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(id); window.removeEventListener("scroll", onScroll); };
  }, []);

  // Ausschnitt überwachen: kurz vor dem Ende ausblenden, dann zurück zum Start und wieder einblenden
  useEffect(() => {
    const el = ref.current; if (!el || !track) return;
    const start = track.start ?? 0;
    const onTime = () => {
      const end = Math.min(track.end ?? el.duration, el.duration || Infinity);
      if (!looping.current && end && el.currentTime >= end - FADE_OUT_S) {
        looping.current = true;
        fade(el, 0, FADE_OUT_S * 1000, () => {
          el.currentTime = start;
          if (!el.paused && want.current) fade(el, VOLUME, FADE_IN_MS);
          looping.current = false;
        });
      }
    };
    el.addEventListener("timeupdate", onTime);
    return () => el.removeEventListener("timeupdate", onTime);
  }, [track]);

  if (!track) return null;

  const close = () => { setAsk(false); try { sessionStorage.setItem(ASKED, "1"); } catch {} };

  const play = () => {
    const el = ref.current!;
    if (el.currentTime < (track.start ?? 0)) el.currentTime = track.start ?? 0;
    want.current = true;
    vol(el).set(0);
    el.play().then(() => { setOn(true); setUsed(true); fade(el, VOLUME, FADE_IN_MS); }).catch(() => {});
  };
  const stop = () => { const el = ref.current!; want.current = false; fade(el, 0, 1200, () => { if (!want.current) el.pause(); }); setOn(false); };

  return (
    <>
      <audio ref={ref} src={track.src} preload="none" />

      {/* Abfrage mittig im Hero */}
      <AnimatePresence>
        {ask && onTop && (
          <div key="ask" className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center px-6">
          <motion.div role="dialog" aria-label="Some music while scrolling?"
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 10, filter: "blur(4px)" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="surface-2 pointer-events-auto relative w-full max-w-[22rem] border border-line-strong p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
            <button onClick={close} aria-label="Schließen" className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center text-muted transition hover:text-fg">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
            <p className="headline pr-8 text-2xl leading-tight">Some <span className="text-accent">music</span><br />while scrolling?</p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button onClick={() => { play(); close(); }} className="label bg-accent px-4 py-3 text-accent-ink transition hover:bg-fg">Sound on</button>
              <button onClick={close} className="label border border-line-strong px-4 py-3 text-fg transition hover:border-fg">No sound</button>
            </div>
          </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Kleiner Schalter erst, nachdem Musik eingeschaltet wurde (zum Pausieren/Weiterhören) */}
      {used && (
        <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          onClick={on ? stop : play} aria-label={on ? "Sound off" : "Sound on"}
          className="label fixed bottom-6 left-6 z-[55] flex items-center gap-3 text-fg mix-blend-difference md:bottom-8 md:left-12">
          <span className="flex h-4 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <motion.span key={i} className="w-[2px] bg-current"
                animate={on ? { height: ["30%", "100%", "40%", "80%", "30%"] } : { height: "30%" }}
                transition={on ? { duration: 1.2 + i * 0.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.6 }} />
            ))}
          </span>
          <IconSwap k={on ? "on" : "off"}><span className="whitespace-nowrap">{on ? "Sound on" : "Sound off"}</span></IconSwap>
        </motion.button>
      )}
    </>
  );
}
