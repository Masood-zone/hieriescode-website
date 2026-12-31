// Checks the built site: run `pnpm build` first, then `pnpm check:site`.
// Starts the production server, crawls every page from the sitemap and every internal
// link, and fails on broken links, missing anchors or incomplete SEO tags.
// Pass a URL to check a deployed site instead: pnpm check:site https://example.com
import { spawn } from "node:child_process";

const PORT = 4173;
const remote = process.argv[2]?.replace(/\/+$/, "");
const base = remote ?? `http://localhost:${PORT}`;
const problems = [];
const fail = (page, message) => problems.push(`${page}: ${message}`);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), decode(m[2])]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));

async function startServer() {
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: ["ignore", "ignore", "inherit"] });
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw new Error(`The server stopped. Is port ${PORT} in use, or is the build missing?`);
    try {
      await fetch(base);
      return server;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  server.kill();
  throw new Error("The server did not start within 15 seconds.");
}

async function check() {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  if (!listed.length) throw new Error("The sitemap is empty.");
  const siteOrigin = listed[0].origin;
  const sitemapPaths = new Set(listed.map((u) => u.pathname));

  const pages = new Map(); // path -> { ids }
  const links = []; // [from, path, hash]
  const assets = new Map(); // path -> page that uses it
  const seen = { title: new Map(), description: new Map() };
  let queue = [...sitemapPaths];

  while (queue.length) {
    const batch = queue.splice(0, 8);
    await Promise.all(batch.map(async (path) => {
      if (pages.has(path)) return;
      pages.set(path, { ids: new Set() });
      const res = await fetch(base + path);
      if (res.status !== 200) return fail(path, `returned ${res.status}`);
      if (!res.headers.get("content-type")?.includes("text/html")) return;
      const html = await res.text();
      // Only what the visitor gets: ignore the framework's inline data, keep JSON-LD.
      const body = html.replace(/<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>/gi, "");
      pages.get(path).ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])));

      if (!sitemapPaths.has(path)) fail(path, "is linked but not in the sitemap");
      if (/heireis/i.test(html)) fail(path, "uses the old spelling of the brand");

      const metas = tags(body, "meta");
      const meta = (key) => metas.find((m) => m.name === key || m.property === key)?.content;
      const title = decode(/<title>([^<]*)<\/title>/.exec(body)?.[1] ?? "");
      const description = meta("description") ?? "";
      for (const [kind, value] of Object.entries({ title, description })) {
        if (!value) fail(path, `has no ${kind}`);
        else if (seen[kind].has(value)) fail(path, `has the same ${kind} as ${seen[kind].get(value)}`);
        seen[kind].set(value, path);
      }
      if (title.length > 70) fail(path, `title is ${title.length} characters`);
      if (description.length < 50 || description.length > 170) fail(path, `description is ${description.length} characters`);

      const canonical = tags(body, "link").find((l) => l.rel === "canonical")?.href;
      if (!canonical) fail(path, "has no canonical link");
      else if (new URL(canonical).origin !== siteOrigin || new URL(canonical).pathname !== path) fail(path, `canonical points to ${canonical}`);

      for (const key of ["og:title", "og:description", "og:url", "og:image", "og:image:alt", "twitter:card", "twitter:image"]) if (!meta(key)) fail(path, `has no ${key}`);
      if (meta("og:image")) assets.set(new URL(meta("og:image"), siteOrigin).pathname, path);

      const h1 = body.match(/<h1\b/g)?.length ?? 0;
      if (h1 !== 1) fail(path, `has ${h1} h1 headings`);
      const levels = [...body.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
      levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) fail(path, `heading level jumps from h${levels[i - 1]} to h${l}`); });

      const ld = [...body.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
      if (!ld.length) fail(path, "has no structured data");
      for (const [, json] of ld) {
        try {
          const data = JSON.parse(json);
          if (data["@context"] !== "https://schema.org") fail(path, "has structured data without a schema.org context");
        } catch {
          fail(path, "has invalid JSON-LD");
        }
      }

      for (const img of tags(body, "img")) {
        if (img.alt === undefined) fail(path, `image without alt text: ${img.src}`);
        for (const src of [img.src, ...(img.srcset ?? "").split(",").map((s) => s.trim().split(" ")[0])]) if (src?.startsWith("/")) assets.set(src, path);
      }
      for (const a of tags(body, "a")) {
        if (!a.href) { fail(path, "has a link without an address"); continue; }
        const url = new URL(a.href, siteOrigin + path);
        if (url.origin !== siteOrigin) continue;
        links.push([path, url.pathname, decodeURIComponent(url.hash.slice(1))]);
        if (!pages.has(url.pathname)) queue.push(url.pathname);
      }
    }));
  }

  for (const [from, path, hash] of links) if (hash && !pages.get(path)?.ids.has(hash)) fail(from, `links to ${path}#${hash}, which does not exist`);

  for (const path of ["/robots.txt", "/manifest.webmanifest", "/llms.txt", "/search-index.json", "/favicon.ico"]) assets.set(path, "site");
  const search = await (await fetch(`${base}/search-index.json`)).json();
  for (const entry of search) {
    const [path, hash] = entry.url.split("#");
    if (!pages.has(path) || (hash && !pages.get(path).ids.has(hash))) fail("search", `points to ${entry.url}, which does not exist`);
  }
  const list = [...assets];
  while (list.length) {
    await Promise.all(list.splice(0, 6).map(async ([path, from]) => {
      const res = await fetch(base + path);
      await res.arrayBuffer();
      if (!res.ok) fail(from, `${path} returned ${res.status}`);
    }));
  }
  const missing = await fetch(`${base}/this-page-does-not-exist`);
  if (missing.status !== 404) fail("404", `unknown pages return ${missing.status}`);

  return `${pages.size} pages, ${links.length} internal links, ${assets.size} files, ${search.length} search entries`;
}

const server = remote ? null : await startServer();
try {
  const summary = await check();
  console.log(`Checked ${summary}.`);
  if (problems.length) {
    console.error(`\n${problems.length} problems:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    process.exitCode = 1;
  } else console.log("No problems found.");
} finally {
  server?.kill();
}
