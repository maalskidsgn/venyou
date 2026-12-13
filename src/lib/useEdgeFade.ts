"use client";
import { useCallback, useEffect, useState, type RefObject } from "react";

// Für waagerechte Scroll-Leisten: liefert die CSS-Klasse für den weichen Rand,
// nur an der Seite, an der noch Inhalt kommt (fade-x-start / fade-x-end / fade-x-both).
export function useEdgeFade(ref: RefObject<HTMLElement | null>) {
  const [cls, setCls] = useState("");
  const update = useCallback(() => {
    const el = ref.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const atStart = el.scrollLeft < 8, atEnd = el.scrollLeft > max - 8;
    setCls(max <= 8 ? "" : atStart ? "fade-x-end" : atEnd ? "fade-x-start" : "fade-x-both");
  }, [ref]);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update); ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [ref, update]);
  return cls;
}
