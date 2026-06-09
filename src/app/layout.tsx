import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "agntech - Digital Tools for Tech Enthusiast",
  description:
    "Explore agntech's digital products - AI tools, trading bots, OSINT utilities, and more. Pay securely via Midtrans.",
  keywords: "agntech, digital products, AI tools, OSINT, trading bot",
  openGraph: {
    title: "agntech - Digital Tools for Tech Enthusiast",
    description: "Explore agntech's digital products - AI tools, trading bots, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[var(--color-surface)] text-[var(--color-text)] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
