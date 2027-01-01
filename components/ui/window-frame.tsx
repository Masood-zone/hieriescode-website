import { preload } from "react-dom";

const WIDTHS = [828, 1440, 2560];
export type Screenshot = "app-home" | "changes" | "permission" | "plan" | "session";

/** The real Windows app, in the visitor's theme. It has its own title bar, so nothing is drawn around it. Lazy, so only the visible one loads. */
export function AppScreenshot({ alt, sizes, className = "" }: { alt: string; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      {(["light", "dark"] as const).map((theme) => (
        // eslint-disable-next-line @next/next/no-img-element -- already resized and compressed
        <img key={theme} src={`/screenshots/windows-${theme}-1440.webp`} srcSet={[828, 1440, 2160].map((w) => `/screenshots/windows-${theme}-${w}.webp ${w}w`).join(", ")} sizes={sizes} width={2160} height={1215} alt={alt} loading="lazy" decoding="async" className={`h-auto w-full ${theme === "light" ? "block dark:hidden" : "hidden dark:block"}`} />
      ))}
    </div>
  );
}

/** An app screenshot in a window. The pictures are ready-made files, so nothing has to be generated on request. */
export function WindowFrame({
  src, alt, title, priority = false, sizes = "(min-width: 1024px) 660px, 100vw", className = "shadow-md",
}: { src: Screenshot; alt: string; title: string; priority?: boolean; sizes?: string; className?: string }) {
  const file = (w: number) => `/screenshots/${src}-${w}.webp`;
  const srcSet = WIDTHS.map((w) => `${file(w)} ${w}w`).join(", ");
  if (priority) preload(file(1440), { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });

  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      <div className="flex items-center justify-between border-b border-line bg-surface-alt px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-line" />)}
        </span>
        <span className="text-label font-medium text-muted">{title}</span>
        <span className="w-10" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- already resized and compressed */}
      <img src={file(1440)} srcSet={srcSet} sizes={sizes} width={2560} height={1600} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className="block h-auto w-full dark:brightness-90" />
    </div>
  );
}
