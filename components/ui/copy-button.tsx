"use client";

import { Check, Copy } from "lucide-react";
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
      className={`inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-sm border px-2.5 text-label font-medium transition hover:border-gold ${dark ? "border-ivory/30 text-ivory" : "border-line bg-surface text-ink"}`}
    >
      <Icon size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C" : "Copy"}</span>
    </button>
  );
}
