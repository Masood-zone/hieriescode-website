import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function Section({
  id, tone = "paper", children, className = "",
}: { id?: string; tone?: "paper" | "ivory"; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`w-full py-16 lg:py-[120px] ${tone === "ivory" ? "bg-surface-alt" : "bg-background"} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "plan" }) {
  return (
    <p className={`text-label font-semibold tracking-[1px] uppercase ${tone === "plan" ? "text-plan" : "text-gold-text"}`}>{children}</p>
  );
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 flex max-w-2xl flex-col items-start gap-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-headline-sm font-bold text-balance lg:text-headline">{title}</h2>
      {children ? <p className="text-lead text-pretty text-muted">{children}</p> : null}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, children, actions, media }: { eyebrow: string; title: string; children: ReactNode; actions?: ReactNode; media?: ReactNode }) {
  return (
    <section className="w-full py-16 lg:py-24">
      <Container className={media ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12" : ""}>
        <div className="flex max-w-3xl min-w-0 animate-float-in flex-col items-start gap-4">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-display-sm font-bold text-balance lg:text-display">{title}</h1>
          <p className="max-w-2xl text-lead text-pretty text-muted">{children}</p>
          {actions ? <div className="flex flex-wrap gap-4 pt-2">{actions}</div> : null}
        </div>
        {media ? <div className="min-w-0 animate-float-in [animation-delay:120ms]">{media}</div> : null}
      </Container>
    </section>
  );
}

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-control bg-gold-tint text-gold" aria-hidden="true">
      <Icon size={20} strokeWidth={1.5} />
    </span>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-gold-tint px-2.5 py-0.5 text-label font-medium text-ink">{children}</span>;
}

export const cardClass = "rounded-lg border border-line bg-surface p-6 lg:p-8 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md motion-reduce:hover:translate-y-0";

export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="rounded-sm bg-code-surface px-1 py-0.5 font-mono text-[0.875em] whitespace-nowrap text-ink">{children}</code>;
}
