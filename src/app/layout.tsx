import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { siteConfig } from "@/config/site.config";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = siteConfig.business.domain || "https://www.ashainfinityglobal.com";
const gscToken =
  siteConfig.features.googleSiteVerification ||
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
  "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Asha Infinity Global | Global Trading, Export & Import from India",
    template: "%s | Asha Infinity Global",
  },
  description:
    "Nagpur-based import and export house supplying agricultural produce, food products, FMCG, electrical equipment, and utility infrastructure hardware worldwide.",
  keywords: [
    "Asha Infinity Global",
    "Indian export company Nagpur",
    "agricultural exporter India",
    "coconut exporter India",
    "basmati rice exporter",
    "spices and pulses export",
    "electrical equipment supply India",
    "utility poles exporter India",
    "import export consultancy Nagpur",
    "FOB CIF export India",
  ],
  authors: [{ name: siteConfig.business.founder }],
  creator: siteConfig.business.name,
  publisher: siteConfig.business.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.business.name,
    title: "Asha Infinity Global | Indian Products. Global Trade.",
    description:
      "Sourcing and export coordination for agricultural produce, consumer goods, electrical equipment, and utility infrastructure supplies from India.",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Asha Infinity Global international trading and logistics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asha Infinity Global | Indian Products. Global Trade.",
    description:
      "Nagpur-based export house supplying agricultural produce, FMCG, electrical equipment, and utility infrastructure supplies worldwide.",
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: gscToken ? { google: gscToken } : undefined,
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#17232D] selection:bg-[#B8924A]/20 selection:text-[#081E32]">
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
