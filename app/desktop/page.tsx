import { AppWindow, Laptop, SquareTerminal } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { DownloadButtons } from "@/components/marketing/download-buttons";
import { Split } from "@/components/marketing/blocks";
import { LinuxGuide, MacGuide } from "@/components/marketing/install-guides";
import { WindowsGuide } from "@/components/marketing/windows-guide";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import { InlineCommand } from "@/components/ui/command";
import { GithubIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, InlineCode, PageHero, Section } from "@/components/ui/primitives";
import { AppScreenshot, WindowFrame } from "@/components/ui/window-frame";
import { type DesktopDownload, desktopSystems, getDesktopDownloads } from "@/lib/releases";
import { routes } from "@/lib/routes";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { links } from "@/lib/site";

export const metadata = pageMetadata(routes.desktop);

const highlights = [
  { title: "No terminal, no required key", text: "Pick a folder and a model in the window. A model on your own computer, through Ollama or LM Studio, needs no account. Online providers are optional." },
  { title: "Keeps working when you close it", text: "Running replies continue in the background. The app tells you when one finishes or needs your approval." },
  { title: "Asks before anything goes online", text: "Nothing is sent to an online provider until you agree. Keys you add are encrypted on your computer." },
];

export default async function DesktopPage() {
  const downloads = await getDesktopDownloads();
  const { windows, macArm, macIntel, linux } = downloads;
  const mac = macArm ?? macIntel;
  const { available, upcoming } = desktopSystems(downloads);
  const platforms = [
    { icon: AppWindow, name: "Windows", needs: "64-bit Windows 10 (version 1809) or newer", files: [["Installer (.exe)", windows]] },
    { icon: Laptop, name: "macOS", needs: "macOS 13 Ventura or newer", files: [["Apple Silicon (.dmg)", macArm], ["Intel (.dmg)", macIntel]] },
    { icon: SquareTerminal, name: "Linux", needs: "Debian and Ubuntu, 64-bit Intel or AMD", files: [["Package (.deb)", linux]] },
  ] satisfies { files: [string, DesktopDownload | null][]; [key: string]: unknown }[];

  return (
    <>
      <PageHero eyebrow={available ? `Desktop app · ${available}` : "Desktop app · Almost here"} title="The same agent, in a calm app." actions={available
        ? <DownloadButtons downloads={downloads} notes />
        : <><ButtonLink href={links.github}><GithubIcon size={18} /> Follow on GitHub</ButtonLink><ButtonLink href="/cli#web" variant="secondary">Use it in your browser today</ButtonLink></>}>
        {available
          ? `HieriesCode for ${available} is the coding agent in its own window. Open a project folder, say what you want, and review each change.${upcoming ? ` Coming soon for ${upcoming}.` : ""}`
          : "The HieriesCode app is in its final checks. It will come out on GitHub, with the downloads on this page. We are also preparing the Windows version for the Microsoft Store."}
      </PageHero>
      <Container className="pb-16 lg:pb-24">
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
        <h2 id="downloads" className="mt-14 mb-6 text-center font-display text-title font-semibold">All downloads</h2>
        <RevealGroup as="ul" className="mx-auto grid max-w-4xl gap-4 md:grid-cols-3">
          {platforms.map(({ icon: Icon, name, needs, files }) => (
            <RevealItem as="li" key={name} className="flex flex-col items-center gap-1.5 rounded-lg border border-line bg-surface p-6 text-center">
              <Icon size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
              <span className="font-display text-title font-semibold">{name}</span>
              <span className="text-label font-medium text-pretty text-muted">{needs}</span>
              <ul className="mt-auto flex flex-col gap-1 pt-3 text-label font-medium">
                {files.map(([label, file]) => (
                  <li key={label}>{file
                    ? <a href={file.url} rel="noopener" className="inline-block py-1 text-gold-text underline underline-offset-2">{label}, {file.version}, {file.megabytes} MB</a>
                    : <span className="inline-block py-1 text-muted">{label}: Coming soon</span>}</li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-6 text-center text-label font-medium text-pretty text-muted">Free. The Windows version will also come to the Microsoft Store.</p>
      </Container>
      {available ? (
        <Container className="flex flex-col gap-8 pb-16 lg:pb-24">
          {mac ? <MacGuide download={mac} /> : null}
          {linux ? <LinuxGuide download={linux} /> : null}
          {windows ? <WindowsGuide download={windows} /> : null}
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
