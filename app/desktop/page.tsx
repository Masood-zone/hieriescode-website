import { AppWindow, Download, Laptop, SquareTerminal } from "lucide-react";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Split } from "@/components/marketing/blocks";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { InlineCommand } from "@/components/ui/command";
import { GithubIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, InlineCode, PageHero, Section } from "@/components/ui/primitives";
import { AppScreenshot, WindowFrame } from "@/components/ui/window-frame";
import { getDesktopDownload } from "@/lib/releases";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.desktop);

const a = "text-gold-text underline underline-offset-2";

const highlights = [
  { title: "No terminal, no required key", text: "Pick a folder and a model in the window. A model on your own computer, through Ollama or LM Studio, needs no account. Online providers are optional." },
  { title: "Keeps working when you close it", text: "Running replies continue in the notification area. Windows tells you when one finishes or needs your approval." },
  { title: "Asks before anything goes online", text: "Nothing is sent to an online provider until you agree. Keys you add are encrypted with your Windows account." },
];

export default async function DesktopPage() {
  const release = await getDesktopDownload();
  const platforms = [
    { icon: AppWindow, name: "Windows", status: release ? "Available now" : "Version 1.0 in final checks" },
    { icon: Laptop, name: "macOS", status: "Planned" },
    { icon: SquareTerminal, name: "Linux", status: "Planned" },
  ];

  return (
    <>
      <PageHero eyebrow={release ? "Desktop app · Windows" : "Desktop app · Almost here"} title="The same agent, in a calm app." actions={release?.download
        ? <><ButtonLink href={release.download.url}><Download size={18} aria-hidden="true" /> Download for Windows</ButtonLink><ButtonLink href="/changelog#desktop" variant="secondary">What&apos;s new in {release.version}</ButtonLink></>
        : <><ButtonLink href={links.github}><GithubIcon size={18} /> Follow on GitHub</ButtonLink><ButtonLink href="/cli#web" variant="secondary">Use it in your browser today</ButtonLink></>}>
        {release
          ? "HieriesCode for Windows is the coding agent in its own window. Open a project folder, say what you want, and review each change."
          : "HieriesCode for Windows is built and in its final checks. Version 1.0 will come out on GitHub, with the download on this page. We are also preparing it for the Microsoft Store."}
      </PageHero>
      <Container className="pb-16 lg:pb-24">
        {release?.download ? (
          <p className="-mt-8 mb-12 max-w-2xl text-body text-pretty text-muted lg:-mt-14">
            Version {release.version}, {release.download.megabytes} MB, for 64-bit Windows 10 (version 1809) or newer. Free. It will also come to the Microsoft Store.
          </p>
        ) : null}
        <AppScreenshot className="shadow-lg" sizes="(min-width: 1200px) 1152px, 100vw" alt="HieriesCode for Windows: conversations on the left, and an edited file shown as a diff." />
        <h2 className="sr-only">What it does</h2>
        <RevealGroup as="ul" className="mt-14 grid gap-8 md:grid-cols-3">
          {highlights.map(({ title, text }) => (
            <RevealItem as="li" key={title} className="border-t border-line pt-5">
              <h3 className="mb-2 font-display text-title font-semibold">{title}</h3>
              <p className="text-body text-pretty text-muted">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <h2 className="mt-14 mb-6 text-center font-display text-title font-semibold">Where it runs</h2>
        <RevealGroup as="ul" className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-3">
          {platforms.map(({ icon: Icon, name, status }) => (
            <RevealItem as="li" key={name} className="flex flex-col items-center gap-1.5 rounded-lg border border-line bg-surface p-6 text-center">
              <Icon size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
              <span className="font-display text-title font-semibold">{name}</span>
              <span className="text-label font-medium text-muted">{status}</span>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
      {release?.download ? (
        <Container className="pb-16 lg:pb-24">
          <section id="windows-warning" className="mx-auto max-w-2xl rounded-lg border border-line bg-surface p-6 lg:p-8">
            <h2 className="mb-3 font-display text-title font-semibold">If Windows shows a warning</h2>
            <div className="flex flex-col gap-4 text-body text-pretty text-muted">
              <p>The installer isn&apos;t code-signed yet, so Windows can&apos;t confirm who made it and may say &quot;Windows protected your PC&quot;.</p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Check that you downloaded it from this page or from our <a href={release.url} rel="noopener" className={a}>GitHub release</a>.</li>
                <li>To be sure it is the same file, run this in PowerShell, in your Downloads folder, and compare the result with SHA256SUMS.txt on the release page:</li>
              </ol>
              <InlineCommand command={`Get-FileHash HieriesCode-Setup-${release.version}-x64.exe`} />
              <p>If they match, choose More info, then Run anyway. If Windows gives you no such choice, Smart App Control or your organization is blocking unsigned apps. Leave that protection on and <Link href="/docs/install" className={a}>use the CLI</Link> until the Store version is out.</p>
            </div>
          </section>
        </Container>
      ) : null}
      <Section tone="ivory">
        <Split eyebrow="On any system" title="Prefer your browser?" media={<WindowFrame src="changes" title="h-chat web" alt="HieriesCode showing edited files as diffs beside the conversation." />}>
          <p><InlineCode>h-chat web</InlineCode> opens the same agent in your browser on Windows, macOS and Linux, with conversations, diffs, plans and approval prompts. You need the terminal only to install and start it.</p>
          <InlineCommand command="h-chat web" />
          <ArrowLink href="/docs/install">Install the CLI</ArrowLink>
        </Split>
      </Section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Desktop app", path: "/desktop" }])} />
    </>
  );
}
