"use client";

import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";
import { useReveal } from "./reveal";

/** Plays a sample session line by line. `play` starts it on load, for a terminal at the top of a page. */
export function TerminalLines({ children, play = false }: { children: ReactNode; play?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useReveal(ref, play);
  return (
    <m.div
      ref={ref}
      className="flex flex-col gap-2 p-6 font-mono text-code [overflow-wrap:anywhere]"
      variants={{ hidden: {}, shown: { transition: { delayChildren: 0.25, staggerChildren: 0.42 } } }}
      initial={play ? "hidden" : false}
      animate={state}
    >
      {children}
    </m.div>
  );
}

const snap = { duration: 0 };

/** A typed command: uncovered from left to right. */
export function CommandLine({ children }: { children: ReactNode }) {
  return (
    <m.p data-motion variants={{ hidden: { clipPath: "inset(0 100% 0 0)", transition: snap }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.5, ease: "linear" } } }}>
      {children}
    </m.p>
  );
}

export function OutputLine({ children }: { children: ReactNode }) {
  return <m.p data-motion className="text-muted" variants={{ hidden: { opacity: 0, y: 6, transition: snap }, shown: { opacity: 1, y: 0, transition: { duration: 0.3 } } }}>{children}</m.p>;
}
