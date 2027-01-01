import type { ReactNode } from "react";
import { InlineCommand } from "@/components/ui/command";
import type { DesktopDownload } from "@/lib/releases";

const a = "text-gold-text underline underline-offset-2";

function Guide({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-4xl rounded-lg border border-line bg-surface p-6 lg:p-10">
      <h2 className="mb-3 font-display text-headline-sm font-bold">{title}</h2>
      <div className="flex max-w-2xl flex-col items-start gap-4 text-body text-pretty text-muted">{children}</div>
    </section>
  );
}

/** How to open the unsigned Mac app. Remove the warning once Apple has signed it. */
export function MacGuide({ download }: { download: DesktopDownload }) {
  return (
    <Guide id="mac-install" title="Install it on a Mac">
      <p>You need macOS 13 Ventura or newer. The app isn&apos;t signed by Apple yet, so macOS blocks it the first time. Download it only from this page or our <a href={download.releaseUrl} rel="noopener" className={a}>GitHub release</a>.</p>
      <ol className="list-decimal space-y-2 pl-5 marker:text-gold-text">
        <li>Open the .dmg file and drag HieriesCode to Applications.</li>
        <li>Try to open HieriesCode once. macOS says it can&apos;t be opened. Close that message.</li>
        <li>Go to <strong>System Settings</strong> &gt; <strong>Privacy &amp; Security</strong>, scroll down and choose <strong>Open Anyway</strong>.</li>
      </ol>
      <p>After that it opens like any other app.</p>
    </Guide>
  );
}

export function LinuxGuide({ download }: { download: DesktopDownload }) {
  return (
    <Guide id="linux-install" title="Install it on Debian or Ubuntu">
      <p>You need a 64-bit Intel or AMD processor. Run this in the folder you saved the file to:</p>
      <InlineCommand command={`sudo apt install ./${download.file}`} />
      <p>To add API keys you also need a system keyring, such as GNOME Keyring. Without one the app won&apos;t save a key. A model on your own computer needs no key.</p>
    </Guide>
  );
}
