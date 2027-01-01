import { Check } from "lucide-react";
import { ModeTable } from "@/components/docs/mode-table";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, InlineCode, PageHero, Section, SectionHeading } from "@/components/ui/primitives";
import { WindowFrame } from "@/components/ui/window-frame";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(routes.safety);

const does = [
  ["Keeps file tools in your folder", "In Auto, Manual and Plan, file tools work only inside the folder you started h-chat in."],
  ["Leaves .env files alone", "In those modes, its file tools never read, write or search .env and .env.* files."],
  ["Asks before risky commands", "Auto runs a command on its own only if every part of it is on a known safe list. Anything it doesn't recognize asks first."],
  ["Lets you undo edits", "Every file the agent edits is recorded for each reply, so you can put it back with /undo or /rewind."],
  ["Keeps your keys local", "Keys are saved in your home folder, readable only by you, and are never written to your projects."],
  ["Keeps h-chat web private", "The browser app listens on your computer only, and its link carries a one-time token."],
];

function List({ items }: { items: string[][] }) {
  return (
    <RevealGroup as="ul" className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {items.map(([title, text]) => (
        <RevealItem as="li" key={title} className="flex gap-4">
          <Check size={20} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-success" />
          <div><h3 className="mb-1 font-display text-title font-semibold">{title}</h3><p className="text-body text-pretty text-muted">{text}</p></div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export default function SafetyPage() {
  return (
    <>
      <PageHero eyebrow="Safety" title="What is protected, and when it asks." media={<WindowFrame src="permission" priority title="Permission" sizes="(min-width: 1024px) 560px, 100vw" alt="HieriesCode asking for approval before running a command that deletes files." />}>
        A tool that can edit your files and run commands should be clear about how it protects you. This page covers the HieriesChat CLI and <InlineCode>h-chat web</InlineCode>.
      </PageHero>
      <Section tone="ivory"><SectionHeading eyebrow="What it does" title="Guards that are on by default." /><List items={does} /></Section>
      <Section>
        <SectionHeading eyebrow="Permission modes" title="You choose how much it asks." />
        <ModeTable />
        <ArrowLink href="/docs/permission-modes" className="mt-8">Read about permission modes</ArrowLink>
      </Section>
      <Container className="pb-16">
        <div className="max-w-3xl rounded-lg border border-danger bg-surface-alt p-6">
          <h2 className="mb-1.5 text-label font-semibold tracking-wide text-danger uppercase">UltraCode</h2>
          <p className="text-body">UltraCode turns the guards off: nothing asks, any path on disk is allowed, and so are .env files. You can only turn it on deliberately. Use it only in a folder you can afford to lose.</p>
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Safety", path: "/safety" }])} />
    </>
  );
}
