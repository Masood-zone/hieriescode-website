"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";

export function CopyButton({ text, label = "Copy command", dark = false }: { text: string; label?: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  }

  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-sm border px-2.5 text-label font-medium transition active:scale-95 hover:border-gold ${dark ? "border-ivory/30 text-ivory" : "border-line bg-surface text-ink"}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span key={state === "copied" ? "check" : "copy"} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.13 }}>
          <Icon size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
        </m.span>
      </AnimatePresence>
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : "Copy"}</span>
    </button>
  );
}
