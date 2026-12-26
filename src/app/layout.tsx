import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { siteConfig } from "@/config/site.config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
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
    default: "Asha Infinity Global | Global Trading, Export & Import from Nagpur",
    template: "%s | Asha Infinity Global",
  },
  description:
    "Registered Indian import-export house in Nagpur (GSTIN: 27CJFPJ8491N1ZE). Supplying coconuts, fresh fruits, vegetables, spices, rice, pulses, grains, FMCG, electronics & utility infrastructure globally.",
  keywords: [
    "Asha Infinity Global",
    "Indian exporter Nagpur",
    "agricultural export India",
    "coconut exporter India",
    "basmati rice exporter",
    "spices and pulses export",
    "electronics infrastructure supply India",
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
    title: "Asha Infinity Global | Global Trading · Export & Import",
    description:
      "Agricultural export & import plus electronics & infrastructure supplies from Nagpur, India. Sea (FCL/LCL), air & road freight with export documentation.",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Asha Infinity Global containerized export operations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asha Infinity Global | Global Trading · Export & Import",
    description:
      "Registered Indian exporter from Nagpur supplying agri produce, FMCG, electrical equipment & utility infrastructure worldwide.",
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
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f5f7fa] text-[#081f35] selection:bg-amber-100 selection:text-[#081f35]">
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
