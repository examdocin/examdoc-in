"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShieldCheck, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Photo Maker", href: "/photo-maker" },
  { label: "Sign & Thumb", href: "/sign-and-thumb" },
  { label: "Doc Scanner", href: "/doc-scanner" },
  { label: "PDF <100KB", href: "/pdf-compressor" },
  { label: "All Exams", href: "/all-exams" }
];

function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/photo-maker") {
    return pathname === "/" || pathname === "/photo-maker";
  }
  if (href === "/pdf-compressor") {
    return (
      pathname === "/pdf-compressor" ||
      pathname === "/merge-pdf" ||
      pathname === "/split-pdf"
    );
  }
  return pathname === href;
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Warm all 5 primary tool routes once idle so menu clicks open instantly
  useEffect(() => {
    const timer = setTimeout(() => {
      NAV_LINKS.forEach((item) => {
        if (!isNavItemActive(pathname, item.href)) {
          router.prefetch(item.href);
        }
      });
    }, 250);
    return () => clearTimeout(timer);
  }, [pathname, router]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2">
        {/* Left: Clean ExamDoc Brand */}
        <Link
          href="/"
          aria-label="ExamDoc"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center shrink-0 min-h-[44px]"
        >
          <span className="text-lg font-extrabold tracking-tight text-[#0F172A]">
            Exam<span className="text-[#2864E8]">Doc</span>
          </span>
        </Link>

        {/* Center (Desktop md+): Curved Pill Box Containing Clickable Navigation Menu */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[#F5F7FA] border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch
                onMouseEnter={() => router.prefetch(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center justify-center px-2.5 lg:px-3.5 min-h-[36px] rounded-full text-[13px] lg:text-sm font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2864E8]/40 ${
                  isActive
                    ? "bg-[#2864E8] text-white shadow-[0_1px_3px_rgba(40,100,232,0.28)]"
                    : "text-[#475569] hover:text-[#2864E8] hover:bg-white hover:shadow-[0_1px_3px_rgba(15,23,42,0.08)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Compact Private Indicator + Mobile Menu Button */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">100% Private</span>
            <span className="sm:hidden">Private</span>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[12px] border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F5F7FA] transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-b border-[#E2E8F0] px-4 py-3 space-y-1 shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch
                onMouseEnter={() => router.prefetch(item.href)}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center px-3.5 min-h-[44px] rounded-[12px] text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#2864E8]/10 text-[#2864E8]"
                    : "text-[#0F172A] hover:bg-[#F5F7FA] hover:text-[#2864E8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
