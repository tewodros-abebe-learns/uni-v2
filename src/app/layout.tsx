import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uni.Note",
  description: "An intelligent academic knowledge base with KaTeX and Markdown support.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
  openGraph: { title: "Uni.Note", description: "An intelligent academic knowledge base with KaTeX and Markdown support." },
  appleWebApp: { capable: true, title: "Uni.Note", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#131314",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><div id="root">{children}</div></body>
    </html>
  );
}
