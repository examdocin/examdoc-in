import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import ExamDocWorkbench from "@/components/ExamDocWorkbench";
import { getExamToolMetas } from "@/data/exams";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "SSC Photo Resizer & Passport Photo Maker (20–50KB)",
  description:
    "Free SSC photo resizer & passport photo maker (20–50KB, 200/300 DPI) for SSC CGL, GD, UPSC, IBPS, RRB, NEET & PAN with Name & Date plaque, Live Webcam & 4×6 print.",
  path: "/photo-maker",
  keywords: [
    "ssc photo resizer",
    "ssc photo maker 20kb to 50kb",
    "passport photo resizer online",
    "exam photo resizer with name and date",
    "upsc photo resizer",
    "ibps photo resizer"
  ]
});

export default function PhotoMakerPage() {
  const examMetas = getExamToolMetas(["photo", "webcam", "printsheet"]);

  return (
    <ToolHubView
      examSlug="ssc-cgl-photo-resizer-20kb-to-50kb"
      canonicalUrl="https://www.examdoc.in/photo-maker"
      heroLead="SSC & Exam Photo Resizer."
      heroAccent="Exact KB & DPI."
      heroSubtitle="Resize passport photos for SSC, UPSC, IBPS, RRB, NEET & PAN with 80% face guide, Name & Date plaque, SSC Live Webcam, and 4×6 studio print sheets."
      collapsedTitle="Photo Resizer Specifications, Step-by-Step Guide & FAQs"
    >
      <ExamDocWorkbench
        exams={examMetas}
        initialExamSlug="ssc-cgl-photo-resizer-20kb-to-50kb"
        hubMode="photo"
      />
    </ToolHubView>
  );
}
