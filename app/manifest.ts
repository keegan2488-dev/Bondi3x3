import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Perth Swell",
    short_name: "Perth 3x3",
    description: "Perth Swell is a professional 3x3 team built in Perth. Australia's four highest-ranked men.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070A",
    theme_color: "#05070A",
    icons: [
      { src: "/favicon.ico?v=ps", sizes: "48x48", type: "image/x-icon" },
      { src: "/icon.svg?v=ps", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png?v=ps", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=ps", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png?v=ps", sizes: "180x180", type: "image/png" },
    ],
  };
}
