import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import PdfToolsStudio from "@/components/PdfToolsStudio";
import { MERGE_PDF_PRESET } from "@/data/pdfHubPresets";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: MERGE_PDF_PRESET.metaTitle,
  description: MERGE_PDF_PRESET.metaDescription,
  path: "/merge-pdf",
  keywords: MERGE_PDF_PRESET.keywords
});

export default function MergePdfPage() {
  return (
    <ToolHubView
      examSlug="merge-pdf"
      examOverride={MERGE_PDF_PRESET}
      canonicalUrl="https://www.examdoc.in/merge-pdf"
      heroLead="Merge PDF Files"
      heroAccent="Online Free."
      heroSubtitle="Combine 2 or more PDF files in any order with 100% lossless vector sharpness — or compress your merged PDF under 100KB/200KB right in your browser."
      collapsedTitle="Merge PDF Guide, Tips & FAQs"
    >
      <PdfToolsStudio initialTab="merge" />
    </ToolHubView>
  );
}
