"use client";
import { useRef } from "react";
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
        <p className="copy text-base md:text-lg">{e.venue}</p>
        <p className="label mt-1 text-muted">{e.city}</p>
      </figcaption>
    </figure>
  );
}

// Venues: 2026 (bisherige Locations) und die Städte für 2027
const cities2027 = ["Cologne", "Vienna", "Münster", "Quakenbrück"];

function PriorVenues({ venues }: { venues: Venue[] }) {
  return (
    <div className="relative mt-20 md:mt-28">
      <Reveal><h3 className="headline text-5xl md:text-6xl"><T k="venues_head" /></h3></Reveal>
      <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <Reveal><p className="label text-accent">2026</p></Reveal>
          <ul className="mt-5 space-y-2 md:space-y-1">
            {venues.map((v) => (
              <li key={v.name} className="flex items-baseline gap-4">
                {/* Handy: kleines Foto in der Zeile */}
                <img src={v.photo} alt="" aria-hidden="true" loading="lazy" className="h-10 w-8 shrink-0 self-center object-cover md:hidden" />
                <span className="copy text-2xl md:text-4xl">{v.name}</span>
                <span className="label text-muted">{v.city}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <Reveal>
            <p className="label text-accent"><T k="venues_next" /></p>
            <ul className="mt-5 space-y-2 md:space-y-1">
              {cities2027.map((c) => <li key={c} className="copy text-2xl md:text-4xl">{c}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
