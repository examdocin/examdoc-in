import React from "react";
import type { Metadata } from "next";
import ToolHubView from "@/components/ToolHubView";
import PdfToolsStudio from "@/components/PdfToolsStudio";
import { PDF_RESIZER_SUITE_PRESET } from "@/data/pdfHubPresets";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: PDF_RESIZER_SUITE_PRESET.metaTitle,
  description: PDF_RESIZER_SUITE_PRESET.metaDescription,
  path: "/pdf-compressor",
  keywords: PDF_RESIZER_SUITE_PRESET.keywords
});

export default function PdfCompressorPage() {
  return (
    <ToolHubView
      examSlug="pdf-compressor"
      examOverride={PDF_RESIZER_SUITE_PRESET}
      canonicalUrl="https://www.examdoc.in/pdf-compressor"
      heroLead="PDF Resizer,"
      heroAccent="Merge & Split."
      heroSubtitle="Compress any PDF to exact KB (<100KB, <200KB, <300KB, or custom), merge multiple PDF files, split pages by range, or convert images to PDF — 100% private in your browser."
      collapsedTitle="PDF Resizer, Merge, Split & Compression Guide"
    >
      <PdfToolsStudio initialTab="resize" />
    </ToolHubView>
  );
}
