import Link from "next/link";
import { GithubIcon, Wordmark } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";
import { links, site } from "@/lib/site";

const columns = [
  { title: "Product", items: [["Features", "/features"], ["How it works", "/#how-it-works"], ["CLI", "/cli"], ["H-chat on the web", "/chat"], ["Desktop app", "/desktop"], ["Changelog", "/changelog"]] },
  { title: "Learn", items: [["Get started", "/docs/install"], ["CLI commands", "/docs/commands"], ["Skills", "/docs/skills"], ["Agent SDK", "/docs/agent-sdk"], ["FAQ", "/faq"]] },
  { title: "Guides", items: [["VS Code", "/docs/ide-integrations#vs-code"], ["JetBrains", "/docs/ide-integrations#jetbrains"], ["Using other models", "/docs/providers"], ["Writing a skill", "/docs/skills#write-your-own"], ["Hooks", "/docs/hooks"]] },
  { title: "About", items: [[site.company, links.company], ["Support", "/support"], ["Safety", "/safety"], ["Privacy", "/privacy"], ["License (MIT)", links.license]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-alt pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6">
          <div className="col-span-2 flex flex-col items-start gap-4">
            <Link href="/" aria-label="HieriesCode home"><Wordmark /></Link>
            <p className="max-w-xs text-body text-muted">{site.tagline}</p>
            <a href={links.github} aria-label="HieriesCode on GitHub" rel="noopener" className="-ml-2.5 flex size-10 items-center justify-center rounded-control text-muted hover:text-ink"><GithubIcon /></a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="mb-2 text-label font-semibold">{c.title}</p>
              <ul>
                {c.items.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("http")
                      ? <a href={href} rel="noopener" className="inline-block py-1 text-body text-muted hover:text-ink">{label}</a>
                      : <Link href={href} className="inline-block py-1 text-body text-muted hover:text-ink">{label}</Link>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-label text-muted sm:flex-row">
          <p>© 2026 {site.company}. No tracking, no cookies on this site.</p>
          <p>Made with care, in light and dark.</p>
        </div>
      </Container>
    </footer>
  );
}
