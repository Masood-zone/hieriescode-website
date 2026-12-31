import type { Metadata } from "next";
import { ogName, type Route } from "./routes";
import { absoluteUrl, links, PACKAGE, site } from "./site";

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function pageMetadata({ path, title, description }: Route): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const image = { url: `/og/${ogName(path)}.png`, width: 1200, height: 630, alt: `${title} | ${site.name}` };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) || site.url },
    openGraph: {
      type: path.startsWith("/docs/") ? "article" : "website",
      siteName: site.name,
      locale: "en_US",
      url: absoluteUrl(path),
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

const ORG_ID = `${site.url}/#organization`;

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": ORG_ID, name: site.company, url: site.url, logo: absoluteUrl("/android-chrome-512x512.png"), sameAs: [links.company] },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, description: site.description, inLanguage: "en", publisher: { "@id": ORG_ID } },
  ],
};

export const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HieriesChat CLI",
  alternateName: ["h-chat", site.name],
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  softwareRequirements: "Node.js 20.12 or newer",
  description: site.description,
  url: absoluteUrl("/cli"),
  downloadUrl: links.npm,
  installUrl: absoluteUrl("/docs/install"),
  license: "https://opensource.org/license/mit",
  identifier: PACKAGE,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  publisher: { "@id": ORG_ID },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}

export function articleJsonLd(route: Route, headline: string) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    description: route.description,
    url: absoluteUrl(route.path),
    image: absoluteUrl(`/og/${ogName(route.path)}.png`),
    inLanguage: "en",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
