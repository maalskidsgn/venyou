"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { T } from "./Locale";
import BrandPattern from "./BrandPattern";
import type { ArchiveEvent, Venue } from "@/lib/content";

// ARCHIVE: Plakate aller bisherigen Events (kippen leicht mit der Maus) + Prior Venues (Foto folgt dem Mauszeiger).
// Inhalte: src/lib/content.ts (archive, priorVenues)
export default function Archive({ events, venues }: { events: ArchiveEvent[]; venues: Venue[] }) {
  return (
    <section id="archive" aria-labelledby="archive-title" className="relative scroll-mt-20 overflow-hidden border-t border-line px-6 pb-24 md:px-12 md:pb-36">
      <div className="relative">
        {/* Plakate: Kreuz-Kette wie bei „Become a partner“: zwischen den Linien, Kreuzmitte genau an der rechten Kante */}
        <div className="relative -mx-6 overflow-hidden border-b border-line px-6 pb-24 pt-24 md:-mx-12 md:px-12 md:pb-32 md:pt-36">
        <BrandPattern className="-right-[30vw] top-1/2 -mt-[9.2vw] hidden w-[60vw] opacity-90 lg:block" rotate={90} strength={40} lockX />
        <div className="relative">
        <Reveal>
          <h2 id="archive-title" className="headline text-6xl text-accent md:text-8xl"><T k="archive_head" /></h2>
          <p className="copy mt-6 max-w-xl text-lg text-muted md:text-xl"><T k="archive_intro" /></p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-4 md:mt-20 md:grid-cols-4 md:gap-6 lg:max-w-[76%]">
          {events.map((e, i) => (
            <li key={e.poster}>
              <Reveal delay={i * 0.08}>
                <Poster e={e} />
              </Reveal>
            </li>
          ))}
        </ul>
        </div>
        </div>

        <PriorVenues venues={venues} />
      </div>
    </section>
  );
}

function Poster({ e }: { e: ArchiveEvent }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (ev: React.PointerEvent) => {
    const el = ref.current; if (!el || ev.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg) scale(1.02)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <figure>
      <div ref={ref} onPointerMove={onMove} onPointerLeave={reset}
        className="relative aspect-[4/5] overflow-hidden bg-white/5 transition-transform duration-500 ease-out will-change-transform">
        <img src={e.poster} alt={`Plakat ${e.title}, ${e.date}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
      <figcaption className="mt-4">
        <p className="label text-accent">{e.date}</p>
        <p className="copy mt-1 text-base md:text-lg">{e.venue}</p>
        <p className="label mt-1 text-muted">{e.city}</p>
      </figcaption>
    </figure>
  );
}

// 2027: Städte, in denen VENYOU sicher wieder bzw. neu aktiv ist (true = neu)
const nextCities: [string, boolean][] = [["Köln", true], ["Wien", false], ["Münster", false], ["Quakenbrück", false]];

function PriorVenues({ venues }: { venues: Venue[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Foto folgt dem Mauszeiger mit leichter Verzögerung (nur Desktop)
  useEffect(() => {
    const el = wrap.current, fl = float.current; if (!el || !fl) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
    const tick = () => { x += (tx - x) * 0.15; y += (ty - y) * 0.15; fl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div ref={wrap} className="relative mt-20 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-10" onPointerLeave={() => setActive(null)}>
      {/* Venues 2026: kleiner, ohne Trennlinien; beim Drüberfahren folgt ein Foto der Maus */}
      <div className="md:col-span-6">
        <Reveal><h3 className="label text-accent"><T k="venues_head" /></h3></Reveal>
        <ul className="mt-6 space-y-2 md:space-y-1">
          {venues.map((v, i) => (
            <li key={v.name} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="flex items-baseline gap-4">
              <img src={v.photo} alt="" aria-hidden="true" loading="lazy" className="h-10 w-8 shrink-0 self-center object-cover md:hidden" />
              <span className={`copy text-2xl transition duration-500 md:text-4xl ${active === null || active === i ? "text-fg" : "text-fg/25"}`}>{v.name}</span>
              <span className="label text-muted">{v.city}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2027: neue Städte */}
      <div className="md:col-span-5 md:col-start-8">
        <Reveal>
          <h3 className="label text-accent"><T k="venues_next" /></h3>
          <ul className="mt-6 space-y-2 md:space-y-1">
            {nextCities.map(([city, isNew]) => (
              <li key={city} className="flex items-baseline gap-4">
                <span className="copy text-2xl md:text-4xl">{city}</span>
                <span className={`label ${isNew ? "text-accent" : "text-muted"}`}><T k={isNew ? "tag_new" : "tag_back"} /></span>
              </li>
            ))}
          </ul>
          <p className="copy mt-6 max-w-md text-base text-muted md:text-lg"><T k="venues_next_text" /></p>
        </Reveal>
      </div>

      {/* schwebendes Foto (Desktop) */}
      <div ref={float} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
        {venues.map((v, i) => (
          <img key={v.name} src={v.photo} alt="" loading="lazy"
            className="absolute left-0 top-0 h-[300px] w-[240px] max-w-none object-cover transition duration-500"
            style={{ opacity: active === i ? 1 : 0, transform: `translate(-50%, -50%) scale(${active === i ? 1 : 0.9})` }} />
        ))}
      </div>
    </div>
  );
}
