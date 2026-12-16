import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About ExamDoc",
  description:
    "Learn about ExamDoc — India's free, 100% browser-private photo resizer, signature resizer, online doc scanner, and PDF resizer/merge/split suite.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2864E8] hover:underline min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>Back to ExamDoc</span>
      </Link>

      <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-5 sm:p-8 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            About ExamDoc
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed">
            ExamDoc is a free, 100% browser-private document preparation suite built for Indian government exam aspirants, students, CSC VLEs, and cyber cafes.
          </p>
        </div>

        <div className="space-y-4 text-sm text-[#0F172A]/85 leading-relaxed">
          <p>
            Applying for SSC, UPSC, Railway RRB, IBPS, SBI, NEET, State PSC, or PAN portals often fails because of strict pixel dimensions, 200/300/600 DPI header checks, exact KB ranges (such as 10–20 KB signatures or 30–70 KB RRB uploads), and under-100 KB marksheet PDF caps.
          </p>
          <p>
            ExamDoc solves every one of those requirements directly inside your own mobile or desktop browser. Every JPEG resize, JFIF DPI header update, signature paper whitening, document perspective scan, and marksheet PDF compression runs strictly in local device memory — zero files are ever uploaded to any server.
          </p>
        </div>

        <div className="flex items-start gap-2.5 p-4 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A]">
          <ShieldCheck className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
          <p>
            <strong>100% Free &amp; Private Forever:</strong> No sign-up, no watermarks, and zero cloud storage of your photos, signatures, Aadhaar, or marksheets.
          </p>
        </div>
      </div>
    </div>
  );
}
