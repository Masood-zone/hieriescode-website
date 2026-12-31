import { InlineCommand } from "@/components/ui/command";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, PageHero } from "@/components/ui/primitives";
import { CHANGELOG } from "@/lib/changelog";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(routes.changelog);

const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Changes({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <>
      <h3 className="mt-6 mb-2 text-label font-semibold">{title}</h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted marker:text-gold">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </>
  );
}

export default function ChangelogPage() {
  return (
    <>
      <PageHero eyebrow="Changelog" title="What's new.">Releases of the HieriesChat CLI and the browser app that comes with it. Update with one command.</PageHero>
      <Container className="pb-16 lg:pb-[120px]">
        <div className="mb-12 max-w-sm"><InlineCommand command="h-chat update" /></div>
        <ol className="max-w-4xl divide-y divide-line border-t border-line">
          {CHANGELOG.map((r) => (
            <li key={r.version} id={`v${r.version}`} className="grid gap-4 py-10 md:grid-cols-[180px_1fr]">
              <div>
                <h2 className="font-display text-title font-semibold">{r.version}</h2>
                <time dateTime={r.date} className="text-label font-medium text-muted">{formatDate(r.date)}</time>
              </div>
              <div>
                <p className="text-lead text-pretty">{r.summary}</p>
                <Changes title="Added" items={r.added} />
                <Changes title="Updated" items={r.updated} />
              </div>
            </li>
          ))}
        </ol>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Changelog", path: "/changelog" }])} />
    </>
  );
}
