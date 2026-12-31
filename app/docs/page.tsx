import Link from "next/link";
import { InstallTabs } from "@/components/ui/install-tabs";
import { JsonLd } from "@/components/ui/json-ld";
import { docGroups, docPath } from "@/lib/docs";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(routes.docs);

export default function DocsIndex() {
  return (
    <div className="min-w-0 max-w-[860px]">
      <h1 className="mb-4 font-display text-headline-sm font-bold lg:text-headline">Documentation</h1>
      <p className="mb-8 text-lead text-pretty text-muted">h-chat is the terminal version of HieriesCode. Install it once, log in once, and run it in any project folder.</p>
      <InstallTabs />
      {docGroups.map((g) => (
        <section key={g.title} className="mt-12">
          <h2 className="mb-4 font-display text-title font-semibold">{g.title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {g.pages.map((p) => (
              <li key={p.slug}>
                <Link href={docPath(p.slug)} className="block h-full rounded-lg border border-line bg-surface p-5 transition hover:border-gold hover:shadow-sm">
                  <h3 className="mb-1 text-body font-semibold">{p.title}</h3>
                  <p className="text-[0.9375rem] leading-6 text-pretty text-muted">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Docs", path: "/docs" }])} />
    </div>
  );
}
