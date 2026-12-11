import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Figtree } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { site, isLive } from "@/content/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DUCA Deutschland | Umwälz- und Druckerhöhungspumpen",
    template: "%s | DUCA Deutschland",
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "DUCA Deutschland",
    images: [{ url: "/site/hero-cosmo-plus.webp", width: 1800, height: 1361, alt: "DUCA COSMO+ Umwälzpumpe" }],
  },
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  robots: isLive ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1e3084",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={figtree.variable} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        {/* Hidden start states for scroll animations apply only when scripts run */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-ink"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MotionRoot />
      </body>
    </html>
  );
}
