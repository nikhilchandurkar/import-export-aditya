import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Asha Infinity Global | Global Trading, Export & Import",
    short_name: "Asha Global",
    description:
      "Registered Indian import-export house in Nagpur (GSTIN: 27CJFPJ8491N1ZE). Supplying agri produce, FMCG, electronics & utility infrastructure globally.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b2a4a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
