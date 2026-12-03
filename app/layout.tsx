import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monwabisi Gasebone - Portfolio",
  description:
    "My personal portfolio website showcasing my projects, skills, and experience as a developer.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-snow antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-4 text-sm text-muted">
            <a href="https://github.com/nwabii-cpu" className="hover:text-brand-dark hover:underline">
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/in/monwabisi-gasebone-338847279"
              className="hover:text-brand-dark hover:underline"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href="/cv.docx" download="Monwabisi_Gasebone_CV.docx" className="hover:text-brand-dark hover:underline">
              CV
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/admin/login" className="hover:text-brand-dark hover:underline">
              Admin login
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
