import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: site.url,
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    url: site.url,
    title: site.title,
    description: site.description,
    images: [site.image],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.image],
  },
  icons: { icon: "/images/studio-daiane-cardoso-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0c0b0a",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={barlow.className}>{children}</body>
    </html>
  );
}
