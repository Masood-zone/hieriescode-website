import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";

export interface Heading {
  id: string;
  text: string;
}

/** Splits an MDX file into its level-2 headings and the plain text under each. */
export async function readDoc(slug: string) {
  const source = await readFile(path.join(process.cwd(), "content/docs", `${slug}.mdx`), "utf8");
  const slugger = new GithubSlugger();
  const sections: { heading: Heading | null; text: string }[] = [{ heading: null, text: "" }];
  let inFence = false;
  for (const line of source.split(/\r?\n/)) {
    if (line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    const match = !inFence && /^(#{2,4})\s+(.+)$/.exec(line);
    if (match) {
      const text = plain(match[2]);
      const id = slugger.slug(text); // counted for every level, as rehype-slug does
      if (match[1].length === 2) {
        sections.push({ heading: { id, text }, text: "" });
        continue;
      }
      sections[sections.length - 1].text += ` ${text}`;
      continue;
    }
    sections[sections.length - 1].text += ` ${inFence ? line : plain(line)}`;
  }
  return sections.map((s) => ({ ...s, text: s.text.replace(/\s+/g, " ").trim() }));
}

function plain(markdown: string) {
  return markdown
    .replace(/<[^>`]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*|]/g, "")
    .replace(/^[-\s:]+$/, "")
    .trim();
}
