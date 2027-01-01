import type { ReactNode } from "react";
import { InlineCommand } from "@/components/ui/command";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, PageHero } from "@/components/ui/primitives";
import { CHANGELOG } from "@/lib/changelog";
import { getDesktopReleases } from "@/lib/releases";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(routes.changelog);

const a = "text-gold-text underline underline-offset-2";
const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

interface Entry { id: string; version: string; date: string; summary: string; groups: { title: string; items: string[] }[]; link?: string }

function Product({ id, title, intro, entries }: { id: string; title: string; intro: ReactNode; entries: Entry[] }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-headline-sm font-bold">{title}</h2>
      <div className="mt-3 mb-8 flex max-w-2xl flex-col gap-4 text-body text-muted">{intro}</div>
      {entries.length ? <ol className="max-w-4xl divide-y divide-line border-t border-line">
        {entries.map((r) => (
          <li key={r.id} id={r.id} className="grid scroll-mt-24 gap-4 py-10 md:grid-cols-[180px_1fr]">
            <div>
              <h3 className="font-display text-title font-semibold">{r.version}</h3>
              <time dateTime={r.date} className="text-label font-medium text-muted">{formatDate(r.date)}</time>
            </div>
            <div className="min-w-0">
              <p className="text-body text-pretty">{r.summary}</p>
              {r.groups.map((g) => g.items.length ? (
                <div key={g.title}>
                  <h4 className="mt-6 mb-2 text-label font-semibold">{g.title}</h4>
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted marker:text-gold">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ) : null)}
              {r.link ? <p className="mt-6 text-body"><a href={r.link} rel="noopener" className={a}>{`Version ${r.version} on GitHub`}</a></p> : null}
            </div>
          </li>
        ))}
      </ol> : null}
    </section>
  );
}

export default async function ChangelogPage() {
  const desktop = await getDesktopReleases();
  return (
    <>
      <PageHero eyebrow="Changelog" title="What's new.">Releases of the HieriesCode desktop app, and of the HieriesChat CLI with the browser app that comes with it.</PageHero>
      <Container className="flex flex-col gap-16 pb-16 lg:pb-[120px]">
        <Product id="desktop" title="HieriesCode desktop app"
          intro={desktop.length
            ? <p>The app you download here tells you when there is a new version.</p>
            : <p>Version 1.0 is in its final checks. Its changes will be listed here when it comes out.</p>}
          entries={desktop.map((r) => ({ ...r, id: `desktop-v${r.version}`, link: r.url }))} />
        <Product id="cli" title="HieriesChat CLI"
          intro={<><p>Update with one command.</p><div className="max-w-sm"><InlineCommand command="h-chat update" /></div></>}
          entries={CHANGELOG.map((r) => ({ ...r, id: `v${r.version}`, groups: [{ title: "Added", items: r.added }, { title: "Updated", items: r.updated }] }))} />
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Changelog", path: "/changelog" }])} />
    </>
  );
}
