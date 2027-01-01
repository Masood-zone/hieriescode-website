import { docPages, docPath } from "./docs";
import { site } from "./site";

export interface Route {
  path: string;
  /** Page title without the brand suffix. */
  title: string;
  description: string;
}

/** Marketing pages. With the docs list, this is the single source for metadata, sitemap, social images and llms.txt. */
const pages = {
  home: { path: "/", title: `${site.name}: your personal coding agent, building the world with you`, description: site.description },
  features: { path: "/features", title: "Features", description: "What HieriesCode can do: read, edit and run code, ask before risky commands, plan first, undo changes, and work with the model you choose." },
  cli: { path: "/cli", title: "CLI: a coding agent in your terminal", description: "Install the HieriesChat CLI with one command. Use it in your terminal, in your browser with h-chat web, in scripts, from code or in your editor." },
  chat: { path: "/chat", title: "H-chat on the web: chat, research and documents", description: "H-chat is the hosted web chat from HieriesTech. Ask questions, research topics, read documents and create Word or PDF files in your browser." },
  desktop: { path: "/desktop", title: "Desktop app: the coding agent in its own window", description: "The HieriesCode desktop app: no terminal and no required API key. See which systems it runs on, download it and get help installing it." },
  safety: { path: "/safety", title: "Safety: what is protected and when it asks", description: "How HieriesCode protects your project, .env files and API keys, and when it asks first." },
  faq: { path: "/faq", title: "Frequently asked questions", description: "Answers about HieriesCode: cost, models, privacy, supported systems, undo, the hosted H-chat and the desktop app." },
  changelog: { path: "/changelog", title: "Changelog", description: "What is new in each release of the HieriesCode desktop app, the HieriesChat CLI and the browser app that comes with it." },
  privacy: { path: "/privacy", title: "Privacy", description: "What this website collects (no analytics, no cookies), and how data is handled by the CLI, the HieriesCode desktop app and the hosted H-chat." },
  support: { path: "/support", title: "Support", description: "Get help with the HieriesCode desktop app and the CLI: set up a model, fix common problems, report a bug or an AI reply." },
  docs: { path: "/docs", title: "Documentation", description: "Guides and reference for the HieriesChat CLI: install, permission modes, models, skills, hooks, scripting and the Agent SDK." },
} satisfies Record<string, Route>;

export const routes: Record<keyof typeof pages, Route> = pages;

export const docRoute = (p: (typeof docPages)[number]): Route => ({
  path: docPath(p.slug),
  title: `${p.title} | Docs`,
  description: p.description,
});

export const allRoutes: Route[] = [...Object.values(pages), ...docPages.map(docRoute)];

/** "/" -> "home", "/docs/install" -> "docs-install" */
export const ogName = (path: string) => (path === "/" ? "home" : path.slice(1).replaceAll("/", "-"));
