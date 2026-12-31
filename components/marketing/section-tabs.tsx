"use client";

import { useEffect, useState } from "react";

/** Sticky in-page navigation that marks the section you are reading. */
export function SectionTabs({ label, items }: { label: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-[72px] z-30 border-y border-line bg-background">
      <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6 py-2">
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            aria-current={active === i.id ? "true" : undefined}
            className="rounded-full px-3 py-1.5 text-label font-medium whitespace-nowrap text-muted hover:text-ink aria-[current=true]:bg-gold-tint aria-[current=true]:text-gold-text"
          >
            {i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
