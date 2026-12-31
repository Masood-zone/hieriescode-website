import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FinalCta, Split } from "@/components/marketing/blocks";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { Cmd, Out, Terminal } from "@/components/ui/command";
import { InstallTabs } from "@/components/ui/install-tabs";
import { JsonLd } from "@/components/ui/json-ld";
import { cardClass, Container, InlineCode, PageHero, Section, SectionHeading } from "@/components/ui/primitives";
import { WindowFrame } from "@/components/ui/window-frame";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata, softwareJsonLd } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.cli);

const commands = [
  ["h-chat", "Start a new conversation in this folder"],
  ['h-chat "fix the failing test"', "Start with a first prompt"],
  ["h-chat web", "Open the same agent in your browser"],
  ["h-chat -c", "Continue the most recent conversation"],
  ["h-chat resume", "Pick a saved conversation"],
  ["h-chat login", "Log in to NVIDIA NIM"],
  ["h-chat models", "List a provider's models"],
  ["h-chat update", "Update to the newest version"],
];

const more = [
  { title: "In scripts and CI", text: "Print one answer, get JSON, or pipe text in with h-chat -p.", href: "/docs/print-mode-and-json", link: "Print mode and JSON" },
  { title: "From your own code", text: "Import query() or run() and call the agent from Node.js.", href: "/docs/agent-sdk", link: "Agent SDK" },
  { title: "In your editor", text: "Open it with one key in VS Code, or from a JetBrains run configuration.", href: "/docs/ide-integrations", link: "IDE integrations" },
];

export default function CliPage() {
  return (
    <>
      <PageHero eyebrow="HieriesChat CLI" title="A coding agent in your terminal." actions={<><ButtonLink href="/docs/install">Read the install guide</ButtonLink><ButtonLink href={links.npm} variant="secondary">View on npm</ButtonLink></>} media={
        <Terminal title="~/projects/my-app" play>
          <Cmd>h-chat &quot;add a dark-mode toggle&quot;</Cmd>
          <Out>● Read 4 files</Out>
          <Out>● Edited src/theme.js · src/app.css</Out>
          <Out>● Ran npm test</Out>
          <Out ok>18 tests passed</Out>
          <Cmd>/undo</Cmd>
          <Out ok>Put back 2 files</Out>
        </Terminal>
      }>
        <InlineCode>h-chat</InlineCode> is the command that runs HieriesCode. Install it once, log in once, and use it in any project folder. It works on Windows, macOS and Linux.
      </PageHero>
      <Container className="pb-16 lg:pb-24">
        <div className="max-w-3xl">
          <h2 className="mb-4 font-display text-title font-semibold">Install</h2>
          <InstallTabs />
          <p className="mt-3 text-label font-medium text-muted">Needs Node.js 20.12 or newer, and an API key from build.nvidia.com.</p>
        </div>
      </Container>

      <Section tone="ivory">
        <SectionHeading eyebrow="Commands" title="A few commands cover most days." />
        <Reveal effect="zoom"><dl className="overflow-hidden rounded-lg border border-line bg-surface">
          {commands.map(([cmd, text]) => (
            <div key={cmd} className="grid gap-1 border-b border-line px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,2fr)_3fr] sm:gap-6">
              <dt className="font-mono text-code">{cmd}</dt>
              <dd className="text-body text-muted">{text}</dd>
            </div>
          ))}
        </dl></Reveal>
        <ArrowLink href="/docs/commands" className="mt-8">See every command</ArrowLink>
      </Section>

      <Section id="web">
        <Split eyebrow="h-chat web" title="Prefer a browser? Same agent." media={<WindowFrame src="app-home" title="HieriesCode in your browser" alt="The HieriesCode start screen with saved conversations and a box to describe the next task." />}>
          <p>Run <InlineCode>h-chat web</InlineCode> in a project and HieriesCode opens in your browser, with your conversations, changes, plan and files side by side. There is nothing else to install.</p>
          <p>It runs on your own computer and only your computer can reach it. It shares keys, settings and conversations with the terminal, so you can start in one and continue in the other.</p>
          <ArrowLink href="/docs/commands#h-chat-web">h-chat web options</ArrowLink>
        </Split>
      </Section>

      <Section tone="ivory">
        <Split flip eyebrow="Try it" title="From install to a finished change." media={
          <Terminal title="~/code/my-store">
            <Cmd>h-chat &quot;fix the failing test in cart.test.js&quot;</Cmd>
            <Out>● Read 3 files · Edited src/cart.js · Ran npm test</Out>
            <Out ok>24 tests passed</Out>
            <Cmd>h-chat -c</Cmd>
          </Terminal>
        }>
          <p>Describe the task. It reads the code around it, makes the change, runs your checks and tells you what it did. If you don&apos;t like the result, type <InlineCode>/undo</InlineCode>.</p>
          <ArrowLink href="/docs/your-first-task">Walk through your first task</ArrowLink>
        </Split>
      </Section>

      <Section>
        <SectionHeading eyebrow="Beyond the prompt" title="Use it where you already work." />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {more.map((m) => (
            <RevealItem key={m.title} className="flex *:w-full"><article className={`${cardClass} flex flex-col gap-3`}>
              <h3 className="font-display text-title font-semibold">{m.title}</h3>
              <p className="text-body text-pretty text-muted">{m.text}</p>
              <ArrowLink href={m.href} className="mt-auto pt-2">{m.link}</ArrowLink>
            </article></RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <FinalCta />
      <JsonLd data={softwareJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "CLI", path: "/cli" }])} />
    </>
  );
}
