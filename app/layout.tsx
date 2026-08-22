import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/layout/SiteChrome";
import { createConverterMetadata, SEO_PAGES } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createConverterMetadata(SEO_PAGES.home);

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-background text-foreground">
        {/* Décors de fond (halos dégradés) */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[34rem] w-[80rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-strong/20 via-brand/15 to-brand-soft/15 blur-3xl dark:from-brand-strong/15 dark:via-brand/10 dark:to-brand-soft/10" />
          <div className="absolute top-1/3 -right-48 h-96 w-96 rounded-full bg-gradient-to-tl from-brand/15 to-brand-soft/15 blur-3xl dark:from-brand/10 dark:to-brand-soft/5" />
          <div className="absolute -bottom-40 -left-48 h-96 w-96 rounded-full bg-gradient-to-tr from-brand-strong/10 to-transparent blur-3xl" />
        </div>

        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <SiteHeader />
        <main className="flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
