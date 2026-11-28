import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saparudin Buhori — Informatics Educator & Web Developer",
  description:
    "Personal portfolio of Saparudin Buhori, an Informatics educator, software engineering teacher, and web development enthusiast based in Bandung, Indonesia.",
  keywords: [
    "Saparudin Buhori",
    "Informatics Educator",
    "Guru RPL",
    "Web Developer",
    "UI/UX Enthusiast",
    "Bandung",
    "Portfolio",
    "SMK IT Al-Hidayah",
    "SMK Riyadlut Tauhid",
  ],
  authors: [{ name: "Saparudin Buhori" }],
  creator: "Saparudin Buhori",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://saparudinbuhori.dev",
    title: "Saparudin Buhori — Informatics Educator & Web Developer",
    description:
      "Personal portfolio of Saparudin Buhori, an Informatics educator, software engineering teacher, and web development enthusiast based in Bandung, Indonesia.",
    siteName: "Saparudin Buhori Portfolio",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#00384B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#002B3A] text-[#F5F7FA] font-sans antialiased selection:bg-[#42C8E5] selection:text-[#031E2C]">
        {children}
      </body>
    </html>
  );
}
