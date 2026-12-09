import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Martian_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

// Google merged Big Shoulders Display into Big Shoulders; opsz 72 is the Display cut (set in globals.css).
const disp = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--f-disp", display: "swap", adjustFontFallback: false });
const body = Schibsted_Grotesk({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const mono = Martian_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

const title = `${profile.name}, ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.intro,
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description: profile.intro,
    url: profile.siteUrl,
    siteName: profile.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description: profile.intro },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

// Hide the hero until its intro runs, only when motion is allowed. Falls back to visible after 4s.
const preMotion = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('mo');setTimeout(function(){d.classList.remove('mo')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${disp.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preMotion }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
