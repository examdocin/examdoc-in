import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ExamDocWorkbench from "@/components/ExamDocWorkbench";
import ExamSeoArticle from "@/components/ExamSeoArticle";
import { EXAMS } from "@/data/exams";
import { Zap, ShieldCheck, CheckCircle2, Compass } from "lucide-react";

export const metadata: Metadata = {
  applicationName: "ExamDoc",
  title: {
    absolute: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner"
  },
  description:
    "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload.",
  alternates: {
    canonical: "https://www.examdoc.in/"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.examdoc.in/",
    siteName: "ExamDoc",
    title: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner",
    description:
      "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload."
  },
  twitter: {
    card: "summary_large_image",
    title: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner",
    description:
      "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload."
  }
};

const HOME_SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.examdoc.in/#website",
      url: "https://www.examdoc.in/",
      name: "ExamDoc",
      alternateName: ["ExamDoc India", "ExamDoc.in", "Exam Doc"],
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://www.examdoc.in/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.examdoc.in/#organization",
      name: "ExamDoc",
      alternateName: "ExamDoc India",
      url: "https://www.examdoc.in/",
      email: "examdoc.in@gmail.com",
      sameAs: ["https://www.instagram.com/examdoc/"],
      logo: {
        "@type": "ImageObject",
        url: "https://www.examdoc.in/icon.png",
        width: 192,
        height: 192
      }
    }
  ]
};

export default function HomePage() {
  return (
    <div>
      {/* Homepage-Only WebSite + Organization Structured Data for Google Site Name ("ExamDoc") */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SITE_JSON_LD) }}
      />

      {/* Compact, Modern SaaS Hero Section */}
      <section className="bg-white py-5 sm:py-7 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-2.5">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
            Your Documents. <span className="text-[#2864E8]">Exam Ready.</span>
          </h1>
          <p className="text-sm text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            Resize SSC, UPSC, IBPS, SBI, RRB, NEET &amp; PAN photos, signatures, thumb impressions, declarations, and marksheet PDFs to exact official portal specs — or scan documents online on PC &amp; mobile.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-xs font-semibold text-[#0F172A]">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#2864E8]" />
              Fast
            </span>
            <span className="text-[#E2E8F0]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
              100% Private
            </span>
            <span className="text-[#E2E8F0]" aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2864E8]" />
              Free Forever
            </span>
          </div>
        </div>
      </section>

      {/* Main 6-Tab All-in-One Workbench (with Homepage-only #all-exams directory) */}
      <ExamDocWorkbench isHomePage />

      {/* SSR Contextual Hub-and-Spoke Guide Links (Guarantees Rich Crawler Link Discovery) */}
      <section
        aria-label="Popular Indian Exam & Document Tool Hubs"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-2"
      >
        <div className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#2864E8] shrink-0" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
              Dedicated Indian Exam &amp; Document Compliance Hubs (2026)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm text-[#64748B] leading-relaxed">
            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">SSC CGL, CHSL, GD &amp; MTS</h3>
              <p>
                Prepare{" "}
                <Link href="/ssc-cgl-photo-resizer-20kb-to-50kb" className="text-[#2864E8] font-semibold hover:underline">
                  SSC 20–50KB photos
                </Link>
                , updated 2026{" "}
                <Link href="/ssc-cgl-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  SSC CGL 6cm×2cm signatures
                </Link>
                ,{" "}
                <Link href="/ssc-gd-photo-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  SSC GD photo &amp; sign
                </Link>
                , and{" "}
                <Link href="/ssc-doc-scanner-online" className="text-[#2864E8] font-semibold hover:underline">
                  SSC online document scans
                </Link>
                .
              </p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">Railway RRB NTPC, Group D &amp; ALP</h3>
              <p>
                Fix strict 30KB minimums with our{" "}
                <Link href="/rrb-ntpc-group-d-photo-resizer-30kb-to-70kb" className="text-[#2864E8] font-semibold hover:underline">
                  RRB 30–70KB photo maker
                </Link>
                ,{" "}
                <Link href="/rrb-ntpc-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  RRB NTPC signature resizer
                </Link>
                ,{" "}
                <Link href="/rrb-group-d-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  Group D signature converter
                </Link>
                , and{" "}
                <Link href="/increase-image-kb-online" className="text-[#2864E8] font-semibold hover:underline">
                  Image KB Booster
                </Link>
                .
              </p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">IBPS PO/Clerk, SBI &amp; Banking</h3>
              <p>
                Export exact{" "}
                <Link href="/ibps-sbi-photo-resizer-200x230-20kb-50kb" className="text-[#2864E8] font-semibold hover:underline">
                  IBPS 200×230 photos
                </Link>
                ,{" "}
                <Link href="/ibps-sbi-left-thumb-impression-resizer-20kb-50kb" className="text-[#2864E8] font-semibold hover:underline">
                  IBPS &amp; SBI Left Thumb Impression (240×240, 20–50KB)
                </Link>
                , and{" "}
                <Link href="/ibps-sbi-handwritten-declaration-resizer-800x400-50kb-100kb" className="text-[#2864E8] font-semibold hover:underline">
                  800×400 handwritten declarations
                </Link>
                .
              </p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">UPSC OTR, NEET UG &amp; State PSCs</h3>
              <p>
                Align{" "}
                <Link href="/upsc-photo-75-percent-face-maker" className="text-[#2864E8] font-semibold hover:underline">
                  UPSC 75% (3/4) face photos
                </Link>
                ,{" "}
                <Link href="/upsc-photo-with-name-date-maker" className="text-[#2864E8] font-semibold hover:underline">
                  UPSC Name &amp; Date plaques
                </Link>
                ,{" "}
                <Link href="/neet-ug-photo-resizer-80-percent-face-name-date" className="text-[#2864E8] font-semibold hover:underline">
                  NEET 80% face &amp; 4×6 postcard
                </Link>
                , and{" "}
                <Link href="/uppsc-upsssc-photo-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  UPPSC / UP Police / BPSC
                </Link>
                .
              </p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">Doc Scanner for PC, Mobile &amp; PDF</h3>
              <p>
                Use our zero-watermark{" "}
                <Link href="/doc-scanner-for-pc-laptop" className="text-[#2864E8] font-semibold hover:underline">
                  Doc Scanner for PC &amp; Laptop
                </Link>
                ,{" "}
                <Link href="/scan-marksheet-to-pdf-under-100kb" className="text-[#2864E8] font-semibold hover:underline">
                  scan marksheets under 100KB
                </Link>
                , or{" "}
                <Link href="/aadhaar-card-front-back-merge-pdf-under-100kb-300kb" className="text-[#2864E8] font-semibold hover:underline">
                  merge Aadhaar Front &amp; Back PDF
                </Link>
                .
              </p>
            </div>

            <div className="p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-bold text-[#0F172A]">Passport 4×6, AI Prompts, PAN &amp; DL</h3>
              <p>
                Create{" "}
                <Link href="/passport-size-photo-maker-4x6" className="text-[#2864E8] font-semibold hover:underline">
                  4×6 printable passport sheets
                </Link>
                , copy{" "}
                <Link href="/passport-photo-chatgpt-prompt" className="text-[#2864E8] font-semibold hover:underline">
                  ChatGPT passport photo prompts
                </Link>
                , or resize{" "}
                <Link href="/nsdl-uti-pan-card-photo-213x213-300-dpi-resizer" className="text-[#2864E8] font-semibold hover:underline">
                  NSDL/UTI PAN (300/600 DPI)
                </Link>{" "}
                &amp;{" "}
                <Link href="/parivahan-dl-photo-signature-resize" className="text-[#2864E8] font-semibold hover:underline">
                  Parivahan DL
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rich SEO Article & JSON-LD Schema for Homepage */}
      <ExamSeoArticle
        exam={EXAMS[0]}
        canonicalUrl="https://www.examdoc.in/"
        isHomePage
      />
    </div>
  );
}
