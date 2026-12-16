import React from "react";
import Link from "next/link";
import { getExamBySlug, ExamPreset } from "@/data/exams";
import { ChevronDown, Instagram, Youtube } from "lucide-react";

interface FooterLinkItem {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  items: FooterLinkItem[];
}

function toExamLinks(slugs: string[]): FooterLinkItem[] {
  return slugs
    .map((slug) => getExamBySlug(slug))
    .filter((item): item is ExamPreset => Boolean(item))
    .map((exam) => ({
      label: exam.shortName,
      href: `/${exam.slug}`
    }));
}

export default function Footer() {
  const columns: FooterColumn[] = [
    {
      title: "SSC, Railway & State PSC",
      items: toExamLinks([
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
      title: "Banking, UPSC & Entrance",
      items: toExamLinks([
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
      title: "PDF Resizer, Scanner & PAN",
      items: [
        { label: "PDF Resizer (<100KB)", href: "/pdf-compressor" },
        { label: "Merge PDF Online", href: "/merge-pdf" },
        { label: "Split PDF Pages", href: "/split-pdf" },
        { label: "Online Doc Scanner", href: "/doc-scanner" },
        ...toExamLinks([
          "doc-scanner-for-pc-laptop",
          "passport-size-photo-maker-4x6",
          "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer",
          "increase-image-kb-online"
        ])
      ]
    },
    {
      title: "Core Suites & ExamDoc",
      items: [
        { label: "SSC & Exam Photo Resizer", href: "/photo-maker" },
        { label: "SSC Signature & Thumb", href: "/sign-and-thumb" },
        { label: "All 42 Exam Tools", href: "/all-exams" },
        { label: "About ExamDoc", href: "/about" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Use", href: "/terms-of-use" }
      ]
    }
  ];

  return (
    <footer className="bg-black text-slate-400 border-t border-neutral-800 mt-10 pb-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Quiet Top Note (Apple-style footnote strip) */}
        <div className="pb-5 border-b border-neutral-800 space-y-2">
          <Link href="/" aria-label="ExamDoc" className="inline-block">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Exam<span className="text-[#2864E8]">Doc</span>
            </span>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            100% browser-private government exam photo, signature, document scanner, and under-100KB PDF suite. Every file stays strictly on your device.
          </p>
        </div>

        {/* 4 Equal Columns: Clean Hairline Accordions on Mobile (<md), 4 Equal Horizontal Columns on Desktop (md+) */}
        <nav
          aria-label="Footer Directory"
          className="py-2 md:py-7 divide-y divide-neutral-800 md:divide-y-0 md:grid md:grid-cols-4 md:gap-8"
        >
          {columns.map((col) => (
            <div key={col.title}>
              {/* Mobile (<md): Clean Apple-style flat hairline accordion */}
              <details className="md:hidden group">
                <summary className="min-h-[48px] py-3 cursor-pointer list-none flex items-center justify-between gap-2 text-xs font-semibold text-slate-200">
                  <span>{col.title}</span>
                  <ChevronDown className="w-4 h-4 text-slate-500 transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <ul className="pb-3 space-y-0.5">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center min-h-[40px] text-xs text-slate-400 hover:text-white transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Desktop (md+): Equal plain vertical column */}
              <div className="hidden md:block space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-200">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-xs text-slate-400 hover:text-white hover:underline transition"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </nav>

        {/* Quiet Follow Us Line */}
        <div className="pt-4 pb-4 border-t border-neutral-800 md:border-t-0 text-xs text-slate-400">
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 min-h-[40px]">
            <span>Follow Us:</span>
            <a
              href="https://www.instagram.com/examdoc/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 hover:underline font-medium transition"
            >
              <Instagram className="w-3.5 h-3.5 shrink-0" />
              <span>@examdoc</span>
            </a>
            <span className="text-neutral-700" aria-hidden="true">•</span>
            <a
              href="https://www.youtube.com/channel/UC5ANT6YWA7kpaP6JG0Ksrtw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 hover:underline font-medium transition"
            >
              <Youtube className="w-3.5 h-3.5 shrink-0" />
              <span>YouTube</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Hairline Row */}
        <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>Copyright © {new Date().getFullYear()} ExamDoc. All rights reserved.</p>
          <p className="text-slate-400">India</p>
        </div>
      </div>
    </footer>
  );
}
