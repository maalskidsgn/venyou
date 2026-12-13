"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ScrollLink from "./ScrollLink";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Cross } from "./Logo";
import { LangSwitch, useT } from "./Locale";
import { site } from "@/lib/site";
import SocialLinks from "./SocialLinks";
import { navItems as items } from "@/lib/nav";
import IconSwap from "./IconSwap";

const ease = [0.22, 1, 0.36, 1] as const;

export default function MobileMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { open ? lenis?.stop() : lenis?.start(); }, [open, lenis]);

  return (
    <div className="md:hidden">
      {/* Platzhalter im Header; der eigentliche Menü-Button liegt fixiert über dem Overlay (siehe unten) */}
      <div className="h-10 w-10" aria-hidden />

      {/* Ein Button für Öffnen und Schließen: Burger und X wechseln weich (IconSwap) */}
      {mounted && createPortal(
        <button onClick={() => setOpen((o) => !o)} aria-label={open ? t("menu_close") : t("menu_open")} aria-expanded={open}
          className="fixed right-6 top-5 z-[70] flex h-10 w-10 items-center justify-center md:hidden">
          <IconSwap k={open ? "close" : "menu"}>
            <span className="relative block h-6 w-6">
              {open ? (
                <><span className="absolute left-0 top-1/2 h-[1.5px] w-6 rotate-45 bg-fg" /><span className="absolute left-0 top-1/2 h-[1.5px] w-6 -rotate-45 bg-fg" /></>
              ) : (
                <><span className="absolute left-0 top-1/2 h-[1.5px] w-6 -translate-y-1 bg-fg" /><span className="absolute left-0 top-1/2 h-[1.5px] w-6 translate-y-1 bg-fg" /></>
              )}
            </span>
          </IconSwap>
        </button>, document.body)}

      {mounted && createPortal(<AnimatePresence>
        {open && (
          <motion.div key="menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease }}
            className="surface-2 fixed inset-0 z-[60] flex flex-col justify-between px-6 pb-10 pt-28">
            <div className="absolute inset-x-6 top-5 flex h-10 items-center">
              <LangSwitch />
            </div>
            <nav className="flex flex-col gap-2">
              {items.map(([k, id], i) => (
                <motion.div key={k} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.8, ease }}>
                  <ScrollLink id={id} onNavigate={() => setOpen(false)} className="headline block py-2 text-[10.5vw] leading-none active:text-accent">{t(k)}</ScrollLink>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
              className="flex items-end justify-between">
              <div>
                <p className="label text-muted">{t("contact")}</p>
                <a href={`mailto:${site.contactEmail}`} className="label mt-1 block">{site.contactEmail}</a>
                <a href={site.whatsappCommunity} target="_blank" rel="noreferrer" className="label mt-3 block text-accent">{t("community_cta")}</a>
                <SocialLinks className="mt-5 gap-5" />
              </div>
              <Cross className="h-9 w-auto" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </div>
  );
}
