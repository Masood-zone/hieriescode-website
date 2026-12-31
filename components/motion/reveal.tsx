"use client";

import { useReducedMotion, type Variants } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";

/**
 * Content is visible in the HTML, so it never depends on JavaScript. Once the page runs,
 * anything still below the screen is hidden, then animated in when it is reached.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, startHidden = false) {
  const reduced = useReducedMotion();
  const [state, setState] = useState<"hidden" | "shown">(startHidden ? "hidden" : "shown");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || reduced) {
        setState("shown");
        observer.disconnect();
      } else if (entry.boundingClientRect.top >= 0) {
        setState("hidden");
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, reduced]);
  return state;
}

const snap = { duration: 0 };
const effects = {
  up: { hidden: { opacity: 0, y: 24, transition: snap }, shown: { opacity: 1, y: 0 } },
  zoom: { hidden: { opacity: 0, y: 32, scale: 0.965, transition: snap }, shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } } },
  line: { hidden: { scaleX: 0, transition: snap }, shown: { scaleX: 1, transition: { duration: 1.1, ease: "easeInOut" } } },
} satisfies Record<string, Variants>;

type Tag = "div" | "li" | "ol" | "ul";
interface Props { children?: ReactNode; className?: string; effect?: keyof typeof effects; as?: Tag }

/** Animates one block in when it is reached. */
export function Reveal({ children, className, effect = "up" }: Omit<Props, "as">) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useReveal(ref);
  return <m.div ref={ref} data-motion className={className} variants={effects[effect]} initial={false} animate={state}>{children}</m.div>;
}

/** Animates its RevealItems in one after another. */
export function RevealGroup({ children, className, as = "div" }: Omit<Props, "effect">) {
  const ref = useRef<HTMLElement>(null);
  const state = useReveal(ref);
  const Tag = m[as] as typeof m.div;
  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} className={className} variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09 } } }} initial={false} animate={state}>
      {children}
    </Tag>
  );
}

export function RevealItem({ children, className, effect = "up", as = "div" }: Props) {
  const Tag = m[as] as typeof m.div;
  return <Tag data-motion className={className} variants={effects[effect]}>{children}</Tag>;
}
