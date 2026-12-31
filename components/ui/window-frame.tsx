import Image, { type StaticImageData } from "next/image";

export function WindowFrame({
  src, alt, title, priority = false, sizes = "(min-width: 1024px) 660px, 100vw", className = "shadow-md",
}: { src: StaticImageData; alt: string; title: string; priority?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-surface ${className}`}>
      <div className="flex items-center justify-between border-b border-line bg-surface-alt px-4 py-2.5" aria-hidden="true">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-line" />)}
        </span>
        <span className="text-label font-medium text-muted">{title}</span>
        <span className="w-10" />
      </div>
      <Image src={src} alt={alt} sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} className="block h-auto w-full" />
    </div>
  );
}
