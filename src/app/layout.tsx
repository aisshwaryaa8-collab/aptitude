import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { BottomNav } from "@/components/bottom-nav";
import { TopBar } from "@/components/top-bar";

const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: { default: "Aptitude", template: "%s | Aptitude" },
  description:
    "Aptitude practice for fresher placement tests: short lessons, three levels of questions, and solutions with the fastest method.",
};

export const viewport: Viewport = {
  themeColor: "#00543e",
};

// Runs before first paint so the page never flashes the wrong theme, or a first-visit page to someone returning.
const themeScript = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("theme");
if((localStorage.getItem("aptitude.progress")||"").includes('"q":'))d.dataset.returning=""}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-action px-5 py-3 text-on-action focus:not-sr-only focus:fixed focus:px-5 focus:py-3 focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <TopBar />
        <main id="main">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
