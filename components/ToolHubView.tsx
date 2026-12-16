import React from "react";
import { Zap, ShieldCheck, CheckCircle2 } from "lucide-react";
import { EXAMS, ExamPreset, getExamBySlug } from "@/data/exams";
import ExamSeoArticle from "./ExamSeoArticle";
import ComplianceHubsGrid from "./ComplianceHubsGrid";

interface ToolHubViewProps {
  examSlug: string;
  examOverride?: ExamPreset;
  canonicalUrl: string;
  heroLead: string;
  heroAccent: string;
  heroSubtitle: string;
  collapsedTitle: string;
  isHomePage?: boolean;
  isAllExams?: boolean;
  children: React.ReactNode;
}

/**
 * Pure server layout shell for single-focus tool hub routes.
 * Tool content is passed via children so each route ships only its own client JavaScript.
 */
export default function ToolHubView({
  examSlug,
  examOverride,
  canonicalUrl,
  heroLead,
  heroAccent,
  heroSubtitle,
  collapsedTitle,
  isHomePage = false,
  isAllExams = false,
  children
}: ToolHubViewProps) {
  const exam: ExamPreset = examOverride || getExamBySlug(examSlug) || EXAMS[0];

  return (
    <div>
      {/* Clean Compact Hub Hero */}
      <section className="bg-white py-5 sm:py-6 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
            {heroLead} <span className="text-[#2864E8]">{heroAccent}</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            {heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-0.5 text-xs font-semibold text-[#0F172A]">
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

      {children}

      {isAllExams ? (
        <ComplianceHubsGrid />
      ) : (
        <ExamSeoArticle
          exam={exam}
          canonicalUrl={canonicalUrl}
          isHomePage={isHomePage}
          compactCollapsed
          collapsedTitle={collapsedTitle}
        />
      )}
    </div>
  );
}
