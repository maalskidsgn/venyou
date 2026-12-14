import Link from "next/link";
import Reveal from "./Reveal";
import { Cross } from "./Logo";
import SocialLinks from "./SocialLinks";
import { site } from "@/lib/site";
import { T } from "./Locale";
import BrandPattern from "./BrandPattern";

export default function Footer() {
  return (
    <footer className="px-6 pb-10 md:px-12">
      {/* CONTACT: E-Mail mittig, links Social Media (Instagram, WhatsApp), rechts Musik (Spotify, SoundCloud) */}
      <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20 border-t border-line">
        <h2 id="contact-title" className="sr-only"><T k="contact" /></h2>

        {/* WORK WITH US: Partner, Sponsoren, Brands, Locations → office@
            Das Kreuz-Muster bleibt zwischen den beiden Linien; die Kreuzmitte liegt genau an der rechten Kante. */}
        <div className="relative overflow-hidden border-b border-line pb-24 pt-20 md:pb-32 md:pt-28">
        <BrandPattern className="-right-[32vw] top-1/2 -mt-[9.8vw] hidden w-[64vw] opacity-90 md:block" rotate={-90} strength={40} lockX />
        <div className="relative grid gap-12 md:grid-cols-12 md:gap-10 lg:max-w-[78%]">
          <Reveal className="md:col-span-5">
            <h3 className="headline text-6xl md:text-7xl">
              <span className="text-accent">Become</span><br />a partner
            </h3>
            <p className="copy mt-8 max-w-md text-lg text-muted md:text-xl"><T k="work_intro" /></p>
            <a href={`mailto:${site.contactEmail}?subject=Partnership%20VENYOU`}
              className="label mt-10 inline-flex items-center gap-3 bg-accent px-6 py-4 text-accent-ink transition hover:bg-fg">
              <T k="work_head" /><span className="hidden md:inline">· {site.contactEmail}</span>
            </a>
          </Reveal>
          <ul className="grid gap-px self-end border-y border-line md:col-span-7">
            {([["work1_t", "work1_d"], ["work2_t", "work2_d"], ["work3_t", "work3_d"], ["work4_t", "work4_d"]] as const).map(([tk, dk], i) => (
              <li key={tk} className={i ? "border-t border-line" : ""}>
                <Reveal delay={i * 0.06}>
                  <div className="grid gap-2 py-6 md:grid-cols-[13rem_1fr] md:gap-8">
                    <p className="label text-accent"><T k={tk} /></p>
                    <p className="copy text-base text-fg/85 md:text-lg"><T k={dk} /></p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        </div>

        <div className="pt-16 md:pt-20" aria-hidden />
        <Reveal>
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-10">
            <SocialLinks only={["instagram", "whatsapp"]} size={26} className="hidden gap-8 md:flex" />
            <span className="hidden h-8 w-px bg-line md:block" aria-hidden />
            <a href={`mailto:${site.contactEmail}`} className="copy link-underline text-xl md:text-2xl">{site.contactEmail}</a>
            <span className="hidden h-8 w-px bg-line md:block" aria-hidden />
            <SocialLinks only={["spotify", "soundcloud"]} size={26} className="hidden gap-8 md:flex" />
            <SocialLinks size={28} className="gap-9 md:hidden" />
          </div>
        </Reveal>
      </section>

      {/* Klarwerk-Credit, dezent */}
      <Reveal delay={0.1}>
        <a href="https://klarwerk-digital.com" target="_blank" rel="noreferrer"
          className="group mt-20 flex flex-col gap-2 border-t border-line pt-8 md:flex-row md:items-baseline md:justify-between">
          <p className="label text-muted"><T k="kw_label" /> · <span className="text-fg transition duration-700 group-hover:text-accent">Klarwerk Digital</span></p>
          <p className="label text-muted"><T k="kw_copy" /></p>
        </a>
      </Reveal>

      {/* Ganz unten: Rechtliches und Copyright */}
      <div className="mt-14 flex flex-col items-center gap-6 text-center">
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href={site.whatsappCommunity} target="_blank" rel="noreferrer" className="label link-underline text-muted transition hover:text-fg"><T k="footer_community" /></a>
          <Link href="/impressum" className="label link-underline text-muted transition hover:text-fg"><T k="nav_imprint" /></Link>
          <Link href="/datenschutz" className="label link-underline text-muted transition hover:text-fg"><T k="nav_privacy" /></Link>
        </nav>
        <div className="flex items-center gap-4">
          <span className="label text-muted">© {new Date().getFullYear()} VENYOU</span>
          <Cross className="h-7 w-auto" />
        </div>
      </div>
    </footer>
  );
}
