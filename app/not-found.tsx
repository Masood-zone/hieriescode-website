import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page isn't here." actions={<><ButtonLink href="/">Go to the home page</ButtonLink><ButtonLink href="/docs" variant="secondary">Browse the docs</ButtonLink></>}>
      The link may be old, or the address may have a typo.
    </PageHero>
  );
}
