import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import ExamDocWorkbench from "@/components/ExamDocWorkbench";
import { getExamToolMetas } from "@/data/exams";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "SSC Signature Resizer (10–20KB), Thumb & Declaration",
  description:
    "Free SSC signature resizer (10–20KB, 6×2cm & 4×2cm), RRB signature resizer (30–70KB), IBPS Left Thumb & 800×400 Handwritten Declaration maker with white background.",
  path: "/sign-and-thumb",
  keywords: [
    "ssc signature resizer",
    "ssc signature resize 10kb to 20kb",
    "ssc cgl signature resize 6cm x 2cm",
    "rrb signature resizer 30kb to 70kb",
    "ibps left thumb impression resizer",
    "signature background whitener online"
  ]
});

export default function SignAndThumbPage() {
  const examMetas = getExamToolMetas(["signature"]);

  return (
    <ToolHubView
      examSlug="ssc-signature-resizer-10kb-to-20kb"
      canonicalUrl="https://www.examdoc.in/sign-and-thumb"
      heroLead="SSC Signature, Thumb &"
      heroAccent="Declaration Resizer."
      heroSubtitle="Whiten mobile paper backgrounds and resize SSC (10–20KB), RRB (30–70KB), IBPS, UPSC, State PSC & PAN signatures, thumb impressions, and declarations."
      collapsedTitle="Signature, Thumb & Declaration Specs, Steps & FAQs"
    >
      <ExamDocWorkbench
        exams={examMetas}
        initialExamSlug="ssc-signature-resizer-10kb-to-20kb"
        hubMode="signature"
      />
    </ToolHubView>
  );
}
