import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "AD Overseas | Seamless Trade, Endless Growth",
  description:
    "Nagpur-headquartered Indian agricultural export-import house backed by 10,000+ PAN India farmers and our Dubai hub Valor Associates LLC. Exporting Basmati rice, spices, pulses, cereals, semi-husked coconuts, fresh vegetables, and fruits.",
  keywords: [
    "AD Overseas",
    "Indian agricultural exports",
    "1121 Basmati rice exporter",
    "Nagpur oranges export",
    "Indian spices exporter",
    "Valor Associates LLC Dubai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0f14] text-[#f4f1ea] selection:bg-[#e86a17]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
