import React from "react";
import Link from "next/link";
import { getExamBySlug, ExamPreset } from "@/data/exams";
import { ShieldCheck, Lock, CheckCircle2, ChevronDown } from "lucide-react";

function formatFooterExamLabel(exam: ExamPreset): string {
  if (/kb/i.test(exam.shortName)) {
    return exam.shortName;
  }
  return `${exam.shortName} (${exam.minKB}–${exam.maxKB} KB)`;
}

function pickExamsBySlugs(slugs: string[]): ExamPreset[] {
  return slugs
    .map((slug) => getExamBySlug(slug))
    .filter((item): item is ExamPreset => Boolean(item));
}

export default function Footer() {
  const categories = [
    {
      title: "SSC, Railway & State PSC Tools",
      items: pickExamsBySlugs([
        "ssc-cgl-photo-resizer-20kb-to-50kb",
        "ssc-signature-resizer-10kb-to-20kb",
        "ssc-cgl-signature-resize",
        "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
        "rrb-ntpc-signature-resize",
        "uppsc-upsssc-photo-signature-resize",
        "wbpsc-wbcs-wb-police-photo-signature-resizer"
      ])
    },
    {
      title: "Banking, UPSC & Entrance Exams",
      items: pickExamsBySlugs([
        "ibps-sbi-photo-resizer-200x230-20kb-50kb",
        "ibps-sbi-left-thumb-impression-resizer-20kb-50kb",
        "ibps-sbi-handwritten-declaration-resizer-800x400-50kb-100kb",
        "upsc-photo-resizer-350x350-to-1000x1000-name-date",
        "upsc-photo-75-percent-face-maker",
        "neet-ug-photo-resizer-80-percent-face-name-date",
        "cuet-gate-ctet-photo-signature-resize"
      ])
    },
    {
      title: "Scanner, Passport, PAN & PDF Tools",
      items: pickExamsBySlugs([
        "online-document-scanner-auto-crop-pdf",
        "doc-scanner-for-pc-laptop",
        "passport-size-photo-maker-4x6",
        "passport-photo-chatgpt-prompt",
        "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer",
        "marksheet-pdf-size-reducer-under-100kb-200kb",
        "increase-image-kb-online"
      ])
    }
  ];

  return (
    <footer className="bg-[#101828] text-slate-300 border-t border-slate-800/80 mt-10 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        {/* 1. ExamDoc Brand, Privacy & Security Indicators, Supported DPI Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-slate-800">
          <div className="lg:col-span-6 space-y-2.5">
            <Link href="/" className="inline-block">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Exam<span className="text-[#2864E8]">Doc</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg">
              India&apos;s clean, browser-private platform for government exam photos, signatures, thumb impressions, declarations, AI document scanning, and exact-KB PDF compression.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end gap-2.5 items-start sm:items-center">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] bg-slate-900/90 border border-slate-800 text-xs font-semibold text-emerald-400">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>100% Browser Private • Zero Uploads</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] bg-slate-900/90 border border-slate-800 text-xs font-semibold text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2864E8] shrink-0" />
              <span>200 • 300 • 600 DPI &amp; PDF &lt;100KB</span>
            </div>
          </div>
        </div>

        {/* 2. Curated Exam Tool Categories: Expandable Accordions on Mobile (<md), Clean 3 Columns on Desktop (md+) */}
        <div className="space-y-2.5 md:space-y-0 md:grid md:grid-cols-3 md:gap-8 pb-8 border-b border-slate-800">
          {categories.map((cat) => (
            <div key={cat.title}>
              {/* Mobile Expandable Accordion */}
              <details className="md:hidden group rounded-[12px] bg-slate-900/70 border border-slate-800 overflow-hidden">
                <summary className="min-h-[48px] px-4 py-3 cursor-pointer list-none flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white">
                  <span>{cat.title}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <ul className="px-4 pb-3 pt-1 space-y-1 border-t border-slate-800/80">
                  {cat.items.map((exam) => (
                    <li key={exam.slug}>
                      <Link
                        href={`/${exam.slug}`}
                        className="flex items-center min-h-[40px] text-xs text-slate-300 hover:text-white transition"
                      >
                        {formatFooterExamLabel(exam)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Desktop Static Column */}
              <div className="hidden md:block space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                  {cat.title}
                </h3>
                <ul className="space-y-1.5">
                  {cat.items.map((exam) => (
                    <li key={exam.slug}>
                      <Link
                        href={`/${exam.slug}`}
                        className="inline-flex items-center min-h-[32px] text-xs text-slate-400 hover:text-white transition"
                      >
                        {formatFooterExamLabel(exam)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Trust, Legal & Support Accordions (About, Contact, Privacy Policy, Terms of Use) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-6 border-b border-slate-800">
          <details className="group rounded-[12px] bg-slate-900/50 border border-slate-800/80 p-3.5">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-bold text-white">
              <span>About ExamDoc</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              ExamDoc is a free, zero-server-upload document preparation suite built for Indian government exam aspirants, CSC VLEs, and cyber cafes.
            </p>
          </details>

          <details className="group rounded-[12px] bg-slate-900/50 border border-slate-800/80 p-3.5">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-bold text-white">
              <span>Contact Us</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Need a new exam preset or portal fix? Email us at{" "}
              <a
                href="mailto:examdoc.in@gmail.com"
                className="text-blue-400 hover:underline font-medium"
              >
                examdoc.in@gmail.com
              </a>
              .
            </p>
          </details>

          <details className="group rounded-[12px] bg-slate-900/50 border border-slate-800/80 p-3.5">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-bold text-white">
              <span>Privacy Policy</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Every photo, signature, Aadhaar card, PAN card, and marksheet is processed strictly inside your browser&apos;s local memory. We never upload, store, or view your files.
            </p>
          </details>

          <details className="group rounded-[12px] bg-slate-900/50 border border-slate-800/80 p-3.5">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs font-bold text-white">
              <span>Terms of Use</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              ExamDoc is an independent utility not affiliated with SSC, UPSC, IBPS, NTA, or NSDL. Always verify your final upload against the latest official exam notification.
            </p>
          </details>
        </div>

        {/* 4. Copyright Information */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>© {new Date().getFullYear()} ExamDoc. All rights reserved.</span>
          </p>
          <p>Processed 100% locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
