import { DocsSidebar } from "@/components/docs/sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-12">
      <DocsSidebar />
      {children}
    </div>
  );
}
