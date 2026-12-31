import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { allRoutes, ogName } from "@/lib/routes";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => allRoutes.map((r) => ({ name: `${ogName(r.path)}.png` }));

const font = (weight: 500 | 700) =>
  readFile(path.join(process.cwd(), `node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-${weight}-normal.woff`));

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const route = allRoutes.find((r) => `${ogName(r.path)}.png` === name);
  if (!route) return new Response("Not found", { status: 404 });
  const [medium, bold] = await Promise.all([font(500), font(700)]);

  const heading = route.path === "/" ? site.tagline : route.title.replace(" | Docs", "");
  const label = route.path.startsWith("/docs") ? "Documentation" : route.path === "/" ? "AI coding agent" : site.name;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#FBF9F4", color: "#14213D", fontFamily: "Space Grotesk", borderBottom: "16px solid #B8963E" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: -16 }}>
          <svg width="92" height="88" viewBox="16 14.5 96 92" fill="none">
            <path d="M64 18Q65.3 24.7 71 26Q65.3 27.3 64 34Q62.7 27.3 57 26Q62.7 24.7 64 18Z" fill="#E9B549" />
            <path d="M50 33.8A23 8.5 0 0 0 47.5 46.4M78 33.8A23 8.5 0 0 1 80.5 46.4" stroke="#E9B549" strokeWidth="6.5" strokeLinecap="round" />
            <rect x="41.25" y="53" width="11.75" height="50" rx="3" fill="#102040" />
            <rect x="75" y="53" width="11.75" height="50" rx="3" fill="#102040" />
            <rect x="52" y="71.75" width="24" height="10.75" fill="#102040" />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>Hieries<span style={{ color: "#83661E" }}>Code</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#83661E" }}>{label}</div>
          <div style={{ display: "flex", fontSize: heading.length > 34 ? 68 : 88, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em", maxWidth: 1000 }}>{heading}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: "#5B6478" }}>{new URL(site.url).host}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
