"use client";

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
          {managers.map((m) => (
            <button
              key={m}
              ref={(el) => { tabs.current[m] = el; }}
              type="button"
              role="tab"
              id={`${id}-${m}`}
              aria-selected={m === active}
              aria-controls={`${id}-panel`}
              tabIndex={m === active ? 0 : -1}
              onClick={() => setActive(m)}
              className={`min-h-8 rounded-sm border px-2.5 text-label font-medium ${m === active ? "border-line bg-surface text-ink" : "border-transparent text-muted hover:text-ink"}`}
            >
              {m}
            </button>
          ))}
        </div>
        <CopyButton text={install[active]} label="Copy install command" />
      </div>
      <p role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${active}`} tabIndex={0} className="px-4 py-4 font-mono text-code [overflow-wrap:anywhere]">
        <span className="text-gold-text select-none" aria-hidden="true">$ </span>{install[active]}
      </p>
    </div>
  );
}
