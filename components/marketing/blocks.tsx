import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyButton } from "@/components/ui/copy-button";
import { GithubIcon } from "@/components/ui/icons";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { install, links } from "@/lib/site";

/** Text beside a picture or command block. `flip` puts the media on the left on wide screens. */
export function Split({
  id, eyebrow, title, media, children, flip = false, tone = "gold",
}: { id?: string; eyebrow: string; title: string; media: ReactNode; children: ReactNode; flip?: boolean; tone?: "gold" | "plan" }) {
  return (
    <div id={id} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`flex min-w-0 flex-col items-start gap-4 lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className="font-display text-headline-sm font-bold text-balance lg:text-headline">{title}</h2>
        <div className="flex flex-col items-start gap-4 text-lead text-pretty text-muted">{children}</div>
      </div>
      <div className="min-w-0 lg:col-span-7">{media}</div>
    </div>
  );
}

const dots = { success: "bg-success", gold: "bg-gold", plan: "bg-plan" };
export function StatusChip({ dot, children, className = "" }: { dot: keyof typeof dots; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-label font-medium tabular-nums ${className}`}>
      <span className={`size-2 shrink-0 rounded-full ${dots[dot]}`} aria-hidden="true" />
      {children}
    </span>
  );
}

export function OpenSourceBand() {
  return (
    <section className="bg-surface-alt py-16">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-display text-headline-sm font-bold lg:text-headline">Free. Open source. Yours.</h2>
        <p className="text-lead text-muted">MIT licensed. Read the code, change it, ship it.</p>
        <div className="flex flex-wrap justify-center gap-4 pt-1">
          <ButtonLink href={links.github} variant="secondary"><GithubIcon size={18} /> View on GitHub</ButtonLink>
          <ButtonLink href="/docs/install">Install free</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-ink py-16 text-ivory lg:py-24">
      <Container className="flex flex-col items-center gap-5 text-center">
        <h2 className="font-display text-headline-sm font-bold lg:text-headline">Hand off your next task.</h2>
        <p className="text-lead text-ivory/80">Install in one command. Free and open source.</p>
        <div className="flex w-full max-w-2xl items-center justify-between gap-4 rounded-control border border-ivory/20 bg-ivory/5 px-4 py-3 text-left">
          <p className="font-mono text-code [overflow-wrap:anywhere]"><span className="text-halo select-none" aria-hidden="true">$ </span>{install.npm}</p>
          <CopyButton text={install.npm} label="Copy install command" dark />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <ButtonLink href="/docs/install" variant="gold">Install the CLI</ButtonLink>
          <ButtonLink href="/docs" variant="onDark">Read the docs</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
