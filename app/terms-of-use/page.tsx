import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of Use for ExamDoc — independent free document formatting and PDF utility for Indian government exam and identity portals.",
  path: "/terms-of-use"
});

export default function TermsOfUsePage() {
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
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Terms of Use
          </h1>
          <p className="text-xs text-[#64748B]">Last updated: 2026</p>
        </div>

        <div className="space-y-4 text-sm text-[#0F172A]/85 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              1. Independent Utility Disclaimer
            </h2>
            <p>
              ExamDoc is an independent, free online document preparation utility. ExamDoc is not affiliated with, endorsed by, or officially connected to SSC, UPSC, RRB, IBPS, SBI, NTA, Protean (NSDL), UTIITSL, or any central or state government authority.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              2. Verification Against Official Notifications
            </h2>
            <p>
              While we keep presets updated for 2026 exam guidelines, recruitment boards occasionally revise photo dimensions, DPI rules, or file-size limits. You are responsible for reviewing your downloaded JPG or PDF against the official exam notification before final submission.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              3. Acceptable Use
            </h2>
            <p>
              ExamDoc is provided &ldquo;as is&rdquo; for lawful personal, educational, and cyber-cafe document formatting. You agree not to use these tools to forge, falsify, or tamper with official government records.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
