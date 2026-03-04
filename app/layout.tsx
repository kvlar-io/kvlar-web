import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kvlar — Bulletproof security for AI agents",
    template: "%s | Kvlar",
  },
  description:
    "Open-source policy engine and runtime security layer for AI agents. Evaluate every tool call against YAML-based security policies before execution.",
  metadataBase: new URL("https://kvlar.io"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kvlar.io",
    siteName: "Kvlar",
    title: "Kvlar — Bulletproof security for AI agents",
    description:
      "Open-source policy engine and runtime security layer for AI agents. Evaluate every tool call against YAML-based security policies before execution.",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kvlar — Bulletproof security for AI agents",
    description:
      "Open-source policy engine and runtime security layer for AI agents.",
    site: "@kvlar_io",
    images: ["/og"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          defer
          data-domain="kvlar.io"
          src="https://plausible.io/js/script.js"
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
