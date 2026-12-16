import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, Instagram } from "lucide-react";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact ExamDoc",
  description:
    "Contact ExamDoc for new Indian government exam presets, portal dimension updates, or support via email or Instagram @examdoc.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2864E8] hover:underline min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>Back to ExamDoc</span>
      </Link>

      <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-5 sm:p-8 space-y-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Contact Us
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed">
            Need a new exam notification preset, updated photo/signature dimensions, or want to report a portal upload issue? Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="mailto:examdoc.in@gmail.com"
            className="p-4 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] hover:border-[#2864E8] transition flex items-start gap-3 min-h-[72px]"
          >
            <Mail className="w-5 h-5 text-[#2864E8] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Email Support
              </div>
              <div className="text-sm font-semibold text-[#0F172A] break-all mt-0.5">
                examdoc.in@gmail.com
              </div>
            </div>
          </a>

          <a
            href="https://www.instagram.com/examdoc/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] hover:border-[#2864E8] transition flex items-start gap-3 min-h-[72px]"
          >
            <Instagram className="w-5 h-5 text-[#2864E8] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Instagram
              </div>
              <div className="text-sm font-semibold text-[#0F172A] mt-0.5">
                @examdoc
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
