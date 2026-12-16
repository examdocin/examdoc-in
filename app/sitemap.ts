import type { MetadataRoute } from "next";
import { EXAMS } from "@/data/exams";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.examdoc.in";
  const lastModified = new Date();

  const hubEntries: MetadataRoute.Sitemap = [
    "/photo-maker",
    "/sign-and-thumb",
    "/doc-scanner",
    "/pdf-compressor",
    "/merge-pdf",
    "/split-pdf",
    "/all-exams"
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "daily",
    priority: 0.95
  }));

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
    priority: 0.3
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0
    },
    ...hubEntries,
    ...examEntries,
    ...infoPages
  ];
}
