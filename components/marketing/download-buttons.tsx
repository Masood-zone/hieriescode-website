import { Download } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLink, ButtonLink } from "@/components/ui/button-link";
import type { DesktopDownload, DesktopDownloads } from "@/lib/releases";

const a = "underline underline-offset-2 hover:text-ink";
type Size = "md" | "lg";

/** A download button, or "Coming soon" while the file doesn't exist. */
function FileButton({ file, label, soon, size, variant }: { file: DesktopDownload | null; label: ReactNode; soon: string; size: Size; variant?: "secondary" }) {
  return file
    ? <ButtonLink href={file.url} size={size} variant={variant}><Download size={size === "lg" ? 20 : 18} aria-hidden="true" /> {label}</ButtonLink>
    : <span className={`inline-flex items-center justify-center rounded-control border border-dashed border-line text-label font-medium text-muted ${size === "lg" ? "min-h-14 px-7 py-4" : "min-h-11 px-5 py-3"}`}>{soon}: Coming soon</span>;
}

const Facts = ({ file, children }: { file: DesktopDownload; children: ReactNode }) => (
  <p>Version {file.version} · {children} · free</p>
);

/**
 * The desktop downloads for the visitor's system. Every version is in the page, and CSS shows one by the mark that
 * lib/os.ts sets before the first paint. Without a mark it lists all the files. `children` are more buttons beside them.
 */
export function DownloadButtons({ downloads, size = "md", notes = false, center = false, children }: {
  downloads: DesktopDownloads; size?: Size; notes?: boolean; center?: boolean; children?: ReactNode;
}) {
  const { windows, macArm, macIntel, linux } = downloads;
  const mac = macArm ?? macIntel;
  return (
    <div className={`flex flex-col gap-5 ${center ? "items-center text-center" : "items-start"}`}>
      <div className={`flex flex-wrap items-center gap-4 ${center ? "justify-center" : ""}`}>
        <div className="hidden on-windows:contents">
          <FileButton file={windows} label="Download for Windows" soon="Windows" size={size} />
        </div>
        <div className="hidden on-mac:contents">
          {mac ? <>
            <FileButton file={macArm} label="Download for Apple Silicon" soon="Apple Silicon" size={size} />
            <FileButton file={macIntel} label="Download for Intel Mac" soon="Intel Mac" size={size} variant="secondary" />
          </> : <FileButton file={null} label="" soon="Mac" size={size} />}
        </div>
        <div className="hidden on-linux:contents">
          <FileButton file={linux} label="Download for Linux (.deb)" soon="Linux" size={size} />
        </div>
        <div className="contents on-known:hidden">
          <FileButton file={windows} label={<><span className="sr-only">Download for </span>Windows</>} soon="Windows" size="md" variant="secondary" />
          <FileButton file={macArm} label={<><span className="sr-only">Download for </span>Mac, Apple Silicon</>} soon="Mac, Apple Silicon" size="md" variant="secondary" />
          <FileButton file={macIntel} label={<><span className="sr-only">Download for </span>Mac, Intel</>} soon="Mac, Intel" size="md" variant="secondary" />
          <FileButton file={linux} label={<><span className="sr-only">Download for </span>Linux, Debian and Ubuntu</>} soon="Linux, Debian and Ubuntu" size="md" variant="secondary" />
        </div>
        {children}
      </div>
      <div className={`flex flex-col gap-2 text-label font-medium text-pretty text-muted ${center ? "items-center" : "items-start"}`}>
        {notes && windows ? (
          <div className="hidden flex-col gap-2 on-windows:flex">
            <Facts file={windows}>{windows.megabytes} MB · 64-bit Windows 10 (version 1809) or newer</Facts>
            <p>Windows may warn about an unknown publisher. <Link href="/desktop#windows-warning" className={a}>Why, and what to do</Link></p>
          </div>
        ) : null}
        {mac ? (
          <div className="hidden flex-col gap-2 on-mac:flex">
            {notes ? <Facts file={mac}>macOS 13 Ventura or newer</Facts> : null}
            <p>Apple Silicon is M1 or later. To see your chip, open the Apple menu and choose About This Mac.</p>
            {notes ? <p>macOS blocks the app the first time. <Link href="/desktop#mac-install" className={a}>Why, and what to do</Link></p> : null}
          </div>
        ) : null}
        {linux ? (
          <div className="hidden flex-col gap-2 on-linux:flex">
            {notes ? <Facts file={linux}>{linux.megabytes} MB · Debian and Ubuntu, 64-bit Intel or AMD</Facts> : <p>For Debian and Ubuntu, 64-bit Intel or AMD.</p>}
            {notes ? <p>It installs with one command. <Link href="/desktop#linux-install" className={a}>See how</Link></p> : null}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ArrowLink href="/desktop#downloads">All downloads</ArrowLink>
          {notes ? <ArrowLink href="/changelog#desktop">What&apos;s new</ArrowLink> : null}
        </div>
      </div>
    </div>
  );
}
