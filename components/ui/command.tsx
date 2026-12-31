import type { ReactNode } from "react";
import { CommandLine, OutputLine, TerminalLines } from "@/components/motion/terminal";
import { CopyButton } from "./copy-button";

/** A titled, copyable shell command on paper, never a black terminal. */
export function CommandBlock({ command, title = "~/projects/my-app" }: { command: string; title?: string }) {
  return (
    <div className="w-full overflow-hidden rounded-control border border-line bg-code-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-alt px-3.5 py-2">
        <span className="truncate font-mono text-code text-muted">{title}</span>
        <CopyButton text={command} />
      </div>
      <p className="px-3.5 py-3 font-mono text-code break-words">
        <Prompt />{command}
      </p>
    </div>
  );
}

export function InlineCommand({ command }: { command: string }) {
  return (
    <p className="mt-auto w-full rounded-control border border-line bg-code-surface px-3.5 py-2.5 font-mono text-code [overflow-wrap:anywhere]">
      <Prompt />{command}
    </p>
  );
}

/** A sample session: commands and their output. */
export function Terminal({ title, children, play }: { title: string; children: ReactNode; play?: boolean }) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-line bg-code-surface">
      <div className="border-b border-line bg-surface px-4 py-2.5 font-mono text-code text-muted">{title}</div>
      <TerminalLines play={play}>{children}</TerminalLines>
    </div>
  );
}
export const Prompt = () => <span className="text-gold-text select-none" aria-hidden="true">$ </span>;
export const Cmd = ({ children }: { children: ReactNode }) => <CommandLine><Prompt />{children}</CommandLine>;
export const Out = ({ children, ok }: { children: ReactNode; ok?: boolean }) => (
  <OutputLine>{ok ? <span className="text-success">✓ </span> : null}{children}</OutputLine>
);
