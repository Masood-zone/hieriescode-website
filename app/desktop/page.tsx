import { AppWindow, Laptop, SquareTerminal } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Split } from "@/components/marketing/blocks";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { InlineCommand } from "@/components/ui/command";
import { GithubIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, InlineCode, PageHero, Section } from "@/components/ui/primitives";
import { WindowFrame } from "@/components/ui/window-frame";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.desktop);

const platforms = [{ icon: AppWindow, name: "Windows" }, { icon: Laptop, name: "macOS" }, { icon: SquareTerminal, name: "Linux" }];

export default function DesktopPage() {
  return (
    <>
      <PageHero eyebrow="Desktop app · Coming soon" title="The same agent, in a calm app." actions={<><ButtonLink href={links.github}><GithubIcon size={18} /> Follow on GitHub</ButtonLink><ButtonLink href="/cli#web" variant="secondary">Use it in your browser today</ButtonLink></>}>
        We are working on a HieriesCode app with its own window, so you won&apos;t need a terminal. It isn&apos;t ready to download yet and there is no release date. Follow the repository on GitHub to hear when it ships.
      </PageHero>
      <Container className="pb-16 lg:pb-24">
        <WindowFrame src="app-home" title="HieriesCode" priority sizes="(min-width: 1200px) 1152px, 100vw" className="shadow-lg" alt="A preview of HieriesCode: conversations on the left and a box to describe the next task." />
        <p className="mt-4 text-center text-label font-medium text-muted">Design preview. The finished app may look different.</p>
        <h2 className="mt-14 mb-6 text-center font-display text-title font-semibold">Planned for</h2>
        <RevealGroup as="ul" className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-3">
          {platforms.map(({ icon: Icon, name }) => (
            <RevealItem as="li" key={name} className="flex flex-col items-center gap-1.5 rounded-lg border border-line bg-surface p-6">
              <Icon size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
              <span className="font-display text-title font-semibold">{name}</span>
              <span className="text-label font-medium text-muted">Coming soon</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
      <Section tone="ivory">
        <Split eyebrow="Available today" title="You can have most of this now." media={<WindowFrame src="changes" title="h-chat web" alt="HieriesCode showing edited files as diffs beside the conversation." />}>
          <p><InlineCode>h-chat web</InlineCode> opens HieriesCode in your browser, with conversations, diffs, plans and approval prompts. You need the terminal only to install and start it.</p>
          <InlineCommand command="h-chat web" />
          <ArrowLink href="/docs/install">Install the CLI</ArrowLink>
        </Split>
      </Section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Desktop app", path: "/desktop" }])} />
    </>
  );
}
