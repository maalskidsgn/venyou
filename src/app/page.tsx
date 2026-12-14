import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import LineupTicker from "@/components/LineupTicker";
import ImpressionsGallery from "@/components/ImpressionsGallery";
import Archive, { Venues } from "@/components/Archive";
import BigCross from "@/components/BigCross";
import SpotifyPlayer from "@/components/SpotifyPlayer";
import { socialPaths } from "@/components/SocialLinks";
import { T } from "@/components/Locale";
import { impressionChapters, archive, priorVenues } from "@/lib/content";
import { site } from "@/lib/site";

// Startseite als One-Pager:
// Hero · Vision · Events · Impressions · Behind the Decks · Venues · Community · Spotify · Contact (Become a partner) · (Footer im Layout)
// Texte: src/lib/i18n.ts · Links: src/lib/site.ts · Fotos/Videos: src/lib/content.ts
export default function Home() {
  const perks = [
    ["perk1_title", "perk1_text"],
    ["perk2_title", "perk2_text"],
    ["perk3_title", "perk3_text"],
  ] as const;

  return (
    <main>
      <Hero />

      {/* VISION */}
      <section id="vision" aria-labelledby="vision-title" className="scroll-mt-20 px-6 py-24 md:px-12 md:py-36">
        {/* Handy: Claim über dem Text · Desktop: Claim links, Text rechts daneben */}
        <div className="grid gap-12 md:grid-cols-12 md:items-end md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 id="vision-title" className="headline text-[13vw] md:text-[7vw]">
              Driven<br />by <span className="text-accent">sound</span>.<br />Connected<br />by <span className="text-accent">people</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="copy space-y-6 text-xl md:text-2xl">
              <p><T k="vision_p1" /></p>
              <p className="text-muted"><T k="vision_p2" /></p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EVENTS: Plakate */}
      <Archive events={archive} />

      {/* FOTOGALERIE */}
      <section id="impressions" aria-labelledby="gallery-title" className="scroll-mt-20 py-24 md:py-32">
        <h2 id="gallery-title" className="sr-only"><T k="gallery" /></h2>
        <ImpressionsGallery chapters={impressionChapters} />
      </section>

      {/* BEHIND THE DECKS: Line-up-Laufband */}
      <LineupTicker />

      {/* VENUES: 2026 + Städte 2027 */}
      <Venues venues={priorVenues} />

      {/* COMMUNITY */}
      <section id="community" aria-labelledby="community-title" className="relative scroll-mt-20 overflow-hidden border-t border-line px-6 py-24 md:px-12 md:py-36">
        {/* Kreuz steht still, mittig unter „Join the inner“; unten genau am Kreuzungspunkt angeschnitten, sodass nur das V zu sehen ist */}
        <BigCross variant="accent" still alignTo="community-title" className="-bottom-[35vh] left-0 hidden h-[70vh] md:block" />
        <div className="relative grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <h2 id="community-title" className="headline text-6xl md:text-8xl">
              <span className="text-accent">Join</span> the inner circle
            </h2>
            <p className="copy mt-8 max-w-md text-lg text-muted md:text-xl"><T k="community_intro" /></p>
          </Reveal>
          <div className="md:col-span-5 md:col-start-8">
            <ul className="border-t border-line">
              {perks.map(([title, text], i) => (
                <li key={title}>
                  <Reveal delay={i * 0.1}>
                    <div className="border-b border-line py-7">
                      <h3 className="copy text-2xl md:text-3xl"><T k={title} /></h3>
                      <p className="copy mt-2 text-muted"><T k={text} /></p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            {/* Drei gelbe Leisten: WhatsApp-Community, Newsletter, E-Mail (Icons weiß) */}
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-3">
                <a href={site.whatsappCommunity} target="_blank" rel="noreferrer" className="label flex w-full items-center gap-4 bg-accent px-8 py-5 text-accent-ink transition duration-500 hover:opacity-85">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d={socialPaths.whatsapp} /></svg>
                  <T k="community_cta" />
                </a>
                <a href={site.newsletterUrl} target="_blank" rel="noreferrer" className="label flex w-full items-center gap-4 bg-accent px-8 py-5 text-accent-ink transition duration-500 hover:opacity-85">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3.5" width="18" height="17" rx="1.5" />
                    <path d="M7 8.5h10M7 12h10M7 15.5h6" />
                  </svg>
                  <T k="newsletter_join" />
                </a>
                <a href={`mailto:${site.contactEmail}`} className="label flex w-full items-center gap-4 bg-accent px-8 py-5 text-accent-ink transition duration-500 hover:opacity-85">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
                    <path d="m3 6 9 7 9-7" />
                  </svg>
                  <T k="email_cta" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SPOTIFY */}
      <section aria-labelledby="playlist-title" className="border-t border-line px-6 py-24 md:px-12 md:py-36">
        {/* Desktop: Oberkante der Headline bündig mit der Oberkante des Players */}
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          <Reveal className="md:col-span-5">
            <h2 id="playlist-title" className="headline text-6xl md:-mt-[0.05em] md:text-7xl">
              <span className="text-accent">Sound</span> of VENYOU
            </h2>
            <p className="copy mt-8 max-w-md text-lg text-muted md:text-xl"><T k="playlist_text" /></p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
            <SpotifyPlayer />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
