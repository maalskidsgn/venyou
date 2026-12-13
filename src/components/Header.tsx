"use client";
import Link from "next/link";
import { Logo } from "./Logo";
import MobileMenu from "./MobileMenu";
import ScrollLink from "./ScrollLink";
import { LangSwitch, useT } from "./Locale";
import { navItems } from "@/lib/nav";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

// Header: Logo mittig. Desktop: Menüpunkte links und rechts vom Logo verteilt (wie bei Circo Loco).
// Handy: Logo mittig, Menü-Button rechts.
export default function Header() {
  const t = useT();
  const pathname = usePathname();
  const lenis = useLenis();
  const half = Math.ceil(navItems.length / 2);
  const left = navItems.slice(0, half), right = navItems.slice(half);

  return (
    <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center bg-bg px-6 py-5 text-fg md:px-12">
      <nav aria-label="Hauptnavigation links" className="hidden gap-10 md:flex">
        {left.map(([k, id]) => <ScrollLink key={k} id={id} className="label link-underline">{t(k)}</ScrollLink>)}
      </nav>
      <span className="md:hidden" aria-hidden />

      <Link href="/" aria-label="VENYOU – Startseite" className="justify-self-center" onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else window.scrollTo({ top: 0, behavior: "smooth" });
        history.replaceState(null, "", "/");
      }}><Logo className="h-7 w-auto md:h-8" /></Link>

      <div className="flex items-center justify-end gap-10">
        <nav aria-label="Hauptnavigation rechts" className="hidden gap-10 md:flex">
          {right.map(([k, id]) => <ScrollLink key={k} id={id} className="label link-underline">{t(k)}</ScrollLink>)}
        </nav>
        <LangSwitch className="hidden md:flex" />
        <MobileMenu />
      </div>
    </header>
  );
}
