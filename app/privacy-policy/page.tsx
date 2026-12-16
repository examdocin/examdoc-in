import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "ExamDoc Privacy Policy — every photo, signature, Aadhaar, PAN, and PDF is processed 100% locally in your browser with zero server uploads.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-[#64748B]">Last updated: 2026</p>
        </div>

        <div className="space-y-4 text-sm text-[#0F172A]/85 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              1. 100% Client-Side File Processing (Zero Uploads)
            </h2>
            <p>
              Every photograph, signature, left thumb impression, handwritten declaration, Aadhaar card, PAN card, and marksheet you open on ExamDoc is processed strictly inside your browser&apos;s local memory using HTML5 Canvas and client-side JavaScript. Your files are never transmitted to, stored on, or viewed by ExamDoc servers.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              2. Camera &amp; Webcam Access
            </h2>
            <p>
              When you use the SSC Live Webcam or Document Scanner camera capture, video frames remain strictly on your device and are discarded immediately when you stop the camera or close the tab.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              3. Anonymous Usage Analytics
            </h2>
            <p>
              We use privacy-respecting aggregate analytics (Google Analytics 4) solely to understand which exam presets (such as SSC, RRB, IBPS, UPSC, or PAN) are most helpful to students. Analytics never receive or inspect any image, filename, candidate name, or document contents.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-base font-bold text-[#0F172A]">
              4. Contact
            </h2>
            <p>
              For privacy questions, email{" "}
              <a
                href="mailto:examdoc.in@gmail.com"
                className="text-[#2864E8] font-medium hover:underline break-all"
              >
                examdoc.in@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
