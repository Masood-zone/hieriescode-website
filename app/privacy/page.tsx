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
  { title: "HieriesCode desktop app", body: <>
    <p>The HieriesCode desktop app is made by Gree Software Company. It runs on your computer. It has no account with us, no analytics and no advertising, and we never receive your messages, code, files or API keys.</p>
    <p>What it keeps on your computer: your conversations, the files you attach, screenshots, saved plans and settings, in a folder named .hierieschat in your home folder that it shares with the CLI. </p>
    <p>API keys are optional. Those you add in the app are encrypted with your Windows account on Windows, the Keychain on macOS and the system keyring on Linux. On Linux without a keyring, the app refuses to save a key. A key is sent only to the provider it belongs to.</p>
    <p>What leaves your computer: if you choose an online model, your messages and the code, files and command output the agent reads go to that model&apos;s provider. The app asks you before the first time, and you can take your answer back in Settings &gt; General. If you choose a model that runs on your computer, such as with Ollama or LM Studio, those requests stay there. When the agent searches the web or opens a page, the search service and that site get the request. Commands the agent runs and tool servers you turn on can use the network too. If you installed the app from our website or GitHub, it asks GitHub when it starts and once a day whether there is a newer version, which shows GitHub your IP address; the Microsoft Store version does not. Reporting a reply opens a GitHub issue in your browser; nothing is sent until you submit it.</p>
    <p>To delete what the app keeps, choose Settings &gt; General &gt; Delete my HieriesCode data. It removes conversations, attachments, screenshots, plans and keys. What you already sent to a provider is covered by that provider&apos;s policy.</p>
  </> },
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
          <p className="text-label text-muted">Last updated 1 January 2027.</p>
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
    </>
  );
}
