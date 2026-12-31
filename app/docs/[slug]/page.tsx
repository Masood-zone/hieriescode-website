import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TableOfContents } from "@/components/docs/toc";
import { JsonLd } from "@/components/ui/json-ld";
import { type Heading, readDoc } from "@/lib/doc-source";
import { type DocPage, docPages, docPath, findDoc } from "@/lib/docs";
import { docRoute } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false;
export const generateStaticParams = () => docPages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = findDoc((await params).slug);
  return doc ? pageMetadata(docRoute(doc.page)) : {};
}

function Neighbour({ page, label, className = "" }: { page: DocPage; label: string; className?: string }) {
  return (
    <Link href={docPath(page.slug)} className={`rounded-lg border border-line bg-surface p-6 transition hover:border-gold ${className}`}>
      <span className="mb-1 block text-label font-medium text-muted">{label}</span>
      <span className="font-display text-title font-semibold">{page.title}</span>
    </Link>
  );
}

export default async function DocsPage({ params }: Props) {
  const doc = findDoc((await params).slug);
  if (!doc) notFound();
  const { page, group, previous, next } = doc;
  const { default: Content } = await import(`@/content/docs/${page.slug}.mdx`);
  const headings = (await readDoc(page.slug)).map((s) => s.heading).filter((h): h is Heading => h !== null);

  return (
    <div className="grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1fr)_200px]">
      <article className="min-w-0 max-w-[720px]">
        <nav aria-label="Breadcrumb" className="mb-8 text-label font-medium text-muted">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/docs" className="hover:text-ink">Docs</Link></li>
            <li><span aria-hidden="true">/ </span>{group.title}</li>
            <li aria-current="page" className="text-ink"><span aria-hidden="true" className="text-muted">/ </span>{page.title}</li>
          </ol>
        </nav>
        <h1 className="mb-4 font-display text-headline-sm font-bold lg:text-headline">{page.title}</h1>
        <p className="text-lead text-pretty text-muted">{page.description}</p>
        <Content />
        <div className="mt-14 border-t border-line pt-6">
          <nav aria-label="Previous and next page" className="grid gap-4 sm:grid-cols-2">
            {previous ? <Neighbour page={previous} label="Previous" /> : <span className="hidden sm:block" />}
            {next ? <Neighbour page={next} label="Next" className="sm:text-right" /> : null}
          </nav>
          <a href={`${links.editDocs}/${page.slug}.mdx`} rel="noopener" className="mt-6 inline-flex items-center gap-1.5 text-label font-medium text-gold-text hover:underline">
            Edit this page on GitHub <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>
      <div className="hidden xl:block"><TableOfContents headings={headings} /></div>
      <JsonLd data={articleJsonLd(docRoute(page), page.title)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Docs", path: "/docs" }, { name: page.title, path: docPath(page.slug) }])} />
    </div>
  );
}
