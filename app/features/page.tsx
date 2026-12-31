import type { ReactNode } from "react";
import { FinalCta, Split } from "@/components/marketing/blocks";
import { SectionTabs } from "@/components/marketing/section-tabs";
import { ArrowLink } from "@/components/ui/button-link";
import { Cmd, Out, Terminal } from "@/components/ui/command";
import { InlineCode, PageHero, Section } from "@/components/ui/primitives";
import { WindowFrame } from "@/components/ui/window-frame";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { PACKAGE } from "@/lib/site";
import changes from "@/public/screenshots/changes.png";
import permission from "@/public/screenshots/permission.png";
import plan from "@/public/screenshots/plan.png";
import session from "@/public/screenshots/session.png";

export const metadata = pageMetadata(routes.features);

const P = "~/projects/my-app";
const sections: { id: string; tab: string; eyebrow: string; title: string; text: ReactNode; media: ReactNode; href: string; link: string }[] = [
  {
    id: "agent", tab: "Agent", eyebrow: "Agent", title: "Reads, edits and runs.",
    text: "Ask in plain language. HieriesCode opens files across your project, edits and creates code, runs shell commands, and searches the web when it needs up-to-date answers. After it changes files, it checks its own work with your tests or type-check.",
    media: <WindowFrame src={session} priority title="HieriesCode" alt="HieriesCode reading project files while it adds a rate limiter, with a task checklist." />,
    href: "/docs/your-first-task", link: "Try your first task",
  },
  {
    id: "safety", tab: "Safety", eyebrow: "Safety", title: "Asks before risky actions.",
    text: "In normal modes, file tools stay inside the folder you started in and leave .env files alone. In Auto and Manual, risky commands like git push or rm -rf pause and wait for your approval.",
    media: <WindowFrame src={permission} title="Permission" alt="A prompt asking for approval before running a command that deletes files." />,
    href: "/safety", link: "How safety works",
  },
  {
    id: "plan-mode", tab: "Plan mode", eyebrow: "Plan mode", title: "Plan before it builds.",
    text: <>For bigger changes, switch to Plan mode with <InlineCode>/plan</InlineCode>. HieriesCode explores your codebase read-only, asks clarifying questions, and writes a clear plan that waits for your yes.</>,
    media: <WindowFrame src={plan} title="Plan mode" alt="A four-step plan in HieriesCode waiting for approval." />,
    href: "/docs/plan-mode", link: "Plan mode guide",
  },
  {
    id: "undo", tab: "Undo", eyebrow: "Undo and rewind", title: "Every edit, reversible.",
    text: <>See every edited file as a clear diff. Run <InlineCode>/undo</InlineCode> to put back every file the last reply edited, or <InlineCode>/rewind</InlineCode> to return to an earlier message. Changes made by shell commands are not undone.</>,
    media: <WindowFrame src={changes} title="Changes" alt="Edited files shown as diffs, with a Revert all button." />,
    href: "/docs/undo-and-rewind", link: "What undo covers",
  },
  {
    id: "models", tab: "Models", eyebrow: "Models", title: "Any model you like.",
    text: "Runs on NVIDIA NIM by default with your own free API key. Switch anytime to OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, Gemini, or local models through Ollama and LM Studio.",
    media: <Terminal title={P}><Cmd>h-chat login groq</Cmd><Cmd>h-chat models groq</Cmd><Cmd>h-chat -m ollama:llama3:8b</Cmd></Terminal>,
    href: "/docs/providers", link: "All providers",
  },
  {
    id: "skills", tab: "Skills", eyebrow: "Skills", title: "Over 40 playbooks included.",
    text: "HieriesCode ships with playbooks for frontend, backend, security, testing and more. It loads one when a task matches. Add your own team conventions in a plain SKILL.md file inside your repository.",
    media: <Terminal title={P}><Cmd>h-chat skills list</Cmd><Out>code-review · debugging · frontend-design · testing · api-design · and more</Out></Terminal>,
    href: "/docs/skills", link: "Skills guide",
  },
  {
    id: "scripting", tab: "Scripting", eyebrow: "Scripting", title: "Print mode and JSON piping.",
    text: <>Use <InlineCode>h-chat -p</InlineCode> in scripts, CI checks and shell pipelines. Print plain text or structured JSON for other tools without opening an interactive session.</>,
    media: <Terminal title={P}><Cmd>git diff | h-chat -p &quot;summarize these changes&quot;</Cmd><Out>Adds rate limiting middleware to POST /login.</Out></Terminal>,
    href: "/docs/print-mode-and-json", link: "Scripting guide",
  },
  {
    id: "sdk", tab: "SDK", eyebrow: "Agent SDK", title: "Call the agent from code.",
    text: "Use the same agent in your own Node.js scripts and developer tools, with approval callbacks and structured events.",
    media: (
      <Terminal title="agent.js">
        <pre className="overflow-x-auto [overflow-wrap:normal]" tabIndex={0} aria-label="Agent SDK example">{`import { run } from '${PACKAGE}';

const { result } = await run({
  prompt: 'Run the tests and fix failures',
  permissionMode: 'auto',
});
console.log(result);`}</pre>
      </Terminal>
    ),
    href: "/docs/agent-sdk", link: "Agent SDK reference",
  },
  {
    id: "ides", tab: "IDEs", eyebrow: "IDE integrations", title: "Works inside VS Code and JetBrains.",
    text: "Run h-chat in your editor's own terminal. The package includes a task and shortcuts for VS Code, and a run configuration for JetBrains IDEs.",
    media: <Terminal title="VS Code shortcuts"><p>Ctrl+Esc <span className="text-muted">opens h-chat in a terminal panel</span></p><p>Ctrl+Shift+Esc <span className="text-muted">continues your last conversation</span></p></Terminal>,
    href: "/docs/ide-integrations", link: "Set up your editor",
  },
];
const tabs = sections.map((s) => ({ id: s.id, label: s.tab }));

export default function FeaturesPage() {
  return (
    <>
      <PageHero eyebrow="Features" title="Everything HieriesCode can do.">
        One local coding agent for your terminal and your browser, built to keep you in control of files and commands.
      </PageHero>
      <SectionTabs label="Feature categories" items={tabs} />
      {sections.map((s, i) => (
        <Section key={s.id} id={s.id} tone={i % 2 ? "paper" : "ivory"} className="scroll-mt-28 lg:py-24">
          <Split eyebrow={s.eyebrow} title={s.title} flip={i % 2 === 1} tone={s.id === "plan-mode" ? "plan" : "gold"} media={s.media}>
            <p>{s.text}</p>
            <ArrowLink href={s.href}>{s.link}</ArrowLink>
          </Split>
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
