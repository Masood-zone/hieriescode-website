import { MotionProvider } from "@/components/motion/provider";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { JsonLd } from "@/components/ui/json-ld";
import { osScript } from "@/lib/os";
import { siteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { themeColors, themeScript } from "@/lib/theme";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.company }],
  creator: site.company,
  robots: site.indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <head><script dangerouslySetInnerHTML={{ __html: `${themeScript};${osScript}` }} /></head>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-control focus:bg-action focus:px-4 focus:py-2 focus:text-label focus:text-on-action">
          Skip to content
        </a>
        <noscript><style>{"[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style></noscript>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <JsonLd data={siteJsonLd} />
      </body>
    </html>
  );
}
