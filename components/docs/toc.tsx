"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/doc-source";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-90px 0px -65% 0px" },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label="On this page" className="sticky top-[96px]">
      <p className="mb-2 text-label font-semibold tracking-wide text-muted uppercase">On this page</p>
      <ul className="border-l border-line">
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} aria-current={active === h.id ? "true" : undefined} className="block py-1 pl-3 text-label font-medium text-muted hover:text-ink aria-[current=true]:text-gold-text">{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
