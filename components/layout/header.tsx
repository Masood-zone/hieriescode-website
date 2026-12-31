"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { GithubIcon, Wordmark } from "@/components/ui/icons";
import { links } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/features", label: "Features" },
  { href: "/cli", label: "CLI" },
  { href: "/chat", label: "H-chat" },
  { href: "/desktop", label: "Desktop" },
  { href: "/docs", label: "Docs" },
  { href: "/safety", label: "Safety" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className={`sticky top-0 z-40 border-b bg-background transition-colors ${scrolled || open ? "border-line" : "border-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="HieriesCode home" className="flex"><Wordmark /></Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} className="relative py-2 text-label font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-ink">
              {n.label}
              {current(n.href) ? <m.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle className="size-10 hover:bg-surface-alt" />
          <a href={links.github} aria-label="HieriesCode on GitHub" rel="noopener" className="flex size-10 items-center justify-center rounded-control text-muted hover:bg-surface-alt hover:text-ink">
            <GithubIcon />
          </a>
          <ButtonLink href="/docs/install" size="sm" className="ml-2">Install</ButtonLink>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle className="size-11" />
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={open ? "mobile-nav" : undefined}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : pathname)}
          className="flex size-11 items-center justify-center rounded-control border border-line bg-surface hover:border-gold"
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
        </div>
      </div>
      <AnimatePresence>
      {open ? (
      <m.div id="mobile-nav" key="menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden lg:hidden">
      <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line px-6 py-4">
        <nav aria-label="Mobile" className="flex flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} className="py-3 text-body aria-[current=page]:font-semibold">{n.label}</Link>
          ))}
        </nav>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-4">
          <a href={links.github} rel="noopener" className="inline-flex min-h-11 items-center gap-2 text-label font-medium text-muted"><GithubIcon size={18} /> GitHub</a>
          <ButtonLink href="/docs/install">Install</ButtonLink>
        </div>
      </div>
      </m.div>
      ) : null}
      </AnimatePresence>
    </header>
  );
}
