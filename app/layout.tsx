import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahsankhizar.me"),
  title: "Ahsan Khizar | Applied AI & Python Backend Engineer",
  description:
    "AI backends that don't break. Production Python and AI systems with human review gates, including VeriVox (0.497% EER) and DocuSync (24/24 tests).",
  authors: [{ name: "Ahsan Khizar", url: "https://ahsankhizar.me" }],
  alternates: {
    canonical: "https://ahsankhizar.me/",
  },
  openGraph: {
    type: "website",
    url: "https://ahsankhizar.me/",
    siteName: "Ahsan Khizar",
    title: "Ahsan Khizar | Applied AI & Python Backend Engineer",
    description:
      "Production Python and AI systems with human review gates, including VeriVox (0.497% EER) and DocuSync (24/24 tests).",
    images: [
      {
        url: "https://ahsankhizar.me/og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Ahsan Khizar | Applied AI & Python Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahsan Khizar | Applied AI & Python Backend Engineer",
    description:
      "AI backends that don't break. Production Python and AI systems with human review gates.",
    images: ["https://ahsankhizar.me/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased bg-[#141619]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#141619] text-[#FCFCFC] font-sans overflow-x-hidden selection:bg-[#054960] selection:text-[#FCFCFC]">
        <SiteNavbar />
        {children}
      </body>
    </html>
  );
}
