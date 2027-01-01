import { links } from "./site";

/** The files a desktop release can hold, with the names the app's build gives them. */
const FILES = {
  windows: (v: string) => `HieriesCode-Setup-${v}-x64.exe`,
  macArm: (v: string) => `HieriesCode-${v}-arm64.dmg`,
  macIntel: (v: string) => `HieriesCode-${v}-x64.dmg`,
  linux: (v: string) => `HieriesCode-${v}-amd64.deb`,
};
type DesktopFile = keyof typeof FILES;

export interface DesktopDownload {
  /** The file's name. */
  file: string;
  url: string;
  megabytes: number;
  version: string;
  /** The release page on GitHub. */
  releaseUrl: string;
}

/** One entry per file. Null while no published release has it. */
export type DesktopDownloads = Record<DesktopFile, DesktopDownload | null>;

/** A published desktop release on GitHub. They are the source for the download button and the desktop changelog. */
export interface DesktopRelease {
  version: string;
  /** ISO date, without the time. */
  date: string;
  url: string;
  summary: string;
  groups: { title: string; items: string[] }[];
  downloads: DesktopDownloads;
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
    const releaseUrl = `${links.github}/releases/tag/${r.tag_name}`;
    const find = (key: DesktopFile): DesktopDownload | null => {
      const file = FILES[key](version);
      const asset = r.assets.find((a) => a.name === file);
      return asset ? { file, url: asset.browser_download_url, megabytes: Math.round(asset.size / 1_000_000), version, releaseUrl } : null;
    };
    return [{
      version,
      date: r.published_at.slice(0, 10),
      url: releaseUrl,
      ...parseNotes(r.body ?? ""),
      downloads: { windows: find("windows"), macArm: find("macArm"), macIntel: find("macIntel"), linux: find("linux") },
    }];
  }).sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true }));
}

/** For each file, the newest published release that has it. So a system keeps its download when a newer release leaves it out. */
export async function getDesktopDownloads(): Promise<DesktopDownloads> {
  const releases = await getDesktopReleases();
  const newest = (key: DesktopFile) => releases.find((r) => r.downloads[key])?.downloads[key] ?? null;
  return { windows: newest("windows"), macArm: newest("macArm"), macIntel: newest("macIntel"), linux: newest("linux") };
}

/** The systems with and without a download, as text: "Windows and macOS". Null when there are none. */
export function desktopSystems(d: DesktopDownloads) {
  const systems = [["Windows", d.windows], ["macOS", d.macArm ?? d.macIntel], ["Linux", d.linux]] as const;
  const list = (ready: boolean) => new Intl.ListFormat("en-GB").format(systems.filter(([, file]) => Boolean(file) === ready).map(([name]) => name)) || null;
  return { available: list(true), upcoming: list(false) };
}
