import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, PageHero } from "@/components/ui/primitives";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.support);

const a = "text-gold-text underline underline-offset-2";
const out = (href: string, label: string) => <a href={href} rel="noopener" className={a}>{label}</a>;

const sections: { title: string; body: ReactNode }[] = [
  { title: "Use a model on your computer", body: <><p>You don&apos;t need an account or an API key for this.</p><ol className="list-decimal space-y-2 pl-5"><li>Install {out("https://ollama.com/download", "Ollama")} or {out("https://lmstudio.ai/download", "LM Studio")} and start it.</li><li>Download a model in it that can use tools. The agent can&apos;t edit files or run commands without that.</li><li>In that app, set the context length to 32K or more, so the model can see enough of your project.</li><li>In HieriesCode, open Choose a model, press Look again and pick it.</li></ol><p>Local models are slower and make more mistakes than large online ones. How well they do depends on your computer.</p></> },
  { title: "Use an online model", body: <p>Sign in with OpenRouter from Choose a model, or add an API key from another provider in Settings &gt; Models &amp; providers. Providers may charge you for what you use.</p> },
  { title: "The app is still running after I closed it", body: <p>It stays in the notification area, or the menu bar on a Mac, so that running replies can finish. Choose Quit in the menu of its icon there, or turn this off in Settings &gt; General.</p> },
  { title: "Update the app", body: <p>The Microsoft Store updates its own version for you. If you used the installer from our website, the app tells you when there is a new version; download it and install it over the old one. Your conversations and settings stay. See <Link href="/changelog#desktop" className={a}>what changed</Link>.</p> },
  { title: "My system blocks the app", body: <p>The app isn&apos;t signed yet, so Windows and macOS can stop it the first time. The <Link href="/desktop#downloads" className={a}>desktop app page</Link> shows what to do.</p> },
  { title: "It won't save my API key on Linux", body: <p>The app keeps keys in the system keyring, and refuses to save one without it. Install and unlock a keyring, such as GNOME Keyring, then restart HieriesCode. A model on your own computer needs no key.</p> },
  { title: "Undo what the agent changed", body: <p>Press Esc twice in an empty message box to put files back as they were before a message. Changes made by commands aren&apos;t covered, so keep your work in git.</p> },
  { title: "Report a reply or a bug", body: <p>Use Report under any reply for something harmful, unsafe or wrong. For bugs, open an issue on {out(`${links.github}/issues`, "GitHub")} with your version from Settings &gt; General. Issues are public, so leave out private code and keys.</p> },
];

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="Help with HieriesCode.">Set up a model, fix common problems, and tell us when something is wrong.</PageHero>
      <Container className="pb-16 lg:pb-[120px]">
        <div className="flex max-w-[720px] flex-col gap-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="mb-3 font-display text-title font-semibold">{s.title}</h2>
              <div className="flex flex-col gap-4 text-body text-pretty text-muted">{s.body}</div>
            </section>
          ))}
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Support", path: "/support" }])} />
    </>
  );
}
