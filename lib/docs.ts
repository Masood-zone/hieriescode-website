export interface DocPage {
  slug: string;
  title: string;
  /** Used as the lead paragraph, the meta description and in llms.txt. */
  description: string;
}
export interface DocGroup {
  title: string;
  pages: DocPage[];
}

/** Every docs page, in reading order. The sidebar, previous/next links, sitemap and search all use this. */
export const docGroups: DocGroup[] = [
  {
    title: "Getting started",
    pages: [
      { slug: "install", title: "Install", description: "Install the HieriesChat CLI on Windows, macOS or Linux with one command, and fix the usual problems if h-chat is not found." },
      { slug: "log-in", title: "Log in", description: "Get a free NVIDIA API key, log in to h-chat once, and see where the key is kept on your computer." },
      { slug: "your-first-task", title: "Your first task", description: "Open a project, ask for a change in plain language, answer the prompts and check what h-chat did." },
    ],
  },
  {
    title: "Using HieriesChat",
    pages: [
      { slug: "commands", title: "Commands", description: "Every h-chat command you can run from your terminal, including the browser version, h-chat web." },
      { slug: "inside-a-session", title: "Inside a session", description: "Slash commands, keyboard shortcuts, file mentions and attachments you can use while you talk to h-chat." },
      { slug: "permission-modes", title: "Permission modes", description: "Permission modes decide which tools HieriesCode runs on its own, which ones wait for your approval, and which files stay off-limits." },
      { slug: "plan-mode", title: "Plan mode", description: "Let h-chat explore your project read-only and agree on a written plan before any file is changed." },
      { slug: "undo-and-rewind", title: "Undo and rewind", description: "Put back the files a reply changed with /undo, or go back to an earlier message with /rewind, and know what neither can undo." },
      { slug: "saved-conversations", title: "Saved conversations", description: "How h-chat saves conversations on your computer, and how to continue, list and resume them." },
    ],
  },
  {
    title: "Models",
    pages: [
      { slug: "providers", title: "Providers", description: "Use HieriesCode with NVIDIA NIM, OpenAI, Anthropic, OpenRouter, Groq, Together, DeepSeek, Mistral, Gemini, Ollama or LM Studio." },
      { slug: "switching-models", title: "Switching models", description: "Pick a model for one run, for a session or as your default, and use different models for planning and helper agents." },
      { slug: "fallback-model", title: "Fallback model", description: "Set a backup model that h-chat switches to when your main model is busy, down or unreachable." },
      { slug: "rate-limits", title: "Rate limits", description: "How h-chat stays under NVIDIA's free limit of 40 requests a minute, and how to use more than one key." },
    ],
  },
  {
    title: "Customizing",
    pages: [
      { slug: "settings", title: "Settings", description: "Where h-chat keeps its settings, which file wins, and the settings people change most." },
      { slug: "skills", title: "Skills", description: "Use the built-in skills, install more, and write your own playbook in a SKILL.md file." },
      { slug: "hooks", title: "Hooks", description: "Run your own commands when a session starts, before or after a tool runs, or when a reply ends." },
      { slug: "permissions", title: "Permissions", description: "Allow or deny individual tools in settings, and set a default permission mode for yourself or your team." },
    ],
  },
  {
    title: "Advanced",
    pages: [
      { slug: "print-mode-and-json", title: "Print mode and JSON", description: "Use h-chat in scripts and CI: print one answer, stream JSON events and pipe text in." },
      { slug: "agent-sdk", title: "Agent SDK", description: "Call the HieriesChat agent from your own Node.js code with query() and run(), including approval callbacks." },
      { slug: "ide-integrations", title: "IDE integrations", description: "Open h-chat with one key in VS Code, or from a run configuration in JetBrains IDEs." },
      { slug: "updating", title: "Updating", description: "Update h-chat to the newest version, turn update notices off, and know what is kept." },
    ],
  },
];

export const docPages: DocPage[] = docGroups.flatMap((g) => g.pages);

export const docPath = (slug: string) => `/docs/${slug}`;

export function findDoc(slug: string) {
  const index = docPages.findIndex((p) => p.slug === slug);
  if (index < 0) return null;
  return {
    page: docPages[index],
    group: docGroups.find((g) => g.pages.some((p) => p.slug === slug))!,
    previous: docPages[index - 1] ?? null,
    next: docPages[index + 1] ?? null,
  };
}
