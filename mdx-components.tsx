import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import { Callout, Keys } from "@/components/docs/callout";
import { ModeTable } from "@/components/docs/mode-table";
import { CopyButton } from "@/components/ui/copy-button";
import { InstallTabs } from "@/components/ui/install-tabs";

const shells = new Set(["bash", "sh", "powershell"]);

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function CodeBlock({ children }: { children?: ReactNode }) {
  const code = Children.toArray(children)[0];
  const className = isValidElement<{ className?: string }>(code) ? code.props.className ?? "" : "";
  const language = /language-(\S+)/.exec(className)?.[1] ?? "text";
  const text = textOf(code).trimEnd();
  return (
    <div className="my-5 overflow-hidden rounded-control border border-line bg-code-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-alt px-3.5 py-2">
        <span className="font-mono text-code text-muted">{shells.has(language) ? "Terminal" : language === "text" ? "In h-chat" : language}</span>
        <CopyButton text={text} label="Copy code" />
      </div>
      <pre className="overflow-x-auto px-3.5 py-3 font-mono text-code" tabIndex={0}><code>{text}</code></pre>
    </div>
  );
}

const components: MDXComponents = {
  h2: ({ children, id }) => (
    <h2 id={id} className="group mt-12 mb-4 font-display text-title font-semibold">
      <a href={`#${id}`} className="hover:underline">{children}</a>
    </h2>
  ),
  h3: (props) => <h3 className="mt-8 mb-3 font-display text-[1.125rem] font-semibold" {...props} />,
  p: (props) => <p className="my-4 text-body text-pretty text-muted" {...props} />,
  ul: (props) => <ul className="my-4 flex list-disc flex-col gap-2 pl-5 text-body text-muted marker:text-gold" {...props} />,
  ol: (props) => <ol className="my-4 flex list-decimal flex-col gap-2 pl-5 text-body text-muted marker:text-gold-text" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  a: ({ href = "", children }) => {
    const cls = "text-gold-text underline underline-offset-2 hover:text-ink";
    return href.startsWith("http") ? <a href={href} rel="noopener" className={cls}>{children}</a> : <Link href={href} className={cls}>{children}</Link>;
  },
  code: (props) => <code className="rounded-sm bg-code-surface px-1 py-0.5 font-mono text-[0.875em] text-ink [overflow-wrap:anywhere]" {...props} />,
  pre: CodeBlock,
  table: (props) => (
    <div className="my-5 overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0} role="region" aria-label="Table">
      <table className="w-full text-left text-body" {...props} />
    </div>
  ),
  thead: (props) => <thead className="border-b border-line bg-surface-alt text-label" {...props} />,
  tr: (props) => <tr className="border-b border-line last:border-b-0" {...props} />,
  th: (props) => <th scope="col" className="px-4 py-3 font-semibold" {...props} />,
  td: (props) => <td className="min-w-40 px-4 py-3 align-top text-muted" {...props} />,
  Callout,
  Keys,
  ModeTable,
  InstallTabs,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
