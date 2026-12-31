import type { ReactNode } from "react";

const styles = {
  tip: { box: "bg-gold-tint border-line", label: "text-gold-text!", name: "Tip" },
  warning: { box: "bg-surface-alt border-danger", label: "text-danger!", name: "Warning" },
};

export function Callout({ type = "tip", children }: { type?: keyof typeof styles; children: ReactNode }) {
  const s = styles[type];
  return (
    <aside className={`my-6 rounded-lg border p-6 [&_p]:my-0 [&_p]:text-ink ${s.box}`}>
      <p className={`mb-1.5! text-label! font-semibold tracking-wide uppercase ${s.label}`}>{s.name}</p>
      {children}
    </aside>
  );
}

/** A two-column list of keyboard shortcuts. */
export function Keys({ items }: { items: [string, string][] }) {
  return (
    <dl className="my-5 grid gap-x-10 gap-y-4 rounded-lg border border-line bg-surface p-6 sm:grid-cols-2">
      {items.map(([action, keys]) => (
        <div key={action} className="flex items-center justify-between gap-4">
          <dt className="text-body text-muted">{action}</dt>
          <dd><kbd className="rounded-sm border border-line bg-surface-alt px-2 py-1 font-mono text-code whitespace-nowrap">{keys}</kbd></dd>
        </div>
      ))}
    </dl>
  );
}
