import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { INDEXING_ENABLED, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZaslužimVeč – zadovoljstvo zaposlenih, primerjano javno",
    template: "%s | ZaslužimVeč",
  },
  description:
    "Anonimne, strukturirane ocene zaposlenih o časovni svobodi, finančni varnosti, obljubah in vodenju. Prototip z demo podatki.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "sl_SI",
    siteName: SITE_NAME,
    title: "ZaslužimVeč – zadovoljstvo zaposlenih, primerjano javno",
    description:
      "Poglejte, kakšno je delo v podjetju v resnici – po besedah zaposlenih. Prototip z demo podatki.",
  },
  robots: { index: INDEXING_ENABLED, follow: INDEXING_ENABLED },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sl-SI" className={inter.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#vsebina"
          className="sr-only z-50 rounded-pill bg-surface px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Preskoči na vsebino
        </a>
        <DemoBanner />
        <SiteHeader />
        <main id="vsebina" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
