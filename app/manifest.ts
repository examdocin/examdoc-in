import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ExamDoc — Govt Exam Photo, Signature & Doc Scanner",
    short_name: "ExamDoc",
    description:
      "Free 100% browser-private photo resizer, signature cropper, AI document scanner, and under-100KB PDF compressor for SSC, RRB, UPSC, IBPS, NEET, and PAN.",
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
