"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { install } from "@/lib/site";
import { CopyButton } from "./copy-button";

const managers = Object.keys(install) as (keyof typeof install)[];

export function InstallTabs() {
  const [active, setActive] = useState<keyof typeof install>("npm");
  const id = useId();
  const tabs = useRef<Partial<Record<string, HTMLButtonElement | null>>>({});

  function onKeyDown(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = managers[(managers.indexOf(active) + step + managers.length) % managers.length];
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-line bg-code-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-alt px-3.5 py-2">
        <div role="tablist" aria-label="Package manager" className="flex gap-1" onKeyDown={onKeyDown}>
          {managers.map((pm) => (
            <button
              key={pm}
              ref={(el) => { tabs.current[pm] = el; }}
              type="button"
              role="tab"
              id={`${id}-${pm}`}
              aria-selected={pm === active}
              aria-controls={`${id}-panel`}
              tabIndex={pm === active ? 0 : -1}
              onClick={() => setActive(pm)}
              className={`relative min-h-8 rounded-sm px-2.5 text-label font-medium transition-colors ${pm === active ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              {pm === active ? <m.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-sm border border-line bg-surface" transition={{ type: "spring", stiffness: 480, damping: 36 }} /> : null}
              <span className="relative">{pm}</span>
            </button>
          ))}
        </div>
        <CopyButton text={install[active]} label="Copy install command" />
      </div>
      <p role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${active}`} tabIndex={0} className="px-4 py-4 font-mono text-code [overflow-wrap:anywhere]">
        <span className="text-gold-text select-none" aria-hidden="true">$ </span><AnimatePresence initial={false} mode="wait"><m.span key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>{install[active]}</m.span></AnimatePresence>
      </p>
    </div>
  );
}
