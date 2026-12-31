"use client";

import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";

const chips = [
  { at: "sm:-top-2 sm:right-4 lg:-right-3", delay: 0.35 },
  { at: "sm:top-1/2 sm:-left-2 lg:-left-6", delay: 0.6 },
  { at: "sm:right-8 sm:-bottom-2", delay: 0.85 },
];

/** The home page picture: the chips pop in, and the layers drift apart as you scroll. */
export function HeroVisual({ children, labels }: { children: ReactNode; labels: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.25", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const windowY = useTransform(progress, [0, 1], [0, reduced ? 0 : 36]);
  const chipsY = useTransform(progress, [0, 1], [0, reduced ? 0 : -28]);

  return (
    <div ref={ref} className="relative min-w-0 py-4 lg:col-span-7 lg:pl-6">
      <div className="hero-glow pointer-events-none absolute inset-0 lg:-inset-8" aria-hidden="true" />
      <m.div style={{ y: windowY }} className="relative"><div className="animate-float-in">{children}</div></m.div>
      <m.div style={{ y: chipsY }} className="mt-4 flex flex-wrap gap-2 sm:pointer-events-none sm:absolute sm:inset-0 sm:mt-0">
        {labels.map((label, i) => (
          <m.span
            key={chips[i].at}
            data-motion
            className={`sm:absolute ${chips[i].at}`}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20, delay: chips[i].delay }}
          >
            {label}
          </m.span>
        ))}
      </m.div>
    </div>
  );
}
