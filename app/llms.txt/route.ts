import { docGroups, docPath } from "@/lib/docs";
import { routes } from "@/lib/routes";
import { absoluteUrl, install, links, site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text map of the site for language models (llmstxt.org). */
export function GET() {
  const pages = Object.values(routes).map((r) => `- [${r.title}](${absoluteUrl(r.path) }): ${r.description}`);
  const docs = docGroups.flatMap((g) => ["", `## Docs: ${g.title}`, "", ...g.pages.map((p) => `- [${p.title}](${absoluteUrl(docPath(p.slug))}): ${p.description}`)]);
  const body = [`# ${site.name}`, "", `> ${site.description}`, "", `Install: \`${install.npm}\``, `Source: ${links.github}`, "", "## Pages", "", ...pages, ...docs, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
