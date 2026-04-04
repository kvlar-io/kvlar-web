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
    default: "Kvlar — AI Agent Firewall | Runtime Security for AI Agents",
    template: "%s | Kvlar",
  },
  description:
    "Open-source AI Agent Firewall and policy engine. Evaluate every tool call against security rules before execution. Addresses OWASP LLM Top 10 Excessive Agency risk.",
  metadataBase: new URL("https://kvlar.io"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kvlar.io",
    siteName: "Kvlar",
    title: "Kvlar — AI Agent Firewall | Runtime Security for AI Agents",
    description:
      "Open-source AI Agent Firewall and policy engine. Evaluate every tool call against security rules before execution. Addresses OWASP LLM Top 10 Excessive Agency risk.",
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kvlar — AI Agent Firewall | Runtime Security for AI Agents",
    description:
      "Open-source AI Agent Firewall. Evaluate every tool call against security rules before execution.",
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
