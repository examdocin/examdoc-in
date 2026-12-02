import type { MetadataRoute } from "next";
import { EXAMS } from "@/data/exams";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.examdoc.in";
  const lastModified = new Date();

  const examEntries: MetadataRoute.Sitemap = EXAMS.map((exam) => ({
    url: `${baseUrl}/${exam.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9
  }));

  const infoPages: MetadataRoute.Sitemap = [
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-use"
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.4
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0
    },
    ...examEntries,
    ...infoPages
  ];
}
