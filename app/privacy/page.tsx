import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, PageHero } from "@/components/ui/primitives";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.privacy);

const sections: { title: string; body: ReactNode }[] = [
  { title: "This website", body: <p>This site has no analytics, no advertising, no cookies and no forms. We don&apos;t collect your name or email here. If you switch between light and dark, your browser remembers the choice; it is never sent to us. The site is hosted by Vercel, which handles technical data such as your IP address to deliver pages and keep the service secure.</p> },
  { title: "The CLI and h-chat web", body: <><p>These run on your computer. Your API keys, settings and conversations are saved in a folder in your home directory, not on our servers.</p><p>To answer you, the agent sends your messages and the parts of your project it reads to the model provider you chose, such as NVIDIA. That provider&apos;s own terms and privacy policy apply. If you use a local model, those requests stay on your computer. Web searches and page fetches go to the services and sites involved, and the CLI contacts npm to check for updates.</p></> },
  { title: "H-chat on the web", body: <p>H-chat is a separate hosted service with accounts. It stores your account details and saved conversations in a database so you can return to them, and it sends your messages to NVIDIA NIM to be answered. Documents you attach are read in your browser, and the relevant passages are sent with your question. Images are sent to be read, and small previews are saved with the chat.</p> },
  { title: "Questions", body: <p>Open an issue on <a href={`${links.github}/issues`} rel="noopener" className="text-gold-text underline underline-offset-2">GitHub</a>. Issues are public, so don&apos;t include private information.</p> },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy, in plain words.">What this website collects, and what happens to your data in the products it describes.</PageHero>
      <Container className="pb-16 lg:pb-[120px]">
        <div className="flex max-w-[720px] flex-col gap-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="mb-3 font-display text-title font-semibold">{s.title}</h2>
              <div className="flex flex-col gap-4 text-body text-pretty text-muted">{s.body}</div>
            </section>
          ))}
          <p className="text-label text-muted">Last updated 31 December 2026.</p>
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
    </>
  );
}
