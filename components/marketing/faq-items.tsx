import Link from "next/link";
import type { FaqItem } from "@/components/ui/faq";
import { InlineCode } from "@/components/ui/primitives";
import { links } from "@/lib/site";

const a = "text-gold-text underline underline-offset-2";

/** The five questions on the home page. The FAQ page shows these and the rest. */
export const topFaq: FaqItem[] = [
  { question: "Is it really free?", answer: "Yes. HieriesCode is MIT licensed, and NVIDIA's free tier gives each key 40 requests a minute. Paid providers are optional." },
  { question: "Do I need to know the terminal?", answer: <>A little, for now. You need one npm install and one login. After that, <InlineCode>h-chat web</InlineCode> gives you the same agent in your browser. The desktop app will remove the terminal step when it ships.</> },
  { question: "Which models can it use?", answer: "NVIDIA NIM models by default, plus OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, Gemini, and local models through Ollama or LM Studio. The model must support tool calling." },
  { question: "Can it break my project?", answer: <>It can make a wrong edit, like any tool that changes files. In Auto mode it edits project files on its own and asks before risky commands. <InlineCode>/undo</InlineCode> puts back every file a reply changed, but not what a shell command did, so keep your work in git.</> },
  { question: "Where is my code sent?", answer: "To the model provider you choose, to answer your request. If you use web search, your search terms go to the search service. Conversations with the CLI and h-chat web are saved on your computer." },
];

export const moreFaq: FaqItem[] = [
  { question: "What is the difference between h-chat web and H-chat?", answer: <><InlineCode>h-chat web</InlineCode> comes with the CLI. It runs on your computer and works on your project files. <Link href="/chat" className={a}>H-chat</Link> is a separate hosted website for chat, research and documents. It needs an account and cannot see your project.</> },
  { question: "Does it change files without asking?", answer: <>In Auto mode, the default, it edits files inside your project without asking first. If you want to approve every action, use Manual mode. If you want to agree on a plan first, use Plan mode. See <Link href="/docs/permission-modes" className={a}>permission modes</Link>.</> },
  { question: "What do I need to run it?", answer: <>Node.js 20.12 or newer on Windows, macOS or Linux, and an API key. A free NVIDIA key from <a href={links.nvidia} className={a} rel="noopener">build.nvidia.com</a> is enough to start.</> },
  { question: "Can I use it without sending code to anyone?", answer: "Yes, with a local model. Run Ollama or LM Studio on your computer and pick one of its models. No login is needed for local providers." },
  { question: "Can it read my .env files?", answer: "Not in Auto, Manual or Plan mode: its file tools never read, write or search them. UltraCode mode turns that protection off." },
  { question: "When will the desktop app be ready?", answer: <>There is no date yet. Follow the <a href={links.github} className={a} rel="noopener">GitHub repository</a> to hear about it.</> },
  { question: "How do I report a bug?", answer: <>Open an issue on <a href={`${links.github}/issues`} className={a} rel="noopener">GitHub</a>. Include your version from <InlineCode>h-chat --version</InlineCode> and what you expected to happen.</> },
];
