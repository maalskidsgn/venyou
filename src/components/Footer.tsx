import Link from "next/link";
import Reveal from "./Reveal";
import { Cross } from "./Logo";
import SocialLinks from "./SocialLinks";
import { site } from "@/lib/site";
import { T } from "./Locale";

export default function Footer() {
  return (
    <footer className="px-6 pb-10 md:px-12">
      {/* CONTACT: E-Mail mittig, links Social Media (Instagram, WhatsApp), rechts Musik (Spotify, SoundCloud) */}
      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line pt-20 md:pt-28">
        <h2 id="contact-title" className="sr-only"><T k="contact" /></h2>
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
