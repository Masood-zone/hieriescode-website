# HieriesCode website

**Live site:** https://hieriescodesite.vercel.app

The official website and documentation for [HieriesCode](https://github.com/Masood-zone/HieriesCode): the HieriesChat CLI, the hosted H-chat and the HieriesCode desktop app.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and MDX. Every page is static; the ones that show desktop releases refresh themselves every 10 minutes.

## Run it

You need Node.js 20.12 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

| Command | What it does |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Build for production |
| `pnpm lint` / `pnpm typecheck` | Check the code |
| `pnpm check:site` | Crawl the built site for broken links, missing anchors and SEO gaps (run `pnpm build` first) |

## Where things are

| Path | What it holds |
|---|---|
| `lib/site.ts` | Name, address, external links and the install command |
| `lib/routes.ts` | Title and description of every page |
| `lib/docs.ts` | Docs pages, their order and descriptions |
| `lib/changelog.ts` | CLI releases, copied from the CLI's `web/src/changelog.ts` |
| `lib/releases.ts` | Desktop releases, read from GitHub Releases (tags `desktop-v1.2.3`): one download per system, from the newest release that has its file |
| `lib/os.ts` | Finds the visitor's system in the browser, so the download buttons fit it |
| `content/docs/` | The docs, one MDX file per page |
| `components/` | `ui`, `layout`, `marketing`, `docs` and `motion` (animation) components |
| `public/screenshots/` | App pictures, ready-made at three widths |
| `app/globals.css` | Design tokens for the light and dark themes |

Metadata, the sitemap, social images, `llms.txt` and docs search are all generated from these files.

Stop `pnpm start` before you rebuild. A running server can write old pages back into the new build.

**Add a docs page:** create `content/docs/<slug>.mdx`, starting at `##`, and add an entry to `lib/docs.ts`.

**Add a page:** create it in `app/`, add an entry to `lib/routes.ts`, and export `pageMetadata(routes.<name>)`.

**Change the address:** set `NEXT_PUBLIC_SITE_URL`. On Vercel it defaults to the project's production domain. Preview deployments are never indexed.

## Writing

Short, plain sentences. No hype and no made-up numbers. State only what the product does today. The name is spelled **HieriesCode**.

## License

MIT
