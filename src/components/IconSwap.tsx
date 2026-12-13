"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Weicher Wechsel zwischen zwei Zuständen eines Icons oder kurzen Labels (z. B. Menü ↔ Schließen).
// Das Alte blendet mit Unschärfe, Ausblenden und Verkleinern aus, das Neue kommt umgekehrt herein (~200 ms).
// Bei "Bewegung reduzieren" nur ein kurzes Überblenden.
export default function IconSwap({ k, children, className = "" }: { k: string; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, filter: "blur(4px)" };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" };
  return (
    <span className={`relative inline-grid ${className}`}>
      <AnimatePresence initial={false}>
        <motion.span key={k} initial={hidden} animate={shown} exit={hidden}
          transition={{ duration: reduce ? 0.12 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 inline-flex items-center justify-center">
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
