import { readDoc } from "@/lib/doc-source";
import { docPages, docPath } from "@/lib/docs";

export interface SearchEntry { url: string; page: string; heading: string | null; text: string }

export const dynamic = "force-static";

export async function GET() {
  const entries = await Promise.all(
    docPages.map(async (p) =>
      (await readDoc(p.slug)).map(({ heading, text }): SearchEntry => ({
        url: heading ? `${docPath(p.slug)}#${heading.id}` : docPath(p.slug),
        page: p.title,
        heading: heading?.text ?? null,
        text: heading ? text : `${p.description} ${text}`.trim(),
      })),
    ),
  );
  return Response.json(entries.flat());
}
