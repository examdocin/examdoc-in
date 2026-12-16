import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import ExamDocWorkbench from "@/components/ExamDocWorkbench";
import { getExamToolMetas } from "@/data/exams";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Doc Scan — Free Online Document & ID Card Scanner",
  description:
    "Free online doc scan & AI document scanner for PC and mobile. Auto-crop 4 corners, apply Magic Color paper whitening, scan ID card front+back & export PDF <100KB.",
  path: "/doc-scanner",
  keywords: [
    "doc scan",
    "doc scanner",
    "online document scanner",
    "doc scanner for pc and mobile",
    "id card scanner front and back",
    "scan document to pdf under 100kb"
  ]
});

export default function DocScannerPage() {
  const examMetas = getExamToolMetas(["scanner"]);

  return (
    <ToolHubView
      examSlug="online-document-scanner-auto-crop-pdf"
      canonicalUrl="https://www.examdoc.in/doc-scanner"
      heroLead="Online Doc Scan &"
      heroAccent="ID Card Scanner."
      heroSubtitle="Flatten crooked photos with 4-point edge crop, apply Magic Color or B&W scan filters, and export clean watermark-free PDFs under 100KB/200KB."
      collapsedTitle="Doc Scanner Features, Tips & FAQs"
    >
      <ExamDocWorkbench
        exams={examMetas}
        initialExamSlug="online-document-scanner-auto-crop-pdf"
        hubMode="scanner"
      />
    </ToolHubView>
  );
}
