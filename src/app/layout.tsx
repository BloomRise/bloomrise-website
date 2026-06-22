import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "BloomRise | Software Development, AI Automation & Digital Growth",
    template: "%s | BloomRise",
  },
  description: SITE.description,
  keywords: [
    "software development",
    "website development",
    "ai automation",
    "web development agency",
    "bug fixing",
    "api integration",
    "software modernization",
    "digital growth",
  ],
  authors: [{ name: "BloomRise" }],
  creator: "BloomRise",
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "BloomRise | Software Development, AI Automation & Digital Growth",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "BloomRise | Software Development, AI Automation & Digital Growth",
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  manifest: "/favicon_io/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon_io/favicon.ico",
    apple: "/favicon_io/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-bg-base font-sans text-ink-primary antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
