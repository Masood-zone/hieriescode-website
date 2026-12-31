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
  const label = route.path.startsWith("/docs") ? "Documentation" : route.path === "/" ? "Free and open source" : site.name;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#FBF9F4", color: "#14213D", fontFamily: "Space Grotesk", borderBottom: "16px solid #B8963E" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="4" width="5" height="20" rx="2.5" fill="#14213D" />
            <rect x="19" y="4" width="5" height="20" rx="2.5" fill="#14213D" />
            <ellipse cx="14" cy="14" rx="11.5" ry="4.25" stroke="#B8963E" strokeWidth="2.2" />
            <rect x="4" y="12.5" width="5" height="4" fill="#14213D" />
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
