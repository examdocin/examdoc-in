import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import AllExamsDirectory from "@/components/AllExamsDirectory";
import { EXAMS, getExamToolMetas } from "@/data/exams";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: `All ${EXAMS.length} Govt Exam Photo, Signature, Scanner & PDF Tools`,
  description:
    "Browse and search all 42 Indian government exam photo resizers, signature resizers, online doc scanners, passport 4×6 print, and PDF resizer presets on ExamDoc.",
  path: "/all-exams",
  keywords: [
    "govt exam photo signature resizer",
    "all indian exam photo size tools",
    "ssc upsc ibps rrb neet pan photo resize",
    "examdoc all tools"
  ]
});

export default function AllExamsPage() {
  const examMetas = getExamToolMetas();

  return (
    <ToolHubView
      examSlug="ssc-cgl-photo-resizer-20kb-to-50kb"
      canonicalUrl="https://www.examdoc.in/all-exams"
      heroLead={`All ${EXAMS.length} Official Exam`}
      heroAccent="& Identity Tools."
      heroSubtitle="Search or filter by SSC, Railway RRB, Banking, UPSC, NEET, State PSC, PAN, Passport 4×6, Document Scanner, or PDF portals."
      collapsedTitle="All Exam Tools"
      isAllExams
    >
      <AllExamsDirectory exams={examMetas} standalone />
    </ToolHubView>
  );
}
