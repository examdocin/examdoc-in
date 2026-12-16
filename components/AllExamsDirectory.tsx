"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Search } from "lucide-react";
import { ExamToolMeta } from "@/data/examTypes";

type ExamCategoryFilter =
  | "All"
  | "SSC & RRB"
  | "Banking"
  | "NEET & UPSC"
  | "State PSC & Police"
  | "Passport & KB"
  | "PAN, Scanner & PDF";

const CATEGORY_FILTERS: ExamCategoryFilter[] = [
  "All",
  "SSC & RRB",
  "Banking",
  "NEET & UPSC",
  "State PSC & Police",
  "Passport & KB",
  "PAN, Scanner & PDF"
];

interface AllExamsDirectoryProps {
  exams: ExamToolMeta[];
  standalone?: boolean;
}

/**
 * Lightweight searchable directory of all exam & identity presets.
 * Receives slim server-projected metadata so zero heavy SEO article text enters the client bundle.
 */
export default function AllExamsDirectory({
  exams,
  standalone = false
}: AllExamsDirectoryProps) {
  const [categoryFilter, setCategoryFilter] = useState<ExamCategoryFilter>("All");
  const [toolSearchQuery, setToolSearchQuery] = useState<string>("");

  // Support Google WebSite SearchAction (?q=...) while keeping /all-exams statically rendered
  useEffect(() => {
    try {
      const qParam = new URLSearchParams(window.location.search).get("q");
      if (qParam) {
        setToolSearchQuery(qParam);
      }
    } catch {
      // Ignore URL parsing errors
    }
  }, []);

  const filteredExams = useMemo(() => {
    const q = toolSearchQuery.trim().toLowerCase();
    return exams.filter((exam) => {
      const matchesCategory =
        categoryFilter === "All"
          ? true
          : categoryFilter === "SSC & RRB"
            ? exam.slug.includes("ssc") ||
              exam.slug.includes("rrb") ||
              exam.category === "Railways & Post"
            : categoryFilter === "Banking"
              ? exam.category === "Banking & Insurance"
              : categoryFilter === "NEET & UPSC"
                ? exam.category === "Medical & Engineering" ||
                  exam.slug.includes("upsc")
                : categoryFilter === "State PSC & Police"
                  ? exam.category === "State PSC & Police"
                  : categoryFilter === "Passport & KB"
                    ? exam.slug.includes("passport") ||
                      exam.slug.includes("increase-image-kb") ||
                      exam.slug.includes("image-kb-reducer")
                    : categoryFilter === "PAN, Scanner & PDF"
                      ? exam.category === "Identity & PAN" ||
                        exam.category === "PDF & Marksheet"
                      : true;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        exam.shortName.toLowerCase().includes(q) ||
        exam.title.toLowerCase().includes(q) ||
        exam.conductingBody.toLowerCase().includes(q) ||
        exam.category.toLowerCase().includes(q) ||
        exam.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [exams, categoryFilter, toolSearchQuery]);

  const content = (
    <div
      id="all-exams"
      className={`${standalone ? "pt-0" : "pt-4"} scroll-mt-20 space-y-4`}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#0F172A] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#2864E8] shrink-0" />
            <span>All {exams.length} Official Exam &amp; Identity Tools</span>
          </h2>
          <p className="text-xs text-[#64748B]">
            Select any dedicated Indian exam, scanner, passport photo, or document portal preset.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={toolSearchQuery}
            onChange={(e) => setToolSearchQuery(e.target.value)}
            placeholder="Search SSC, UPSC, IBPS, PAN, PDF..."
            aria-label="Search official exam tools"
            className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-[12px] border border-[#E2E8F0] bg-white focus:border-[#2864E8] focus:outline-none text-base sm:text-sm text-[#0F172A] placeholder:text-[#64748B]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap pb-1">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-[12px] text-xs font-semibold whitespace-nowrap border transition ${
              categoryFilter === cat
                ? "bg-[#2864E8] text-white border-[#2864E8]"
                : "bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredExams.length === 0 ? (
        <div className="p-6 text-center rounded-[16px] bg-white border border-[#E2E8F0] text-sm text-[#64748B]">
          No exam tools matched &ldquo;{toolSearchQuery}&rdquo;.{" "}
          <button
            type="button"
            onClick={() => {
              setToolSearchQuery("");
              setCategoryFilter("All");
            }}
            className="text-[#2864E8] font-semibold underline ml-1"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredExams.map((exam) => (
            <Link
              key={exam.slug}
              href={`/${exam.slug}`}
              className="p-4 rounded-[16px] bg-white border border-[#E2E8F0] hover:border-[#2864E8] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition group flex flex-col justify-between min-h-[108px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#2864E8] group-hover:underline">
                    {exam.shortName}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F5F7FA] border border-[#E2E8F0] text-[#0F172A] text-[10px] font-bold shrink-0">
                    {exam.dpi} DPI
                  </span>
                </div>
                <div className="text-xs text-[#64748B] mt-1 line-clamp-1">
                  {exam.title}
                </div>
              </div>
              <div className="text-[11px] text-[#64748B] mt-3 pt-2.5 border-t border-[#E2E8F0]/70 flex items-center justify-between">
                <span className="font-medium text-[#0F172A]">
                  {exam.widthPx}×{exam.heightPx} px
                </span>
                <span className="font-bold text-[#16A34A]">
                  {exam.minKB}–{exam.maxKB} KB ({exam.format})
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  if (standalone) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {content}
      </section>
    );
  }

  return content;
}
