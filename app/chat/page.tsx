import { FileText, ImageIcon, MessageSquare, PenLine, Search, SlidersHorizontal } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { JsonLd } from "@/components/ui/json-ld";
import { cardClass, Container, IconTile, InlineCode, PageHero, Section, SectionHeading } from "@/components/ui/primitives";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.chat);

const features = [
  { icon: MessageSquare, title: "Chat", text: "Ask questions and get formatted answers. Your conversations are saved to your account so you can come back to them." },
  { icon: Search, title: "Research", text: "Keep a topic with its own thread of questions and answers, and return to it later." },
  { icon: FileText, title: "Documents", text: "Attach PDF, Word and text files and ask about them. They are read in your browser, and only the passages needed for your question are sent." },
  { icon: ImageIcon, title: "Images", text: "Attach photos of notes, diagrams or worksheets. H-chat turns each one into study notes it can answer from." },
  { icon: PenLine, title: "Document generation", text: "Describe one or more topics and download the result as Word or PDF." },
  { icon: SlidersHorizontal, title: "Choice of models", text: "Pick a model for each chat and switch at any time. You don't need an API key." },
];

const compare = [
  ["What it is for", "Questions, research and documents", "Working on a code project"],
  ["Where it runs", "A hosted website", "Your own computer"],
  ["What you need", "An account", "Node.js and an API key"],
  ["Can edit your project files", "No", "Yes"],
  ["Where conversations are saved", "In your H-chat account", "On your computer"],
];

export default function ChatPage() {
  return (
    <>
      <PageHero eyebrow="H-chat on the web" title="Ask, research and write in your browser." actions={<><ButtonLink href={links.chat}>Open H-chat</ButtonLink><ButtonLink href="/cli" variant="secondary">Looking for the coding agent?</ButtonLink></>}>
        H-chat is a hosted web chat for learners, from the same team as HieriesCode. There is nothing to install and no API key to find. Create an account and start. It is designed for phones first.
      </PageHero>
      <Section tone="ivory">
        <SectionHeading eyebrow="What it does" title="One place to learn something." />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <RevealItem key={f.title} className="flex *:w-full"><article className={`${cardClass} flex flex-col gap-4`}>
              <IconTile icon={f.icon} />
              <h3 className="font-display text-title font-semibold">{f.title}</h3>
              <p className="text-body text-pretty text-muted">{f.text}</p>
            </article></RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <Section>
        <SectionHeading eyebrow="Two different things" title="H-chat or h-chat web?">
          The names are close, but they are separate products. H-chat is a website. <InlineCode>h-chat web</InlineCode> is the coding agent from the CLI, opened in your browser.
        </SectionHeading>
        <Reveal effect="zoom"><div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0} role="region" aria-label="H-chat compared with h-chat web">
          <table className="w-full min-w-[560px] text-left text-body">
            <thead className="border-b border-line bg-surface-alt text-label">
              <tr><td className="px-5 py-3" /><th scope="col" className="px-5 py-3 font-semibold">H-chat</th><th scope="col" className="px-5 py-3 font-semibold">h-chat web</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {compare.map(([label, hosted, local]) => (
                <tr key={label}><th scope="row" className="px-5 py-3.5 font-medium">{label}</th><td className="px-5 py-3.5 text-muted">{hosted}</td><td className="px-5 py-3.5 text-muted">{local}</td></tr>
              ))}
            </tbody>
          </table>
        </div></Reveal>
        <ArrowLink href="/cli#web" className="mt-8">More about h-chat web</ArrowLink>
      </Section>
      <section className="bg-surface-alt py-16">
        <Container className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-display text-headline-sm font-bold lg:text-headline">Start with a question.</h2>
          <p className="max-w-xl text-lead text-pretty text-muted">Messages are sent to NVIDIA NIM to be answered, so leave out anything you need to keep secret.</p>
          <ButtonLink href={links.chat}>Open H-chat</ButtonLink>
        </Container>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "H-chat", path: "/chat" }])} />
    </>
  );
}
