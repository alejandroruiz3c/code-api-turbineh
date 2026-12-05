import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactBanner } from "@/components/contact-email";
import { Logo } from "@/components/logo";
import { ProductNav } from "@/components/product-nav";
import "./globals.css";

const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "yesAI for Builders",
  description:
    "Secured software flows: verified capabilities for TypeScript, Next.js, PostgreSQL and Drizzle, ready to integrate — as a downloadable package or as a verified pull request into your repository. Open-source library (Apache-2.0).",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <head>
        <link
          rel="preload"
          href="/fonts/Geist-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-blue focus:px-3 focus:py-1 focus:text-white"
        >
          Skip to content
        </a>
        <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link
            href="/"
            className="flex items-center gap-3 text-ink"
            aria-label="yesAI for Builders · Home"
          >
            <Logo />
            <span className="eyebrow hidden sm:inline">for Builders</span>
          </Link>
          <ProductNav />
        </header>
        {/* ADR-0074: asks a workspace without a contact email for one, once per visit. */}
        <ContactBanner />
        <div id="main">{children}</div>
        <footer className="mx-auto mt-24 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-line px-6 py-8 text-xs text-muted">
          <p>yesAI · Secured software flows · open-source library (Apache-2.0)</p>
          <p>Invitation beta · European sovereign AI lab · open-weights models</p>
        </footer>
      </body>
    </html>
  );
}
