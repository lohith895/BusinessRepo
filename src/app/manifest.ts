import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BusinessRepo — Custom Software, Web, SEO & IT Solutions",
    short_name: "BusinessRepo",
    description:
      "Custom POS, ERP, websites, mobile apps, digital marketing & SEO services built for growing businesses — plus end-to-end IT & engineering development.",
    start_url: "/",
    display: "standalone",
    background_color: "#03060E",
    theme_color: "#03060E",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
