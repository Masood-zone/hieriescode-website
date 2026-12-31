"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { docGroups, docPath, findDoc } from "@/lib/docs";
import { DocsSearch } from "./search";

function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-5">
      {docGroups.map((g) => (
        <div key={g.title}>
          <p className="mb-1.5 text-label font-semibold tracking-wide text-muted uppercase">{g.title}</p>
          <ul>
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={docPath(p.slug)}
                  onClick={onNavigate}
                  aria-current={pathname === docPath(p.slug) ? "page" : undefined}
                  className="block rounded-r-sm border-l-2 border-transparent px-2.5 py-1.5 text-label font-medium text-muted hover:text-ink aria-[current=page]:border-gold aria-[current=page]:bg-gold-tint aria-[current=page]:text-ink"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsSidebar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const current = findDoc(pathname.replace("/docs/", ""))?.page.title ?? "All pages";
  return (
    <div className="min-w-0">
      <div className="lg:sticky lg:top-[96px] lg:max-h-[calc(100dvh-120px)] lg:overflow-y-auto lg:[scrollbar-color:var(--color-line)_transparent] lg:[scrollbar-width:thin] lg:rounded-lg lg:border lg:border-line lg:bg-surface-alt lg:p-6">
        <DocsSearch />
        <details ref={menu} className="group mt-3 rounded-control border border-line bg-surface-alt lg:hidden">
          <summary className="flex min-h-11 items-center justify-between px-4 text-label font-medium">
            <span><span className="text-muted">Docs: </span>{current}</span>
            <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" className="group-open:rotate-180" />
          </summary>
          <div className="border-t border-line p-4"><DocsNav onNavigate={() => menu.current?.removeAttribute("open")} /></div>
        </details>
        <div className="mt-6 hidden lg:block"><DocsNav /></div>
      </div>
    </div>
  );
}
