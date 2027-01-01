import { AppWindow, ChevronDown, FileDown, House, ShieldCheck, UserRound, Wifi } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { InlineCommand } from "@/components/ui/command";
import type { DesktopRelease } from "@/lib/releases";

const a = "text-gold-text underline underline-offset-2";
type Version = "11" | "10";

/** Marks the thing to click in a picture. */
const here = "outline-2 outline-offset-3 outline-[#d83b01]";

/** A drawing of a Windows screen. Screen readers get the description instead of the made-up controls. */
function Picture({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="flex min-h-68 items-center justify-center overflow-hidden rounded-md border border-line bg-surface-alt p-4 font-sans select-none">
      <div aria-hidden="true" className="w-full max-w-sm">{children}</div>
    </div>
  );
}

function SmartScreen({ file, open = false }: { file: string; open?: boolean }) {
  const button = "border-2 border-white px-4 py-1 text-[12px]";
  return (
    <div className="flex min-h-58 flex-col bg-[#0b5cad] p-5 text-white shadow-md">
      <p className="text-[19px] leading-tight">Windows protected your PC</p>
      <p className="mt-3 text-[12px] leading-relaxed">Microsoft Defender SmartScreen prevented an unrecognized app from starting. Running this app might put your PC at risk.</p>
      {open
        ? <p className="mt-2 text-[12px] leading-relaxed [overflow-wrap:anywhere]">App: {file}<br />Publisher: Unknown publisher</p>
        : <p className="mt-2 text-[12px]"><span className={`underline ${here} outline-[#ffd24a]`}>More info</span></p>}
      <div className="mt-auto flex justify-end gap-3 pt-4">
        {open ? <span className={`${button} ${here} outline-[#ffd24a]`}>Run anyway</span> : null}
        <span className={button}>Don&apos;t run</span>
      </div>
    </div>
  );
}

const sidebar = [House, ShieldCheck, UserRound, Wifi, AppWindow];

/** The Windows Security app: rounded with cards on Windows 11, flat and square on Windows 10. */
function SecurityWindow({ version, title, children }: { version: Version; title: string; children: ReactNode }) {
  const eleven = version === "11";
  return (
    <div className={`overflow-hidden border border-[#c8c8c8] text-[#1b1b1b] shadow-md ${eleven ? "rounded-lg bg-[#f3f3f3]" : "bg-white"}`}>
      <div className="flex items-center justify-between px-3 py-1.5 text-[11px]"><span>Windows Security</span><span className="tracking-[6px] text-[#5d5d5d]">–□×</span></div>
      <div className="flex">
        <div className={`flex flex-col gap-3 px-3 py-2 ${eleven ? "" : "bg-[#f2f2f2]"}`}>
          {sidebar.map((Icon, i) => <Icon key={i} size={15} strokeWidth={1.5} className={i === 4 ? "text-[#0067c0]" : "text-[#5d5d5d]"} />)}
        </div>
        <div className="min-w-0 flex-1 px-3 pt-1 pb-4">
          <p className={`mb-3 text-[16px] ${eleven ? "font-semibold" : ""}`}>{title}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function Toggle({ version, on }: { version: Version; on: boolean }) {
  const track = on ? "border-[#0067c0] bg-[#0067c0]" : version === "11" ? "border-[#8a8a8a] bg-[#f3f3f3]" : "border-[#333] bg-white";
  return (
    <span className={`inline-flex items-center gap-2 rounded-sm text-[12px] ${here}`}>
      <span className={`flex h-[18px] w-9 items-center rounded-full border-2 px-0.5 ${track} ${on ? "justify-end" : ""}`}><span className={`size-2.5 rounded-full ${on ? "bg-white" : "bg-[#5d5d5d]"}`} /></span>
      {on ? "On" : "Off"}
    </span>
  );
}

function CheckApps({ version, on }: { version: Version; on: boolean }) {
  return (
    <Picture label={`Windows Security on Windows ${version}, Reputation-based protection page. The switch under Check apps and files is ${on ? "On" : "Off"}.`}>
      <SecurityWindow version={version} title="Reputation-based protection">
        <div className={version === "11" ? "rounded-md border border-[#e0e0e0] bg-white p-3" : ""}>
          <p className="text-[13px] font-semibold">Check apps and files</p>
          <p className="mt-1 mb-3 text-[11px] leading-snug text-[#5d5d5d]">Microsoft Defender SmartScreen helps protect your device by checking for unrecognized apps and files from the web.</p>
          <Toggle version={version} on={on} />
        </div>
      </SecurityWindow>
    </Picture>
  );
}

function Step({ n, title, picture, children }: { n: number; title: string; picture: ReactNode; children: ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col gap-3">
      {picture}
      <p className="font-semibold text-ink">{n}. {title}</p>
      <div className="text-body text-pretty text-muted">{children}</div>
    </li>
  );
}

function OffAndOn({ version, file, open }: { version: Version; file: string; open?: boolean }) {
  const eleven = version === "11";
  return (
    <details open={open} className="group py-5">
      <summary className="flex items-center justify-between gap-4">
        <h4 className="font-display text-title font-semibold">Windows {version}</h4>
        <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-gold-text transition-transform group-open:rotate-180" />
      </summary>
      <ol className="grid gap-x-8 gap-y-10 pt-5 md:grid-cols-2">
        <Step n={1} title="Open the setting" picture={
          <Picture label={`Windows Security on Windows ${version}, App & browser control page, with the Reputation-based protection settings link marked.`}>
            <SecurityWindow version={version} title="App & browser control">
              <div className={eleven ? "rounded-md border border-[#e0e0e0] bg-white p-3" : ""}>
                <p className="text-[13px] font-semibold">Reputation-based protection</p>
                <p className="mt-1 mb-3 text-[11px] leading-snug text-[#5d5d5d]">These settings protect your device from malicious or potentially unwanted apps, files, and websites.</p>
                <span className={`inline-block text-[12px] text-[#0067c0] ${here}`}>Reputation-based protection settings</span>
              </div>
            </SecurityWindow>
          </Picture>
        }>Open Start, type <strong>Windows Security</strong> and open it. Choose <strong>App &amp; browser control</strong>, then <strong>Reputation-based protection settings</strong>.{eleven ? null : <> On older versions of Windows 10, Check apps and files is already on this page: choose Off now and Warn afterwards.</>}</Step>
        <Step n={2} title="Turn off Check apps and files" picture={<CheckApps version={version} on={false} />}>Switch it to <strong>Off</strong>, and choose Yes if Windows asks. Leave every other switch as it is, and don&apos;t open other downloads until step 4.</Step>
        <Step n={3} title="Install HieriesCode" picture={
          <Picture label={`The file ${file} in the Downloads folder.`}>
            <div className={`border border-[#c8c8c8] bg-white text-[#1b1b1b] shadow-md ${eleven ? "rounded-lg" : ""}`}>
              <p className="border-b border-[#e0e0e0] px-4 py-2 text-[12px]">Downloads</p>
              <div className="p-4"><p className={`flex items-center gap-3 bg-[#e5f1fb] p-3 text-[12px] [overflow-wrap:anywhere] ${here}`}><FileDown size={22} strokeWidth={1.5} className="shrink-0 text-[#0067c0]" />{file}</p></div>
            </div>
          </Picture>
        }>Double-click the file in your Downloads folder and follow the installer.</Step>
        <Step n={4} title="Turn it back on" picture={<CheckApps version={version} on />}>Go back to the same page and switch <strong>Check apps and files</strong> to <strong>On</strong>. Don&apos;t skip this: it checks everything else you download. HieriesCode keeps working.</Step>
      </ol>
    </details>
  );
}

/** What to do when Windows stops the unsigned installer. Remove it once the installer is signed. */
export function WindowsGuide({ release }: { release: DesktopRelease }) {
  const file = `HieriesCode-Setup-${release.version}-x64.exe`;
  return (
    <section id="windows-warning" className="mx-auto max-w-4xl rounded-lg border border-line bg-surface p-6 lg:p-10">
      <h2 className="mb-3 font-display text-headline-sm font-bold">If Windows shows a warning</h2>
      <div className="flex max-w-2xl flex-col items-start gap-4 text-body text-pretty text-muted">
        <p>The installer isn&apos;t code-signed yet, so Windows can&apos;t confirm who made it. First make sure you have our file: download it only from this page or our <a href={release.url} rel="noopener" className={a}>GitHub release</a>. To check it, run this in PowerShell in your Downloads folder and compare the result with SHA256SUMS.txt on the release page. If they differ, delete the file.</p>
        <InlineCommand command={`Get-FileHash ${file}`} />
      </div>

      <h3 className="mt-10 mb-2 font-display text-title font-semibold">Most people: two clicks</h3>
      <p className="mb-5 max-w-2xl text-body text-pretty text-muted">This looks the same on Windows 10 and 11. You don&apos;t need to turn anything off.</p>
      <ol className="grid gap-8 md:grid-cols-2">
        <Step n={1} title="Choose More info" picture={<Picture label="The blue Windows protected your PC message, with the More info link marked."><SmartScreen file={file} /></Picture>}>It is the small link under the message.</Step>
        <Step n={2} title="Choose Run anyway" picture={<Picture label="The same message opened up. It shows the file name and Unknown publisher, with the Run anyway button marked."><SmartScreen file={file} open /></Picture>}>Check the file name first. The installer then opens.</Step>
      </ol>

      <h3 className="mt-12 mb-2 font-display text-title font-semibold">No Run anyway button? Turn the check off, install, turn it on again</h3>
      <p className="mb-4 max-w-2xl text-body text-pretty text-muted">Your PC is less protected while the check is off, so do this only with a file you have checked. If the switch is grey, your organization manages it: ask them.</p>
      <div className="divide-y divide-line border-y border-line">
        <OffAndOn version="11" file={file} open />
        <OffAndOn version="10" file={file} />
      </div>

      <h3 className="mt-10 mb-2 font-display text-title font-semibold">If the message names Smart App Control</h3>
      <p className="max-w-2xl text-body text-pretty text-muted">Some Windows 11 PCs have this stricter check. Leave it on. It checks apps every time they start and can&apos;t make an exception for one app, so HieriesCode would stop opening as soon as you turned it on again. The Microsoft Store version will be signed by Microsoft. Until it is out, you can <Link href="/docs/install" className={a}>try the CLI</Link>.</p>
      <p className="mt-8 text-label font-medium text-muted">The pictures are drawings. Your screen may look a little different.</p>
    </section>
  );
}
