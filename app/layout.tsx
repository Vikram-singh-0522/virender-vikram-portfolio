import type { Metadata } from "next";
import { Inter, Inter_Tight, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://virendervikramsingh.com"),
  title: { default: "Virender Vikram Singh | Digital & Product Analytics Leader", template: "%s | Virender Vikram Singh" },
  description: "Lead Digital Analytics and Product Analytics professional transforming product, marketing, and customer data into measurable business growth.",
  keywords: ["Digital Analytics Leader", "Product Analytics", "GA4", "Adobe Analytics", "BigQuery", "AI Product Management"],
  authors: [{ name: "Virender Vikram Singh" }],
  openGraph: {
    title: "Virender Vikram Singh | Analytics Leader",
    description: "Transforming product, marketing, and customer data into measurable business growth.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Virender Vikram Singh",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Virender Vikram Singh — Digital and Product Analytics Leader" }],
  },
  twitter: { card: "summary_large_image", title: "Virender Vikram Singh | Analytics Leader", description: "Digital Analytics, Product Intelligence, Experimentation, and AI.", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Virender Vikram Singh",
  jobTitle: "Lead Digital Analytics / Product Analytics",
  url: "https://virendervikramsingh.com",
  knowsAbout: ["Digital Analytics", "Product Analytics", "Google Analytics 4", "Adobe Analytics", "BigQuery", "Experimentation", "AI Product Management"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${interTight.variable} ${space.variable}`}>
        <Providers>
          <div id="top" className="noise" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script src="https://assets.adobedtm.com/cec53dfef66c/00a3c15aed3f/launch-0e7a8bd5dcd0-development.min.js" async></script>
      </body>
    </html>
  );
}
