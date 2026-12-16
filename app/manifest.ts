import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ExamDoc",
    short_name: "ExamDoc",
    description:
      "Free 100% browser-private PDF resizer, merge & split PDF, online doc scanner, SSC photo resizer, and signature resizer.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FA",
    theme_color: "#2864E8",
    orientation: "portrait-primary",
    categories: ["utilities", "productivity", "education"],
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };
}
