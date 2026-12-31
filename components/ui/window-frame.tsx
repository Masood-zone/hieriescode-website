import { preload } from "react-dom";

const WIDTHS = [828, 1440, 2560];
export type Screenshot = "app-home" | "changes" | "permission" | "plan" | "session";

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
