import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export interface FaqItem { question: string; answer: ReactNode }

export function Faq({ items, openFirst = false }: { items: FaqItem[]; openFirst?: boolean }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.question} className="group py-5" open={openFirst && i === 0}>
          <summary className="flex items-center justify-between gap-4">
            <h3 className="font-display text-title font-semibold">{item.question}</h3>
            <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-gold-text transition-transform group-open:rotate-180" />
          </summary>
          <div className="max-w-prose pt-3 text-body text-pretty text-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
