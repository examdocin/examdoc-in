"use client";

import React, { useState } from "react";
import { ExamPromptTemplate } from "@/data/examTypes";
import { Copy, Check, Sparkles } from "lucide-react";

interface PromptCopyCardsProps {
  prompts: ExamPromptTemplate[];
}

export default function PromptCopyCards({ prompts }: PromptCopyCardsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(idx);
      setTimeout(() => {
        setCopiedIndex((curr) => (curr === idx ? null : curr));
      }, 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedIndex(idx);
      setTimeout(() => {
        setCopiedIndex((curr) => (curr === idx ? null : curr));
      }, 2200);
    }
  };

  return (
    <section className="bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="w-5 h-5 text-[#2864E8] shrink-0" />
          <h2 className="text-base sm:text-xl font-extrabold text-[#0F172A]">
            Ready-to-Copy ChatGPT &amp; Gemini Passport Photo Prompts (2026)
          </h2>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#2864E8]/10 text-[#2864E8]">
          1-Click Copy
        </span>
      </div>

      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
        Copy any prompt below, paste it with your selfie in ChatGPT or Gemini, then upload the generated PNG into the{" "}
        <strong className="text-[#0F172A]">ExamDoc Photo Maker above</strong> to convert it into an official 200/300 DPI JPG (20–50 KB) or 4×6 studio print sheet.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prompts.map((item, idx) => {
          const isCopied = copiedIndex === idx;
          return (
            <div
              key={item.title}
              className="rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[11px] font-semibold text-[#2864E8]">
                  Best for: {item.useCase}
                </p>
                <div className="mt-2 p-3 rounded-[10px] bg-white border border-[#E2E8F0] text-xs text-[#0F172A] leading-relaxed font-mono break-words select-all">
                  {item.prompt}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item.prompt, idx)}
                className={`w-full min-h-[44px] px-4 rounded-[12px] text-xs font-semibold flex items-center justify-center gap-2 transition ${
                  isCopied
                    ? "bg-[#16A34A] text-white"
                    : "bg-[#2864E8] hover:bg-[#1E52C8] text-white"
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Copied Prompt! Paste in ChatGPT / Gemini</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
