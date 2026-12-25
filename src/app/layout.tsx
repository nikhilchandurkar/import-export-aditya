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
  title: "Aditya Import-Export | Global Agricultural Trade",
  description:
    "Indian agricultural export-import trade portal for Basmati & Non-Basmati rice, spices, pulses, cereals, semi-husked coconuts, fresh vegetables, and fruits.",
  keywords: [
    "Aditya Import-Export",
    "Indian agricultural exports",
    "1121 Basmati rice exporter",
    "Indian spices exporter",
    "semi-husked coconuts export",
    "pulses and cereals export",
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
      <body className="min-h-full flex flex-col bg-[#faf9f6] text-[#0f233a] selection:bg-[#c85a17]/15 selection:text-[#0f233a]">
        {children}
      </body>
    </html>
  );
}
