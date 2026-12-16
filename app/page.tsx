import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import ExamDocWorkbench from "@/components/ExamDocWorkbench";
import { getExamToolMetas } from "@/data/exams";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "ExamDoc — Free PDF Resizer, Doc Scan, SSC Photo & Sign Resizer",
  description:
    "ExamDoc is India's free 100% browser-private PDF resizer (<100KB), PDF merge & split tool, online doc scanner, SSC photo resizer (20–50KB) & signature resizer.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "examdoc",
    "pdf resizer",
    "pdf resizer under 100kb",
    "pdf merge",
    "merge pdf online free",
    "split pdf",
    "doc scan",
    "doc scanner online",
    "ssc photo resizer",
    "ssc signature resizer",
    "ssc photo maker 20kb to 50kb",
    "ssc signature resize 10kb to 20kb"
  ]
});

const HOME_SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.examdoc.in/#website",
      url: "https://www.examdoc.in/",
      name: "ExamDoc",
      alternateName: ["ExamDoc India"],
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://www.examdoc.in/#organization"
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.examdoc.in/all-exams?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.examdoc.in/#organization",
      name: "ExamDoc",
      alternateName: "ExamDoc India",
      url: "https://www.examdoc.in/",
      email: "examdoc.in@gmail.com",
      areaServed: {
        "@type": "Country",
        name: "India"
      },
      sameAs: [
        "https://www.instagram.com/examdoc/",
        "https://www.youtube.com/channel/UC5ANT6YWA7kpaP6JG0Ksrtw"
      ],
      logo: {
        "@type": "ImageObject",
        url: "https://www.examdoc.in/icon.png",
        width: 192,
        height: 192
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://www.examdoc.in/#primary-navigation",
      name: "ExamDoc Core Document Tools",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "SSC & Exam Photo Resizer",
          url: "https://www.examdoc.in/photo-maker"
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "SSC Signature & Thumb Resizer",
          url: "https://www.examdoc.in/sign-and-thumb"
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Online Doc Scanner",
          url: "https://www.examdoc.in/doc-scanner"
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "PDF Resizer Under 100KB",
          url: "https://www.examdoc.in/pdf-compressor"
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Merge PDF Online",
          url: "https://www.examdoc.in/merge-pdf"
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Split PDF Online",
          url: "https://www.examdoc.in/split-pdf"
        },
        {
          "@type": "SiteNavigationElement",
          position: 7,
          name: "All Exam Tools",
          url: "https://www.examdoc.in/all-exams"
        }
      ]
    }
  ]
};

export default function HomePage() {
  const examMetas = getExamToolMetas(["photo", "webcam", "printsheet"]);

  return (
    <>
      {/* Homepage-Only WebSite + Organization + SiteNavigationElement Structured Data for Google Site Name ("ExamDoc") */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SITE_JSON_LD) }}
      />

      <ToolHubView
        examSlug="ssc-cgl-photo-resizer-20kb-to-50kb"
        canonicalUrl="https://www.examdoc.in/"
        heroLead="ExamDoc —"
        heroAccent="Exam Ready Documents."
        heroSubtitle="Free 100% browser-private SSC, UPSC, IBPS, RRB, NEET & PAN photo resizer, signature resizer, online doc scanner, and PDF resizer/merge/split suite."
        collapsedTitle="Exam Photo Specifications, Rejection Checklist & FAQs"
        isHomePage
      >
        <ExamDocWorkbench
          exams={examMetas}
          initialExamSlug="ssc-cgl-photo-resizer-20kb-to-50kb"
          hubMode="photo"
          isHomePage
        />
      </ToolHubView>
    </>
  );
}
