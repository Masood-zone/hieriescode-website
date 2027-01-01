/** The site's public address. Change it in one place: the NEXT_PUBLIC_SITE_URL variable. */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const PACKAGE = "@hieriestechcompany/hierieschat-cli";

export const site = {
  name: "HieriesCode",
  company: "HieriesTech",
  url: resolveSiteUrl(),
  tagline: "Your personal coding agent, building the world with you.",
  description:
    "HieriesCode is an AI coding agent for your desktop, your terminal and your browser. It reads your project, edits files and asks before risky commands.",
  /** Preview deployments must stay out of search results. */
  indexable: process.env.VERCEL_ENV !== "preview",
} as const;

export const links = {
  github: "https://github.com/Masood-zone/HieriesCode",
  license: "https://github.com/Masood-zone/HieriesCode/blob/main/LICENSE",
  company: "https://github.com/Masood-zone",
  npm: `https://www.npmjs.com/package/${PACKAGE}`,
  chat: "https://hierieschatmobile.vercel.app",
  nvidia: "https://build.nvidia.com",
  editDocs: "https://github.com/Masood-zone/hieriescode-website/edit/main/content/docs",
} as const;

export const install = {
  npm: `npm install -g ${PACKAGE}`,
  pnpm: `pnpm add -g ${PACKAGE}`,
  yarn: `yarn global add ${PACKAGE}`,
} as const;

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;
