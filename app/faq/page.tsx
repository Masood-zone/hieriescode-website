import { moreFaq, topFaq } from "@/components/marketing/faq-items";
import { ButtonLink } from "@/components/ui/button-link";
import { Faq } from "@/components/ui/faq";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, PageHero } from "@/components/ui/primitives";
import { getDesktopDownloads } from "@/lib/releases";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(routes.faq);

export default async function FaqPage() {
  const downloads = await getDesktopDownloads();
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions.">Short answers. The docs have the details.</PageHero>
      <Container className="pb-16 lg:pb-[120px]">
        <div className="max-w-3xl">
          <h2 className="sr-only">Questions</h2>
          <Faq items={[...topFaq(downloads), ...moreFaq(downloads)]} openFirst />
          <div className="mt-10"><ButtonLink href="/docs" variant="secondary">Read the docs</ButtonLink></div>
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
    </>
  );
}
