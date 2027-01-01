import Link from "next/link";
import type { FaqItem } from "@/components/ui/faq";
import { InlineCode } from "@/components/ui/primitives";
import { type DesktopDownloads, desktopSystems } from "@/lib/releases";
import { links } from "@/lib/site";

const a = "text-gold-text underline underline-offset-2";

/** What the desktop app needs on each system that has a download. */
const needs = (d: DesktopDownloads) => new Intl.ListFormat("en-GB", { type: "disjunction" }).format([
  ...(d.windows ? ["64-bit Windows 10 (version 1809) or newer"] : []),
  ...(d.macArm || d.macIntel ? ["macOS 13 Ventura or newer"] : []),
  ...(d.linux ? ["64-bit Debian or Ubuntu on Intel or AMD"] : []),
]);

/** The five questions on the home page. The FAQ page shows these and the rest. What they say about the desktop app follows the releases. */
export const topFaq = (downloads: DesktopDownloads): FaqItem[] => [
  { question: "What do I need to run it?", answer: <>{needs(downloads) ? <>For the <Link href="/desktop" className={a}>desktop app</Link>: {needs(downloads)}, and a model on your computer or from an online provider. </> : null}For the CLI: Node.js 20.12 or newer on Windows, macOS or Linux, and an API key. An NVIDIA key from <a href={links.nvidia} className={a} rel="noopener">build.nvidia.com</a> is enough to start.</> },
  { question: "Do I need to know the terminal?", answer: <>Not with the <Link href="/desktop" className={a}>desktop app</Link>, which has its own window. The CLI needs one npm install and one login. After that, <InlineCode>h-chat web</InlineCode> gives you the same agent in your browser.</> },
  { question: "Which models can it use?", answer: "NVIDIA NIM models by default, plus OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, Gemini, and local models through Ollama or LM Studio. The model must support tool calling." },
  { question: "Can it break my project?", answer: <>It can make a wrong edit, like any tool that changes files. In Auto mode it edits project files on its own and asks before risky commands. <InlineCode>/undo</InlineCode> puts back every file a reply changed, but not what a shell command did, so keep your work in git.</> },
  { question: "Where is my code sent?", answer: "To the model provider you choose, to answer your request. If you use web search, your search terms go to the search service. Conversations with the CLI and h-chat web are saved on your computer." },
];

export const moreFaq = (downloads: DesktopDownloads): FaqItem[] => [
  { question: "What is the difference between h-chat web and H-chat?", answer: <><InlineCode>h-chat web</InlineCode> comes with the CLI. It runs on your computer and works on your project files. <Link href="/chat" className={a}>H-chat</Link> is a separate hosted website for chat, research and documents. It needs an account and cannot see your project.</> },
  { question: "Does it change files without asking?", answer: <>In Auto mode, the default, it edits files inside your project without asking first. If you want to approve every action, use Manual mode. If you want to agree on a plan first, use Plan mode. See <Link href="/docs/permission-modes" className={a}>permission modes</Link>.</> },
  { question: "Can I use it without sending code to anyone?", answer: "Yes, with a local model. Run Ollama or LM Studio on your computer and pick one of its models. No login is needed for local providers." },
  { question: "Can it read my .env files?", answer: "Not in Auto, Manual or Plan mode: its file tools never read, write or search them. UltraCode mode turns that protection off." },
  { question: "Is there a desktop app?", answer: <DesktopAnswer downloads={downloads} /> },
  { question: "How do I report a bug?", answer: <>Open an issue on <a href={`${links.github}/issues`} className={a} rel="noopener">GitHub</a>. Include your version from <InlineCode>h-chat --version</InlineCode> and what you expected to happen.</> },
];

function DesktopAnswer({ downloads }: { downloads: DesktopDownloads }) {
  const { available, upcoming } = desktopSystems(downloads);
  return <>{available ? `Yes, for ${available}.` : "Almost: it is in its final checks."}{upcoming ? ` Coming soon for ${upcoming}.` : ""} The <Link href="/desktop" className={a}>desktop app page</Link> shows what you can download and how to install it.</>;
}
