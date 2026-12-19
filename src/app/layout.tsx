import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  Old_Standard_TT,
  Playfair_Display,
  UnifrakturCook,
} from "next/font/google";
import { PaperShell } from "@/components/PaperShell";
import { gazetteData } from "@/data/gazette";
import "./globals.css";

const unifraktur = UnifrakturCook({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-unifraktur",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const oldStandard = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-old-standard",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E4D8B8" },
    { media: "(prefers-color-scheme: dark)", color: "#1D1A15" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(gazetteData.edition.siteUrl),
  title: {
    default: `${gazetteData.edition.title} — ${gazetteData.profile.name}`,
    template: `%s | ${gazetteData.edition.title}`,
  },
  description: `${gazetteData.profile.name} — ${gazetteData.profile.headlineRole}. ${gazetteData.profile.positioning}`,
  authors: [{ name: gazetteData.profile.name }],
  keywords: [
    "Sanjay Hariharan",
    "AI & ML Engineering",
    "Full-Stack Developer",
    "Portfolio",
    "WeatherGPT",
    "CampusPlayer",
    "KLAUS",
    "SafeEcho",
    "Coimbatore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: gazetteData.edition.title,
    title: `${gazetteData.edition.title} — ${gazetteData.profile.name}`,
    description: `${gazetteData.profile.headlineRole}. ${gazetteData.profile.positioning}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${gazetteData.edition.title} — ${gazetteData.profile.name}`,
    description: gazetteData.profile.positioning,
  },
};

// Defaults to light aged-paper edition; honors user-saved theme toggle
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('gazette-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${unifraktur.variable} ${playfair.variable} ${oldStandard.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <PaperShell>{children}</PaperShell>
      </body>
    </html>
  );
}
