import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import PdfToolsStudio from "@/components/PdfToolsStudio";
import { SPLIT_PDF_PRESET } from "@/data/pdfHubPresets";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: SPLIT_PDF_PRESET.metaTitle,
  description: SPLIT_PDF_PRESET.metaDescription,
  path: "/split-pdf",
  keywords: SPLIT_PDF_PRESET.keywords
});

export default function SplitPdfPage() {
  return (
    <ToolHubView
      examSlug="split-pdf"
      examOverride={SPLIT_PDF_PRESET}
      canonicalUrl="https://www.examdoc.in/split-pdf"
      heroLead="Split & Extract"
      heroAccent="PDF Pages."
      heroSubtitle="Extract selected page ranges (e.g. 1-3, 5) into one clean PDF or split every page into standalone PDFs — 100% private in your browser."
      collapsedTitle="Split PDF Guide, Page Ranges & FAQs"
    >
      <PdfToolsStudio initialTab="split" />
    </ToolHubView>
  );
}
