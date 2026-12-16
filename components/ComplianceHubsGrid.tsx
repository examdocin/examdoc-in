import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

/**
 * Contextual hub-and-spoke guide links displayed on the All Exams directory page.
 */
export default function ComplianceHubsGrid() {
  return (
    <section
      aria-label="Popular Indian Exam & Document Tool Hubs"
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-4"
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
            <h3 className="text-sm font-bold text-[#0F172A]">PDF Resizer, Merge, Split &amp; Doc Scan</h3>
            <p>
              Compress any file in{" "}
              <Link href="/pdf-compressor" className="text-[#2864E8] font-semibold hover:underline">
                PDF Resizer (&lt;100KB)
              </Link>
              , combine documents via{" "}
              <Link href="/merge-pdf" className="text-[#2864E8] font-semibold hover:underline">
                Merge PDF
              </Link>{" "}
              &amp;{" "}
              <Link href="/split-pdf" className="text-[#2864E8] font-semibold hover:underline">
                Split PDF
              </Link>
              , or open{" "}
              <Link href="/doc-scanner" className="text-[#2864E8] font-semibold hover:underline">
                Online Doc Scan
              </Link>{" "}
              &amp;{" "}
              <Link href="/doc-scanner-for-pc-laptop" className="text-[#2864E8] font-semibold hover:underline">
                PC Scanner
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
  );
}
