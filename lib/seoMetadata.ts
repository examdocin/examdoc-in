import type { Metadata } from "next";

const SITE_URL = "https://www.examdoc.in";

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

/**
 * Builds consistent per-page SEO metadata with ExamDoc siteName, en-IN hreflang,
 * accurate per-page og:url / canonical (preventing root og:url inheritance), and Twitter cards.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const socialTitle = absoluteTitle || title.includes("ExamDoc") ? title : `${title} | ExamDoc`;

  return {
    applicationName: "ExamDoc",
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "x-default": canonicalUrl
      }
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "ExamDoc",
      title: socialTitle,
      description
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description
    }
  };
}
