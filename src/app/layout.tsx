import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { AtmosphereProvider } from "@/components/AtmosphereProvider";
import { Header } from "@/components/Header";
import { ATMOSPHERE_PREPAINT_SCRIPT } from "@/lib/atmosphere";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ye Htet San — Fieldwork | Full-Stack Software Engineer",
    template: "%s · Fieldwork",
  },
  description:
    "Ye Htet San is a full-stack software engineer in Yangon, Myanmar. I build for real people — from a Valentine's gift for someone I love to software that businesses run on.",
  keywords: [
    "Ye Htet San",
    "Full Stack Software Engineer",
    "TypeScript",
    "React",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "Yangon",
    "Myanmar",
    "Portfolio",
  ],
  authors: [{ name: "Ye Htet San" }],
  creator: "Ye Htet San",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Ye Htet San — Fieldwork | Full-Stack Software Engineer",
    description:
      "I build for real people — from a Valentine's gift for someone I love to software that businesses run on. Eleven projects and a living illustrated countryside by Ye Htet San.",
    siteName: "Fieldwork — Ye Htet San",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fieldwork — Calm software for complicated work. Ye Htet San, full-stack software engineer in Yangon.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ye Htet San — Fieldwork | Full-Stack Software Engineer",
    description:
      "I build for real people — from a Valentine's gift for someone I love to software that businesses run on.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8fc2d8",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ATMOSPHERE_PREPAINT_SCRIPT }} />
      </head>
      <body>
        <AtmosphereProvider>
          <Header />
          {children}
        </AtmosphereProvider>
      </body>
    </html>
  );
}
