import { links } from "./site";

/** A published desktop release on GitHub. They are the source for the download button and the desktop changelog. */
export interface DesktopRelease {
  version: string;
  /** ISO date, without the time. */
  date: string;
  url: string;
  summary: string;
  groups: { title: string; items: string[] }[];
  download: { url: string; megabytes: number } | null;
}

/** How long a page may be old, in seconds. A new release shows up without deploying the site. */
const REVALIDATE = 600;
const API = "https://api.github.com/repos/Masood-zone/HieriesCode/releases?per_page=50";
const TAG = /^desktop-v(\d+\.\d+\.\d+)$/;

interface GithubRelease {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  body: string | null;
  assets: { name: string; size: number; browser_download_url: string }[];
}

/** Release notes as written in desktop/CHANGELOG.md: a summary, then "### Added" and "### Updated" lists. Other sections stay on GitHub. */
function parseNotes(body: string) {
  const [intro = "", ...sections] = body.replaceAll("\r\n", "\n").split(/^### /m);
  const groups = sections.flatMap((section) => {
    const [title = "", ...lines] = section.split("\n");
    const items = lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim());
    return /^(Added|Updated|Fixed)$/.test(title.trim()) && items.length ? [{ title: title.trim(), items }] : [];
  });
  return { summary: intro.trim(), groups };
}

/** Published desktop releases, newest first. Empty while there are none. */
export async function getDesktopReleases(): Promise<DesktopRelease[]> {
  // Optional: without a token GitHub allows 60 requests an hour per address, which hosts share.
  const token = process.env.GITHUB_TOKEN;
  const headers = { accept: "application/vnd.github+json", ...(token ? { authorization: `Bearer ${token}` } : {}) };
  const res = await fetch(API, { headers, next: { revalidate: REVALIDATE } }).catch(() => null);
  if (!res?.ok) {
    // At runtime an error keeps the last good page. A build has none to keep, so it continues without releases.
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw new Error(`GitHub releases: ${res ? `HTTP ${res.status}` : "no answer"}`);
  }
  const list = (await res.json()) as GithubRelease[];
  return list.flatMap((r) => {
    const version = TAG.exec(r.tag_name)?.[1];
    if (!version || r.draft || r.prerelease) return [];
    const setup = r.assets.find((a) => /^HieriesCode-Setup-.*-x64\.exe$/.test(a.name));
    return [{
      version,
      date: r.published_at.slice(0, 10),
      url: `${links.github}/releases/tag/${r.tag_name}`,
      ...parseNotes(r.body ?? ""),
      download: setup ? { url: setup.browser_download_url, megabytes: Math.round(setup.size / 1_000_000) } : null,
    }];
  });
}

/** The newest release people can download, or null before the first one. */
export const getDesktopDownload = async () => (await getDesktopReleases()).find((r) => r.download) ?? null;
