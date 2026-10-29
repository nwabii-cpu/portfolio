import type { Metadata } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import {"./global.css"}
import SiteHeader from "@/components/SiteHeader"; 


const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monwabisi Gasebone - Portfolio",
  description: "My personal portfolio website showcasing my projects, skills, and experience as a developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased"></body>
      <SiteHeader />
      <main className="flex-1">
        <Suspense
        fallback={
          <p className="mx-auto max-w-3xl px-4 py-8 text-muted">Loading…</p>
            }
            >
          {children}
          </main>
          <footer className = "border-t border-line">
            <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-4 text-sm text-muted">
            <a href="https://github.com/nwabii-cpu" className="hover:text-brand-dark hover:underline">GitHub</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/monwabisi-gasebone-338847279" className="hover:text-brand-dark hover:underline">LinkedIn</a>
            <span aria-hidden="true">·</span>
            <a href="/cv.pdf" download className="hover:text-brand-dark hover:underline">CV</a>
          </div>
        </footer>
      </body>
    </html>
  );
}