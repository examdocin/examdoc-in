import React from "react";
import Link from "next/link";
import { ExamPreset, getRelatedExams } from "@/data/exams";
import PromptCopyCards from "./PromptCopyCards";
import {
  CheckCircle2,
  AlertOctagon,
  HelpCircle,
  Table,
  ListOrdered,
  ShieldCheck,
  FileCheck,
  ChevronDown,
  BookOpen,
  ArrowRight,
  Compass
} from "lucide-react";

interface ExamSeoArticleProps {
  exam: ExamPreset;
  canonicalUrl: string;
  isHomePage?: boolean;
  compactCollapsed?: boolean;
  collapsedTitle?: string;
}

export default function ExamSeoArticle({
  exam,
  canonicalUrl,
  isHomePage = false,
  compactCollapsed = false,
  collapsedTitle
}: ExamSeoArticleProps) {
  const relatedExams =
    isHomePage || compactCollapsed ? [] : getRelatedExams(exam, 6);

  const webAppNode = {
    "@type": ["WebApplication", "SoftwareApplication"],
    "@id": `${canonicalUrl}#app`,
    name: isHomePage
      ? "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner"
      : exam.title,
    url: canonicalUrl,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All (Windows PC, macOS, Android, iOS, Web Browser)",
    browserRequirements: "Requires modern web browser with HTML5 Canvas",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR"
    },
    publisher: {
      "@type": "Organization",
      name: "ExamDoc",
      url: "https://www.examdoc.in/"
    },
    description: exam.metaDescription,
    featureList: [
      "100% Client-Side Browser Execution (Zero Server Uploads)",
      "Portal-Verified 200 DPI, 300 DPI & 600 DPI Resolution Header",
      "Exact KB File Size Control & Safe JPEG KB Booster",
      "Name & Date of Photo (DOP) Plaque & 75%/80% Face Coverage Guide",
      "Paper Whitener for Gray Mobile Signatures, Thumbs & Declarations",
      "Auto-Crop Document Scanner & Client-Side PDF Resizer, Merge & Split (<100KB)"
    ]
  };

  const faqNode = {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: exam.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  const howToNode = {
    "@type": "HowTo",
    "@id": `${canonicalUrl}#howto`,
    name: `How to Resize ${exam.shortName} Online on ExamDoc`,
    description: exam.subtitle,
    totalTime: "PT1M",
    tool: [
      {
        "@type": "HowToTool",
        name: "ExamDoc"
      }
    ],
    step: exam.howToSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${canonicalUrl}#step-${index + 1}`
    }))
  };

  const breadcrumbNode = !isHomePage
    ? {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "ExamDoc",
            item: "https://www.examdoc.in/"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: exam.category,
            item: "https://www.examdoc.in/all-exams"
          },
          {
            "@type": "ListItem",
            position: 3,
            name: exam.shortName,
            item: canonicalUrl
          }
        ]
      }
    : null;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      webAppNode,
      ...(breadcrumbNode ? [breadcrumbNode] : []),
      howToNode,
      faqNode
    ]
  };

  const articleSections = (
    <div className="space-y-6 sm:space-y-8">
      {/* Optional Copy-Paste AI Prompt Templates (e.g., /passport-photo-chatgpt-prompt) */}
      {exam.promptTemplates && exam.promptTemplates.length > 0 && (
        <PromptCopyCards prompts={exam.promptTemplates} />
      )}

      {/* Official Specifications: Stacked Spec Cards on Mobile (<md), Table on Desktop (md+) */}
      <div className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-[#E2E8F0] bg-[#F5F7FA] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Table className="w-5 h-5 text-[#2864E8] shrink-0" />
            <h2 className="text-base sm:text-xl font-extrabold text-[#0F172A]">
              {exam.shortName} Official Specifications ({exam.updatedYear})
            </h2>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#2864E8]/10 text-[#2864E8]">
            {exam.conductingBody}
          </span>
        </div>

        {/* Mobile (<md): Stacked Spec Cards (Zero Horizontal Overflow) */}
        <div className="md:hidden divide-y divide-[#E2E8F0]">
          {exam.presets.map((p) => (
            <div key={p.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-[#0F172A] break-words">
                  {p.label}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-bold shrink-0">
                  {p.minKB}–{p.maxKB} KB
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs bg-[#F5F7FA] p-2.5 rounded-[12px] border border-[#E2E8F0]">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">
                    Pixels
                  </span>
                  <span className="font-bold text-[#2864E8]">
                    {p.widthPx}×{p.heightPx}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">
                    Size (cm)
                  </span>
                  <span className="font-semibold text-[#0F172A]">
                    {p.widthCm}×{p.heightCm}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">
                    Resolution
                  </span>
                  <span className="font-bold text-[#0F172A]">
                    {p.dpi} DPI ({p.format})
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">{p.notes}</p>
            </div>
          ))}
        </div>

        {/* Desktop (md+): Full Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F5F7FA] text-[#0F172A] font-bold border-b border-[#E2E8F0]">
                <th className="p-3.5">Document Type</th>
                <th className="p-3.5">Exact Pixels (W×H)</th>
                <th className="p-3.5">Physical Size (cm)</th>
                <th className="p-3.5">Allowed File Size</th>
                <th className="p-3.5">Mandatory DPI</th>
                <th className="p-3.5">Official Portal Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {exam.presets.map((p) => (
                <tr key={p.id} className="hover:bg-[#F5F7FA]/70">
                  <td className="p-3.5 font-bold text-[#0F172A]">{p.label}</td>
                  <td className="p-3.5 text-[#2864E8] font-bold">
                    {p.widthPx} × {p.heightPx} px
                  </td>
                  <td className="p-3.5 text-[#64748B]">
                    {p.widthCm} × {p.heightCm}
                  </td>
                  <td className="p-3.5 font-bold text-[#16A34A]">
                    {p.minKB} KB – {p.maxKB} KB
                  </td>
                  <td className="p-3.5 font-semibold text-[#0F172A]">
                    {p.dpi} DPI ({p.format})
                  </td>
                  <td className="p-3.5 text-[#64748B] max-w-md">{p.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Official Guidelines Checklist */}
        {exam.guidelines && exam.guidelines.length > 0 && (
          <div className="p-4 sm:p-6 bg-[#2864E8]/5 border-t border-[#E2E8F0]">
            <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2 mb-2.5">
              <FileCheck className="w-4 h-4 text-[#2864E8] shrink-0" />
              <span>Mandatory {exam.shortName} Notification Guidelines:</span>
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-[#0F172A]">
              {exam.guidelines.map((g) => (
                <li key={g} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2864E8] shrink-0 mt-0.5" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Optional Deep Unique Guide Sections (for authoritative long-form indexing) */}
      {exam.deepGuideSections && exam.deepGuideSections.length > 0 && (
        <section className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-5">
          {exam.deepGuideSections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2864E8] shrink-0" />
                <span>{section.heading}</span>
              </h2>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 48)}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Step-by-Step HowTo & Rejection Reasons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step-by-Step HowTo */}
        <div className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-[#2864E8] shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              How to Prepare {exam.shortName} Documents in 60 Seconds
            </h2>
          </div>
          <ol className="space-y-3">
            {exam.howToSteps.map((step, idx) => (
              <li
                key={step.name}
                id={`step-${idx + 1}`}
                className="flex items-start gap-3 p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]"
              >
                <span className="w-7 h-7 rounded-full bg-[#2864E8] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0F172A]">{step.name}</h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Common Portal Rejection Reasons */}
        <div className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-red-600 shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              Top {exam.shortName} Rejection Reasons (And How ExamDoc Fixes Them)
            </h2>
          </div>
          <ul className="space-y-2.5">
            {exam.rejectionReasons.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-2.5 p-3 rounded-[12px] bg-red-50/60 border border-red-200/70 text-xs sm:text-sm text-[#0F172A]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 rounded-[12px] bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#0F172A] text-xs space-y-1">
            <div className="font-bold text-[#16A34A] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>Why Cyber Cafes &amp; Students Trust ExamDoc:</span>
            </div>
            <p className="text-[#0F172A]/85 leading-relaxed">
              Every downloaded photo, signature, and PDF is generated 100% locally in your browser with portal-verified 200/300/600 DPI metadata and locked strictly inside the official KB limit.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions (Clickable Accordions) */}
      <div className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#2864E8] shrink-0" />
          <h2 className="text-base sm:text-xl font-extrabold text-[#0F172A]">
            Frequently Asked Questions ({exam.shortName})
          </h2>
        </div>

        <div className="space-y-2.5">
          {exam.faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] overflow-hidden"
            >
              <summary className="min-h-[48px] px-4 py-3 cursor-pointer list-none flex items-center justify-between gap-3 text-sm font-bold text-[#0F172A] hover:bg-slate-100/80 transition">
                <span>{faq.question}</span>
                <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-[#E2E8F0]/80">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Inner-Page Only: Compact SSR Related Exam Tools Widget (Replaces Full 42-Tool Boilerplate) */}
      {!isHomePage && relatedExams.length > 0 && (
        <section
          aria-label="Related Exam Tools"
          className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#2864E8] shrink-0" />
              <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                Related {exam.category} &amp; Document Tools
              </h2>
            </div>
            <Link
              href="/all-exams"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2864E8] hover:underline min-h-[36px]"
            >
              <span>Browse All Tools</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedExams.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.slug}`}
                className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] hover:border-[#2864E8] hover:bg-white transition flex flex-col justify-between gap-2 min-h-[76px] group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#2864E8] group-hover:underline leading-snug">
                    {rel.shortName}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2864E8] shrink-0 transition" />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span className="font-medium text-[#0F172A]">
                    {rel.widthPx}×{rel.heightPx} px • {rel.dpi} DPI
                  </span>
                  <span className="font-bold text-[#16A34A]">
                    {rel.minKB}–{rel.maxKB} KB ({rel.format})
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  return (
    <article
      className={`max-w-7xl mx-auto px-4 sm:px-6 ${
        compactCollapsed ? "pt-1 pb-6 space-y-3" : "py-6 sm:py-8 space-y-6 sm:space-y-8"
      }`}
    >
      {/* Unified JSON-LD @graph (SoftwareApplication/WebApplication, BreadcrumbList, HowTo, FAQPage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {compactCollapsed ? (
        <div className="space-y-3">
          <details className="group bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
            <summary className="min-h-[52px] px-4 sm:px-5 py-3 cursor-pointer list-none flex items-center justify-between gap-3 hover:bg-[#F5F7FA]/70 transition">
              <div className="flex items-center gap-2.5 min-w-0">
                <BookOpen className="w-4 h-4 text-[#2864E8] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                  {collapsedTitle || `${exam.shortName} — Official Specs, Steps & FAQs`}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F7FA] border border-[#E2E8F0] text-[#64748B]">
                  Tap to view guide
                </span>
                <ChevronDown className="w-4 h-4 text-[#64748B] transition-transform group-open:rotate-180 shrink-0" />
              </div>
            </summary>
            <div className="p-4 sm:p-5 pt-2 border-t border-[#E2E8F0] bg-[#F5F7FA]/50">
              {articleSections}
            </div>
          </details>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#64748B]">
            <span>Looking for a specific SSC, RRB, IBPS, UPSC, NEET, PAN, or State PSC portal?</span>
            <Link
              href="/all-exams"
              className="inline-flex items-center gap-1 font-semibold text-[#2864E8] hover:underline"
            >
              <span>Browse All Exam Tools</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      ) : (
        articleSections
      )}
    </article>
  );
}
