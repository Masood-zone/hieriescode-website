"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { type KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/app/search-index.json/route";

function rank(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((entry) => {
      const page = entry.page.toLowerCase();
      const heading = entry.heading?.toLowerCase() ?? "";
      const text = entry.text.toLowerCase();
      let score = 0;
      for (const w of words) {
        const s = (page.includes(w) ? (heading ? 3 : 8) : 0) + (heading.includes(w) ? 6 : 0) + (text.includes(w) ? 1 : 0);
        if (!s) return { entry, score: 0 };
        score += s;
      }
      return { entry, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((r) => r.entry);
}

function snippet(text: string, query: string) {
  const word = query.toLowerCase().split(/\s+/).find((w) => w && text.toLowerCase().includes(w));
  const at = word ? text.toLowerCase().indexOf(word) : 0;
  const start = Math.max(0, at - 30);
  return `${start ? "…" : ""}${text.slice(start, start + 110)}${text.length > start + 110 ? "…" : ""}`;
}

export function DocsSearch() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => rank(entries ?? [], query), [entries, query]);

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (entries) return;
    setFailed(false);
    fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setEntries, () => setFailed(true));
  }

  const openRef = useRef(open);
  useEffect(() => { openRef.current = open; });
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(entry: SearchEntry) {
    dialog.current?.close();
    router.push(entry.url);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && results.length) {
      e.preventDefault();
      setActive((active + step + results.length) % results.length);
    }
  }

  return (
    <>
      <button type="button" onClick={open} aria-keyshortcuts="Control+K Meta+K" className="flex min-h-11 w-full items-center justify-between rounded-control border border-line bg-surface px-3 text-label font-medium text-muted hover:border-gold lg:min-h-9">
        <span>Search docs…</span>
        <kbd className="rounded-sm border border-line bg-surface-alt px-1.5 py-0.5 font-mono text-xs">Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search docs"
        onClose={() => { setQuery(""); setActive(0); }}
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        className="mx-auto mt-[12vh] w-[min(600px,calc(100vw-32px))] rounded-lg border border-line bg-surface p-0 text-ink shadow-lg backdrop:bg-black/40"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
            aria-label="Search docs"
            placeholder="Search docs"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
            className="h-14 w-full bg-transparent text-body outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-8 rounded-sm border border-line px-2 text-label text-muted hover:border-gold">Esc</button>
        </div>
        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto">
          {results.map((r, i) => (
            <li
              key={r.url}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onClick={() => go(r)}
              onMouseMove={() => setActive(i)}
              className="cursor-pointer border-b border-line px-4 py-3 last:border-b-0 aria-selected:bg-gold-tint"
            >
              <p className="text-body font-medium">{r.heading ?? r.page}{r.heading ? <span className="font-normal text-muted"> · {r.page}</span> : null}</p>
              <p className="truncate text-label text-muted">{snippet(r.text, query)}</p>
            </li>
          ))}
        </ul>
        <p role="status" className={results.length ? "sr-only" : "px-4 py-6 text-center text-label text-muted"}>
          {failed ? "Search could not load. Check your connection and try again."
            : results.length ? `${results.length} results`
            : !query.trim() ? "Type to search commands, settings and guides."
            : entries ? `No results for “${query.trim()}”.` : "Loading…"}
        </p>
      </dialog>
    </>
  );
}
