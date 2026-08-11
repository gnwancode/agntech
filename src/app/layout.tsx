import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/ThemeScript";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const SITE_URL = (process.env.PUBLIC_BASE_URL || "http://localhost:3000").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "agntech - Digital Tools for Tech Enthusiast",
  description:
    "Explore agntech's digital products - AI tools, trading bots, OSINT utilities, and more. Pay securely via Midtrans.",
  keywords: "agntech, digital products, AI tools, OSINT, trading bot, vibe coding",
  openGraph: {
    title: "agntech - Digital Tools for Tech Enthusiast",
    description: "AI tools, trading bots, OSINT utilities, dan resource coding. Bayar sekali, pakai selamanya.",
    type: "website",
    url: SITE_URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "agntech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "agntech - Digital Tools for Tech Enthusiast",
    description: "AI tools, trading bots, OSINT utilities, dan resource coding.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-[var(--color-surface)] text-[var(--color-text)] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
