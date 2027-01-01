import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-action text-on-action hover:opacity-90",
  secondary: "bg-surface text-ink border border-line hover:border-gold",
  gold: "bg-halo text-navy hover:opacity-90",
  onDark: "border border-ivory/30 text-ivory hover:border-gold",
};
const sizes = { sm: "px-4 py-2 min-h-9", md: "px-5 py-3 min-h-11", lg: "px-7 py-4 min-h-14" };

export function ButtonLink({
  href, children, variant = "primary", size = "md", className = "",
}: { href: string; children: ReactNode; variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string }) {
  const cls = `inline-flex items-center justify-center gap-2.5 rounded-control text-label font-medium whitespace-nowrap transition active:scale-[0.97] ${sizes[size]} ${variants[variant]} ${className}`;
  return /^https?:/.test(href)
    ? <a href={href} className={cls} rel="noopener">{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/arrow inline-flex items-center gap-1.5 text-label font-medium text-gold-text hover:underline ${className}`}>
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 group-hover/arrow:translate-x-1">→</span>
    </Link>
  );
}
