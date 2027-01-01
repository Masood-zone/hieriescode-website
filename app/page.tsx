import { ArrowLeftRight, BookOpen, Check, Code, Cpu, Download, MessagesSquare, EyeOff, Folder, Globe, KeyRound, ListChecks, Lock, Monitor, ShieldCheck, SquareTerminal, Undo2 } from "lucide-react";
import Link from "next/link";
import { HeroVisual } from "@/components/motion/hero-visual";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FinalCta, Split, StatusChip } from "@/components/marketing/blocks";
import { topFaq } from "@/components/marketing/faq-items";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { Cmd, InlineCommand, Out, Terminal } from "@/components/ui/command";
import { Faq } from "@/components/ui/faq";
import { cardClass, Container, Eyebrow, IconTile, InlineCode, Pill, Section, SectionHeading } from "@/components/ui/primitives";
import { AppScreenshot, WindowFrame } from "@/components/ui/window-frame";
import { getDesktopDownload } from "@/lib/releases";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { install } from "@/lib/site";

export const metadata = pageMetadata(routes.home);

const problems = [
  { icon: MessagesSquare, title: "Advice you have to apply", text: "A chat window tells you what to change. HieriesCode makes the edit, runs your checks and tells you what it did." },
  { icon: ShieldCheck, title: "Changes you didn't ask for", text: "HieriesCode asks before risky commands, keeps your .env files out of reach, and can undo any reply's edits." },
  { icon: ArrowLeftRight, title: "Locked to one model", text: "Switch between NVIDIA, OpenAI, Anthropic, Groq, Gemini, local Ollama models and more with one command." },
];

const ways = [
  { icon: SquareTerminal, badge: "Available now", title: "CLI and h-chat web", text: "The coding agent, on your computer. Use it in your terminal, or run h-chat web to use it in your browser. It works on your project files.", href: "/cli", link: "About the CLI" },
  { icon: Globe, badge: "Available now", title: "H-chat on the web", text: "A separate hosted chat for questions, research and documents. Nothing to install. Sign up and start. It does not touch your project.", href: "/chat", link: "About H-chat" },
  { icon: Monitor, badge: null, title: "Desktop app", text: "The same coding agent in its own window on Windows, with no terminal needed. macOS and Linux are planned.", href: "/desktop", link: "About the desktop app" },
];

const steps = [
  { title: "Install it", text: "One npm command, on Windows, macOS or Linux.", command: install.npm },
  { title: "Log in once", text: "Get a key at build.nvidia.com and paste it. It is saved only on your machine.", command: "h-chat login" },
  { title: "Ask in plain language", text: "Open your project folder and say what you want.", command: 'h-chat "add a dark-mode toggle to index.html"' },
];

const features = [
  { icon: Code, title: "Reads, edits and runs", text: "Searches your code, edits and creates files, runs shell commands and fetches web pages.", href: "/features#agent", link: "More about tools" },
  { icon: Lock, title: "Permission modes", text: "Auto, Manual and Plan. Risky commands like git push or rm -rf ask first in Auto and Manual.", href: "/docs/permission-modes", link: "More about permissions" },
  { icon: ListChecks, title: "Plan before it builds", text: "In Plan mode it explores read-only, shows you a plan and waits for your yes.", href: "/docs/plan-mode", link: "More about Plan mode" },
  { icon: Undo2, title: "Undo and rewind", text: "Put back every file the last reply edited, or rewind to an earlier message.", href: "/docs/undo-and-rewind", link: "More about undo" },
  { icon: BookOpen, title: "Skills", text: "40+ built-in playbooks for frontend, backend, security, testing and more. Add your own in a SKILL.md file.", href: "/docs/skills", link: "More about skills" },
  { icon: Cpu, title: "Any model you like", text: "NVIDIA NIM by default, plus OpenAI, Anthropic, Groq, Gemini, OpenRouter, DeepSeek, Mistral and local models.", href: "/docs/providers", link: "More about models" },
];

const safety = [
  { icon: Folder, title: "Stays in your folder", text: "In normal modes, file tools only touch the folder you started it in." },
  { icon: EyeOff, title: ".env files stay private", text: "Its file tools never read, write or search .env files in normal modes." },
  { icon: KeyRound, title: "Your key stays on your machine", text: "Saved locally, readable only by you, never in your projects." },
  { icon: Monitor, title: "CLI conversations stay local", text: "The CLI and h-chat web save them on your computer, not on our servers." },
];

export default async function HomePage() {
  const release = await getDesktopDownload();
  const download = release?.download;
  const desktopStatus = release ? "For Windows" : "Almost here";
  return (
    <>
      <section className="overflow-x-clip py-14 lg:pt-20 lg:pb-[120px]">
        <Container>
          <div className="mx-auto flex max-w-4xl animate-float-in flex-col items-center text-center">
            <p className="rounded-full border border-line bg-surface px-4 py-2 text-label font-medium text-pretty text-muted">AI coding agent for Windows, macOS and Linux · open source</p>
            <h1 className="mt-7 font-display text-display-sm font-bold text-balance lg:text-display">Your personal coding agent, <span className="text-gold-text">building the world with you.</span></h1>
            <p className="mt-6 max-w-2xl text-lead text-pretty text-muted">
              HieriesCode reads your project, edits files and runs commands. It asks before the risky ones, and you can undo any reply&apos;s edits.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              {download ? <ButtonLink href={download.url} size="lg"><Download size={20} aria-hidden="true" /> Download for Windows</ButtonLink> : null}
              <ButtonLink href="/docs/install" size="lg" variant={download ? "secondary" : "primary"}>Install the CLI</ButtonLink>
              {download ? null : <ButtonLink href="/desktop" size="lg" variant="secondary">About the desktop app</ButtonLink>}
            </div>
            {release && download ? (
              <div className="mt-6 flex flex-col items-center gap-2 text-label font-medium text-pretty text-muted">
                <ArrowLink href="/changelog#desktop">v{release.version} · what&apos;s new</ArrowLink>
                <p>Windows 10 / 11 x64 · {download.megabytes} MB · free</p>
                <p>Windows may warn about an unknown publisher. <Link href="/desktop#windows-warning" className="underline underline-offset-2 hover:text-ink">Why, and what to do</Link></p>
              </div>
            ) : null}
          </div>
          <div className="mt-14 lg:mt-20">
            <HeroVisual labels={[
              <StatusChip key="edit" dot="success" className="sm:shadow-md">Edited src/server.js +3 −2</StatusChip>,
              <StatusChip key="ask" dot="gold" className="sm:shadow-md">Asked before running git push</StatusChip>,
              <StatusChip key="plan" dot="plan" className="sm:shadow-md">Plan approved</StatusChip>,
            ]}>
              <AppScreenshot className="shadow-lg" sizes="(min-width: 1072px) 1024px, 100vw" alt="HieriesCode for Windows after limiting login attempts in a project, showing the edited file as a diff." />
            </HeroVisual>
          </div>
          <p className="mt-16 border-t border-line pt-6 text-center text-label font-medium text-pretty text-muted">
            Works with NVIDIA NIM · OpenAI · Anthropic · OpenRouter · Groq · Gemini · DeepSeek · Mistral · Ollama
          </p>
        </Container>
      </section>

      <Section tone="ivory">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal className="flex flex-col items-start gap-4">
            <Eyebrow>New to coding agents?</Eyebrow>
            <h2 className="font-display text-headline-sm font-bold lg:text-headline">What&apos;s a coding agent?</h2>
            <p className="text-lead text-pretty text-muted">
              A chat assistant tells you what to change. A coding agent makes the change: it opens the files, edits them, runs your tests and shows you what it did. You stay in charge of what it is allowed to do.
            </p>
          </Reveal>
          <Reveal effect="zoom" className="grid grid-cols-1 gap-6 rounded-lg border border-line bg-surface p-6 sm:grid-cols-2 lg:p-8">
            <div className="border-b border-line pb-4 sm:border-r sm:border-b-0 sm:pr-6 sm:pb-0">
              <h3 className="mb-4 font-display text-title font-semibold text-muted">Chat assistant</h3>
              <ul className="flex flex-col gap-2 text-body text-muted">
                {["You copy code", "You paste it", "You run it"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5"><span className="size-1.5 rounded-full bg-line" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-display text-title font-semibold">HieriesCode</h3>
              <ul className="flex flex-col gap-2 text-body">
                {["Reads your files", "Makes the edit", "Runs the tests"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5"><Check size={16} strokeWidth={2} className="text-gold" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Why HieriesCode" title="Most coding tools leave you with the work or the worry." />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          {problems.map((p) => (
            <RevealItem key={p.title} className="flex *:w-full"><article className={`${cardClass} flex flex-col gap-4`}>
              <IconTile icon={p.icon} />
              <h3 className="font-display text-title font-semibold">{p.title}</h3>
              <p className="text-body text-pretty text-muted">{p.text}</p>
            </article></RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="ways-to-use" tone="ivory" className="defer-paint">
        <SectionHeading eyebrow="Three ways to use it" title="Pick where you work." />
        <RevealGroup className="grid gap-6 lg:grid-cols-3">
          {ways.map((w) => (
            <RevealItem key={w.title} className="flex *:w-full"><article className={`${cardClass} flex flex-col gap-4`}>
              <div className="flex items-center justify-between"><IconTile icon={w.icon} /><Pill>{w.badge ?? desktopStatus}</Pill></div>
              <h3 className="font-display text-title font-semibold">{w.title}</h3>
              <p className="text-body text-pretty text-muted">{w.text}</p>
              <ArrowLink href={w.href} className="mt-auto pt-2">{w.link}</ArrowLink>
            </article></RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="how-it-works" className="defer-paint">
        <SectionHeading eyebrow="How it works" title="Three steps, then just ask." />
        <div className="relative">
          <Reveal effect="line" className="absolute top-6 right-1/3 left-6 hidden h-px origin-left bg-gold/40 lg:block" />
          <RevealGroup as="ol" className="grid gap-8 lg:grid-cols-3">
            {steps.map((s, i) => (
              <RevealItem as="li" key={s.title} className="relative flex min-w-0 flex-col items-start gap-4">
                <span className="flex size-12 items-center justify-center rounded-full border border-gold bg-surface font-display text-title font-semibold text-gold-text" aria-hidden="true">{i + 1}</span>
                <h3 className="font-display text-title font-semibold">{s.title}</h3>
                <p className="text-body text-pretty text-muted">{s.text}</p>
                <InlineCommand command={s.command} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
        <ArrowLink href="/docs/install" className="mt-10">Read the getting-started guide</ArrowLink>
      </Section>

      <Section id="features" tone="ivory" className="defer-paint">
        <SectionHeading eyebrow="Features" title="Everything you need to hand off real work." />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <RevealItem key={f.title} className="flex *:w-full"><article className={`${cardClass} flex flex-col gap-4`}>
              <IconTile icon={f.icon} />
              <h3 className="font-display text-title font-semibold">{f.title}</h3>
              <p className="text-body text-pretty text-muted">{f.text}</p>
              <ArrowLink href={f.href} className="mt-auto pt-2">{f.link}</ArrowLink>
            </article></RevealItem>
          ))}
        </RevealGroup>
        <ArrowLink href="/features" className="mt-10">See all features</ArrowLink>
      </Section>

      <section className="defer-paint py-16 lg:py-[120px]">
        <Container className="flex flex-col gap-20 lg:gap-28">
          <div>
            <Split eyebrow="Stay in control" title="It asks. You decide." media={<WindowFrame src="permission" title="Permission" alt="HieriesCode asking to run rm -rf dist and npm run build, with buttons to allow once, allow for this session, or deny." />}>
              <p>Before a risky command runs, HieriesCode shows exactly what it wants to do. Choose yes, yes for this session, or no and tell it what to do instead.</p>
            </Split>
          </div>
          <div>
            <Split flip tone="plan" eyebrow="Plan mode" title="Agree on the plan before a file is touched." media={<WindowFrame src="plan" title="Plan mode" alt="Plan mode in HieriesCode: a four-step plan for rate limiting, waiting for approval." />}>
              <p>For bigger changes, it explores your project read-only, asks questions and writes a plan. Approve it and it starts building.</p>
            </Split>
          </div>
          <div>
            <Split eyebrow="Review and undo" title="Every change, visible. Any edit, undone." media={
              <div className="relative">
                <WindowFrame src="changes" title="Changes" alt="The Changes panel in HieriesCode showing three edited files as colored diffs, with a Revert all button." />
                <StatusChip dot="success" className="absolute right-6 -bottom-4 shadow-md">3 files restored</StatusChip>
              </div>
            }>
              <p>See each edited file as a clear diff. Undo the last reply, or rewind to an earlier point in the conversation. Shell commands can&apos;t be undone, so it asks before the risky ones.</p>
            </Split>
          </div>
        </Container>
      </section>

      <Section id="desktop" tone="ivory" className="defer-paint">
        <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-3"><Eyebrow>HieriesCode app</Eyebrow><Pill>{desktopStatus}</Pill></div>
          <h2 className="font-display text-headline-sm font-bold lg:text-headline">The same agent, in a calm app.</h2>
          <p className="text-lead text-pretty text-muted">Not a terminal person? The desktop app gives you the same agent in a bright, focused window: conversations on the left, changes and to-dos on the right.{release ? "" : " Version 1.0 for Windows is in its final checks."}</p>
        </Reveal>
        <Reveal effect="zoom" className="mx-auto max-w-4xl">
          <WindowFrame src="app-home" title="HieriesCode" sizes="(min-width: 960px) 896px, 100vw" className="shadow-lg" alt="The HieriesCode start screen with saved conversations on the left and a box to describe the next task." />
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {download ? <ButtonLink href={download.url}><Download size={18} aria-hidden="true" /> Download for Windows</ButtonLink> : null}
          <ButtonLink href="/desktop" variant={download ? "secondary" : "primary"}>About the desktop app</ButtonLink>
        </div>
      </Section>

      <Section id="cli" className="defer-paint">
        <Split eyebrow="HieriesChat CLI" title="One command in any project." media={
          <Terminal title="~/code/my-store">
            <Cmd>h-chat login</Cmd>
            <Out ok>Logged in to NVIDIA NIM</Out>
            <Cmd>h-chat &quot;fix the failing test in cart.test.js&quot;</Cmd>
            <Out>● Read 3 files · Edited src/cart.js · Ran npm test</Out>
            <Out ok>24 tests passed</Out>
            <Cmd>h-chat -c</Cmd>
          </Terminal>
        }>
          <ul className="flex flex-col gap-4 text-body text-ink">
            {[
              <>Works in your terminal on Windows, macOS and Linux.</>,
              <>Opens in your browser with <InlineCode>h-chat web</InlineCode>.</>,
              <>Continues your last conversation with <InlineCode>h-chat -c</InlineCode>.</>,
              <>Fits in scripts: print mode, JSON output and piping with <InlineCode>h-chat -p</InlineCode>.</>,
              <>Works from code with the Agent SDK, or from VS Code and JetBrains.</>,
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3"><Check size={18} strokeWidth={2} className="mt-1 shrink-0 text-gold" aria-hidden="true" /><span>{item}</span></li>
            ))}
          </ul>
          <ArrowLink href="/cli">More about the CLI</ArrowLink>
        </Split>
      </Section>

      <Section id="safety" tone="ivory" className="defer-paint">
        <SectionHeading eyebrow="Safety" title="Built to be trusted with your code." />
        <RevealGroup className="grid gap-6 md:grid-cols-2">
          {safety.map((s) => (
            <RevealItem key={s.title} className="flex *:w-full"><article className={`${cardClass} flex items-start gap-4`}>
              <IconTile icon={s.icon} />
              <div>
                <h3 className="mb-1 font-display text-title font-semibold">{s.title}</h3>
                <p className="text-body text-muted">{s.text}</p>
              </div>
            </article></RevealItem>
          ))}
        </RevealGroup>
        <ArrowLink href="/safety" className="mt-10">Read how safety works, including what it doesn&apos;t do</ArrowLink>
      </Section>

      <Section id="faq" className="defer-paint">
        <div className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions people ask first." />
          <Faq items={topFaq} openFirst />
          <ArrowLink href="/faq" className="mt-8">See all questions</ArrowLink>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
