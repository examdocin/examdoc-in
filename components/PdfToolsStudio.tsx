"use client";

import React, { useState, useEffect, useCallback } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import {
  FileText,
  Layers,
  Scissors,
  Image as ImageIcon,
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
  Trash2,
  RotateCw,
  RefreshCw,
  Minimize2,
  Check
} from "lucide-react";
import { loadImageFromFile } from "@/lib/imageProcessing";
import {
  packImagesToCompliantPdf,
  PdfPageItem,
  PackedPdfResult
} from "@/lib/pdfBinaryEngine";
import { createDemoDocumentPages } from "@/lib/sampleGenerator";
import {
  LoadedPdfInfo,
  ResizedPdfResult,
  MergedPdfResult,
  SplitPageOutput,
  inspectPdfFile,
  createDemoSamplePdf,
  resizePdfBytes,
  mergePdfDocuments,
  parsePageRangeInput,
  splitPdfExtractPages,
  splitPdfIntoIndividualPages
} from "@/lib/pdfToolsEngine";

export type PdfToolTab = "resize" | "merge" | "split" | "images";

interface PdfToolsStudioProps {
  initialTab?: PdfToolTab;
}

const PDF_TABS: {
  id: PdfToolTab;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "resize",
    title: "PDF Resizer",
    subtitle: "Compress to exact KB",
    icon: Minimize2
  },
  {
    id: "merge",
    title: "Merge PDF",
    subtitle: "Combine multiple PDFs",
    icon: Layers
  },
  {
    id: "split",
    title: "Split PDF",
    subtitle: "Extract or split pages",
    icon: Scissors
  },
  {
    id: "images",
    title: "Images to PDF",
    subtitle: "JPG/PNG under 100KB",
    icon: ImageIcon
  }
];

const RESIZE_BUDGETS = [
  { label: "Under 100 KB", maxKB: 95, desc: "50–95 KB strict limit" },
  { label: "Under 200 KB", maxKB: 190, desc: "100–190 KB portals" },
  { label: "Under 300 KB", maxKB: 285, desc: "150–285 KB standard" },
  { label: "Under 500 KB", maxKB: 485, desc: "High clarity <500 KB" },
  { label: "Under 1 MB", maxKB: 980, desc: "Crisp <1 MB document" }
];

const IMAGE_PDF_BUDGETS = [
  { title: "Under 100 KB", desc: "50–95 KB compact PDF", min: 50, max: 95 },
  { title: "Under 200 KB", desc: "100–190 KB balanced PDF", min: 100, max: 190 },
  { title: "Under 300 KB", desc: "150–285 KB high clarity", min: 150, max: 285 }
];

function downloadPdfBlob(blob: Blob, filename: string, toolType: string) {
  try {
    sendGAEvent("event", "document_download", {
      exam_slug: "pdf-tools",
      tool_type: toolType,
      filename
    });
  } catch {
    // Ignore analytics blocks
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Unified client-side PDF toolkit: PDF Resizer, Merge PDF, Split PDF, and Images to PDF.
 */
export default function PdfToolsStudio({
  initialTab = "resize"
}: PdfToolsStudioProps) {
  const [activeTool, setActiveTool] = useState<PdfToolTab>(initialTab);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // ==================== 1. PDF RESIZER STATE ====================
  const [resizeSource, setResizeSource] = useState<LoadedPdfInfo | null>(null);
  const [resizeLoadingFile, setResizeLoadingFile] = useState<boolean>(false);
  const [resizeMaxKB, setResizeMaxKB] = useState<number>(95);
  const [customTargetKB, setCustomTargetKB] = useState<string>("95");
  const [resizeEnhanceText, setResizeEnhanceText] = useState<boolean>(false);
  const [resizeGrayscale, setResizeGrayscale] = useState<boolean>(false);
  const [resizeKeepVector, setResizeKeepVector] = useState<boolean>(true);
  const [resizedResult, setResizedResult] = useState<ResizedPdfResult | null>(null);
  const [resizeProcessing, setResizeProcessing] = useState<boolean>(false);

  // ==================== 2. MERGE PDF STATE ====================
  const [mergeList, setMergeList] = useState<LoadedPdfInfo[]>([]);
  const [mergeLoadingFiles, setMergeLoadingFiles] = useState<boolean>(false);
  const [mergedResult, setMergedResult] = useState<MergedPdfResult | null>(null);
  const [mergeProcessing, setMergeProcessing] = useState<boolean>(false);

  // ==================== 3. SPLIT PDF STATE ====================
  const [splitSource, setSplitSource] = useState<LoadedPdfInfo | null>(null);
  const [splitLoadingFile, setSplitLoadingFile] = useState<boolean>(false);
  const [splitMode, setSplitMode] = useState<"extract-one" | "split-each">("extract-one");
  const [splitSelectedPages, setSplitSelectedPages] = useState<number[]>([]); // 1-based page numbers
  const [splitRangeText, setSplitRangeText] = useState<string>("1-2");
  const [splitSingleResult, setSplitSingleResult] = useState<MergedPdfResult | null>(null);
  const [splitEachResults, setSplitEachResults] = useState<SplitPageOutput[]>([]);
  const [splitProcessing, setSplitProcessing] = useState<boolean>(false);

  // ==================== 4. IMAGES TO PDF STATE (EXISTING FEATURE) ====================
  const [imgPages, setImgPages] = useState<PdfPageItem[]>([]);
  const [imgMinKB, setImgMinKB] = useState<number>(50);
  const [imgMaxKB, setImgMaxKB] = useState<number>(95);
  const [twoPerPage, setTwoPerPage] = useState<boolean>(false);
  const [imgSharpen, setImgSharpen] = useState<boolean>(true);
  const [imgGrayscale, setImgGrayscale] = useState<boolean>(false);
  const [packedImgPdf, setPackedImgPdf] = useState<PackedPdfResult | null>(null);
  const [imgPdfProcessing, setImgPdfProcessing] = useState<boolean>(false);

  // Load lightweight sample PDF on mount; lazy-load Images-to-PDF demo only when Images tab is opened
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const demoPdf = await createDemoSamplePdf("Sample Document");
        if (!mounted) return;
        setResizeSource(demoPdf);
        setSplitSource(demoPdf);
        setSplitSelectedPages([1]);
        setSplitRangeText("1");
      } catch {
        // Ignore demo init error
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (activeTool !== "images" || imgPages.length > 0) return;
    let mounted = true;
    (async () => {
      try {
        const demoImgPages = await createDemoDocumentPages();
        if (!mounted) return;
        setImgPages((prev) =>
          prev.length > 0
            ? prev
            : demoImgPages.map((d, idx) => ({
                id: `demo-img-${idx}`,
                name: d.name,
                image: d.image,
                rotation: 0
              }))
        );
      } catch {
        // Ignore demo init error
      }
    })();
    return () => {
      mounted = false;
    };
  }, [activeTool, imgPages.length]);

  // Auto-run PDF Resizer whenever active & source/target options change
  useEffect(() => {
    if (activeTool !== "resize") return;
    if (!resizeSource) {
      setResizedResult(null);
      return;
    }
    let cancelled = false;
    setResizeProcessing(true);
    const timer = setTimeout(async () => {
      try {
        const res = await resizePdfBytes(resizeSource.bytes, {
          maxKB: Math.max(20, resizeMaxKB),
          grayscale: resizeGrayscale,
          enhanceText: resizeEnhanceText,
          keepOriginalIfSmaller: resizeKeepVector
        });
        if (!cancelled) {
          setResizedResult(res);
          setResizeProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Could not resize PDF"
          );
          setResizeProcessing(false);
        }
      }
    }, 140);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    activeTool,
    resizeSource,
    resizeMaxKB,
    resizeEnhanceText,
    resizeGrayscale,
    resizeKeepVector
  ]);

  // Auto-run Merge PDF whenever active & mergeList has 2+ PDFs
  useEffect(() => {
    if (activeTool !== "merge") return;
    if (mergeList.length < 2) {
      setMergedResult(null);
      return;
    }
    let cancelled = false;
    setMergeProcessing(true);
    const timer = setTimeout(async () => {
      try {
        const res = await mergePdfDocuments(mergeList);
        if (!cancelled) {
          setMergedResult(res);
          setMergeProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Could not merge PDFs"
          );
          setMergeProcessing(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [activeTool, mergeList]);

  // Auto-run Images-to-PDF packer (active tab only)
  useEffect(() => {
    if (activeTool !== "images") return;
    if (imgPages.length === 0) {
      setPackedImgPdf(null);
      return;
    }
    let cancelled = false;
    setImgPdfProcessing(true);
    const timer = setTimeout(async () => {
      try {
        const res = await packImagesToCompliantPdf(imgPages, {
          minKB: imgMinKB,
          maxKB: imgMaxKB,
          mergeFrontBackOnSinglePage: twoPerPage,
          enhanceDocumentContrast: imgSharpen,
          grayscaleMode: imgGrayscale
        });
        if (!cancelled) {
          setPackedImgPdf(res);
          setImgPdfProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Could not build PDF from images"
          );
          setImgPdfProcessing(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    activeTool,
    imgPages,
    imgMinKB,
    imgMaxKB,
    twoPerPage,
    imgSharpen,
    imgGrayscale
  ]);

  // Auto-update Split PDF output when active & source/mode/selected pages change
  useEffect(() => {
    if (activeTool !== "split") return;
    if (!splitSource || splitSelectedPages.length === 0) {
      setSplitSingleResult(null);
      setSplitEachResults([]);
      return;
    }
    let cancelled = false;
    setSplitProcessing(true);
    const zeroIndices = splitSelectedPages
      .filter((p) => p >= 1 && p <= splitSource.pageCount)
      .map((p) => p - 1);

    const timer = setTimeout(async () => {
      try {
        if (zeroIndices.length === 0) {
          if (!cancelled) {
            setSplitSingleResult(null);
            setSplitEachResults([]);
            setSplitProcessing(false);
          }
          return;
        }
        if (splitMode === "extract-one") {
          const res = await splitPdfExtractPages(splitSource.bytes, zeroIndices);
          if (!cancelled) {
            setSplitSingleResult(res);
            setSplitEachResults([]);
            setSplitProcessing(false);
          }
        } else {
          const each = await splitPdfIntoIndividualPages(
            splitSource.bytes,
            zeroIndices,
            splitSource.name
          );
          if (!cancelled) {
            setSplitEachResults(each);
            setSplitSingleResult(null);
            setSplitProcessing(false);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Could not split PDF"
          );
          setSplitProcessing(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [activeTool, splitSource, splitMode, splitSelectedPages]);

  // ==================== HANDLERS ====================

  const handleResizePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrorMessage(null);
    setResizeLoadingFile(true);
    try {
      const loaded = await inspectPdfFile(file);
      setResizeSource(loaded);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load PDF");
    } finally {
      setResizeLoadingFile(false);
    }
  };

  const handleMergePdfsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;
    setErrorMessage(null);
    setMergeLoadingFiles(true);
    try {
      const loadedItems: LoadedPdfInfo[] = [];
      for (const f of files) {
        loadedItems.push(await inspectPdfFile(f));
      }
      setMergeList((prev) => [...prev, ...loadedItems]);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load PDF files");
    } finally {
      setMergeLoadingFiles(false);
    }
  };

  const handleLoadSampleMergePdfs = async () => {
    setErrorMessage(null);
    setMergeLoadingFiles(true);
    try {
      const [a, b] = await Promise.all([
        createDemoSamplePdf("Part 1 Document"),
        createDemoSamplePdf("Part 2 Document")
      ]);
      setMergeList([a, b]);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load sample PDFs");
    } finally {
      setMergeLoadingFiles(false);
    }
  };

  const handleSplitPdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErrorMessage(null);
    setSplitLoadingFile(true);
    try {
      const loaded = await inspectPdfFile(file);
      setSplitSource(loaded);
      const allPages = Array.from({ length: loaded.pageCount }, (_, i) => i + 1);
      setSplitSelectedPages(allPages);
      setSplitRangeText(loaded.pageCount > 1 ? `1-${loaded.pageCount}` : "1");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load PDF");
    } finally {
      setSplitLoadingFile(false);
    }
  };

  const applySplitRangeText = useCallback(
    (rawText: string) => {
      setSplitRangeText(rawText);
      if (!splitSource) return;
      try {
        const zeroIdx = parsePageRangeInput(rawText, splitSource.pageCount);
        setSplitSelectedPages(zeroIdx.map((i) => i + 1));
        setErrorMessage(null);
      } catch {
        // Wait for user to finish typing valid range before throwing error banner
      }
    },
    [splitSource]
  );

  const toggleSplitPage = (pageNum: number) => {
    setSplitSelectedPages((prev) => {
      const next = prev.includes(pageNum)
        ? prev.filter((n) => n !== pageNum)
        : [...prev, pageNum].sort((a, b) => a - b);
      setSplitRangeText(next.join(", "));
      return next;
    });
  };

  const handleImgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;
    setErrorMessage(null);
    try {
      const remaining = Math.max(0, 5 - imgPages.length);
      const toLoad = files.slice(0, Math.max(1, remaining));
      const loaded: PdfPageItem[] = [];
      for (const f of toLoad) {
        const img = await loadImageFromFile(f);
        loaded.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: f.name,
          image: img,
          rotation: 0
        });
      }
      setImgPages((prev) => [...prev, ...loaded].slice(0, 5));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to load images");
    }
  };

  const handleSendMergedToResizer = async () => {
    if (!mergedResult) return;
    setErrorMessage(null);
    setResizeLoadingFile(true);
    try {
      const info = await inspectPdfFile(
        new File([mergedResult.blob], "merged-document.pdf", {
          type: "application/pdf"
        })
      );
      setResizeSource(info);
      setActiveTool("resize");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not open merged PDF");
    } finally {
      setResizeLoadingFile(false);
    }
  };

  const getStickyAction = (): {
    line1: string;
    line2: string;
    ctaLabel: string;
    onTrigger: () => void;
  } | null => {
    if (activeTool === "resize" && resizedResult && resizeSource) {
      return {
        line1: `Target <${resizeMaxKB} KB • PDF`,
        line2: `${resizedResult.pageCount} ${resizedResult.pageCount === 1 ? "Page" : "Pages"} • Ready`,
        ctaLabel: `Download (${resizedResult.sizeKB} KB)`,
        onTrigger: () =>
          downloadPdfBlob(
            resizedResult.blob,
            `${resizeSource.name.replace(/\.pdf$/i, "")}-${Math.round(resizedResult.sizeKB)}kb.pdf`,
            "pdf-resizer"
          )
      };
    }
    if (activeTool === "merge" && mergedResult) {
      return {
        line1: `${mergeList.length} PDFs Merged`,
        line2: `${mergedResult.pageCount} Total Pages`,
        ctaLabel: `Download (${mergedResult.sizeKB} KB)`,
        onTrigger: () =>
          downloadPdfBlob(
            mergedResult.blob,
            `merged-${mergedResult.pageCount}-pages.pdf`,
            "pdf-merge"
          )
      };
    }
    if (activeTool === "split" && splitMode === "extract-one" && splitSingleResult && splitSource) {
      return {
        line1: `${splitSingleResult.pageCount} Extracted Pages`,
        line2: `PDF Ready`,
        ctaLabel: `Download (${splitSingleResult.sizeKB} KB)`,
        onTrigger: () =>
          downloadPdfBlob(
            splitSingleResult.blob,
            `${splitSource.name.replace(/\.pdf$/i, "")}-split.pdf`,
            "pdf-split"
          )
      };
    }
    if (activeTool === "images" && packedImgPdf) {
      return {
        line1: `Under ${packedImgPdf.maxKB} KB • PDF`,
        line2: `${packedImgPdf.pageCount} A4 ${packedImgPdf.pageCount === 1 ? "Page" : "Pages"}`,
        ctaLabel: `Download (${packedImgPdf.sizeKB} KB)`,
        onTrigger: () =>
          downloadPdfBlob(
            packedImgPdf.blob,
            `document-${Math.round(packedImgPdf.sizeKB)}kb.pdf`,
            "images-to-pdf"
          )
      };
    }
    return null;
  };

  const stickyAction = getStickyAction();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* 4 Clean PDF Tool Switcher Cards */}
      <div
        role="tablist"
        aria-label="PDF Suite Tools"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
      >
        {PDF_TABS.map((t) => {
          const Icon = t.icon;
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setErrorMessage(null);
                setActiveTool(t.id);
              }}
              className={`min-h-[56px] p-3 rounded-[16px] border transition-all flex items-center gap-2.5 text-left ${
                isActive
                  ? "bg-[#2864E8] text-white border-[#2864E8] shadow-[0_2px_8px_rgba(40,100,232,0.22)]"
                  : "bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 ${
                  isActive ? "bg-white/20 text-white" : "bg-[#F5F7FA] text-[#2864E8]"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold leading-tight truncate">
                  {t.title}
                </div>
                <div
                  className={`text-[11px] truncate ${
                    isActive ? "text-white/80" : "text-[#64748B]"
                  }`}
                >
                  {t.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage(null)}
            className="min-h-[44px] px-2 text-xs font-semibold underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ==================== TAB 1: PDF RESIZER ==================== */}
      {activeTool === "resize" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 space-y-4 overflow-hidden">
            <label className="group cursor-pointer w-full min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                    {resizeLoadingFile ? "Reading PDF..." : "Tap to Upload Any PDF File"}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {resizeSource
                      ? `Loaded: ${resizeSource.name} (${resizeSource.pageCount} pages, ${resizeSource.sizeKB} KB)`
                      : "Compress PDF to exact KB target in your browser"}
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Choose PDF
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResizePdfUpload}
                className="hidden"
              />
            </label>

            {/* Target Max Size Presets */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Choose Target PDF Size Limit
                </span>
                <div className="flex items-center gap-1.5">
                  <label htmlFor="custom-pdf-kb" className="text-xs font-semibold text-[#64748B]">
                    Custom KB:
                  </label>
                  <input
                    id="custom-pdf-kb"
                    type="number"
                    min={20}
                    max={5000}
                    value={customTargetKB}
                    onChange={(e) => {
                      setCustomTargetKB(e.target.value);
                      const parsed = Number(e.target.value);
                      if (Number.isFinite(parsed) && parsed >= 20 && parsed <= 5000) {
                        setResizeMaxKB(parsed);
                      }
                    }}
                    className="w-20 min-h-[36px] px-2.5 py-1 rounded-[10px] border border-[#E2E8F0] bg-[#F5F7FA] text-xs font-bold text-[#0F172A] focus:border-[#2864E8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {RESIZE_BUDGETS.map((b) => {
                  const active = resizeMaxKB === b.maxKB;
                  return (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => {
                        setResizeMaxKB(b.maxKB);
                        setCustomTargetKB(String(b.maxKB));
                      }}
                      className={`min-h-[48px] p-2.5 rounded-[12px] border text-left transition ${
                        active
                          ? "bg-[#2864E8] text-white border-[#2864E8]"
                          : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-extrabold">{b.label}</div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          active ? "text-white/80" : "text-[#64748B]"
                        }`}
                      >
                        {b.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quality & Cleanup Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resizeKeepVector}
                  onChange={(e) => setResizeKeepVector(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Keep Vector If Under Limit
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resizeEnhanceText}
                  onChange={(e) => setResizeEnhanceText(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Sharpen Text
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resizeGrayscale}
                  onChange={(e) => setResizeGrayscale(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Black &amp; White Scan
                </span>
              </label>
            </div>

            {resizeSource && resizeSource.thumbnails.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Pages Preview ({resizeSource.pageCount})
                </span>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {resizeSource.thumbnails.slice(0, 8).map((thumb, idx) => (
                    <div
                      key={idx}
                      className="shrink-0 w-16 rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] p-1 text-center"
                    >
                      {thumb && (
                        <img
                          src={thumb}
                          alt={`Page ${idx + 1}`}
                          className="w-full h-20 object-contain bg-white rounded"
                        />
                      )}
                      <span className="text-[10px] font-semibold text-[#64748B] block mt-0.5">
                        P.{idx + 1}
                      </span>
                    </div>
                  ))}
                  {resizeSource.pageCount > 8 && (
                    <div className="shrink-0 w-16 h-[106px] rounded-lg border border-dashed border-[#E2E8F0] bg-[#F5F7FA] flex items-center justify-center text-xs font-bold text-[#64748B] text-center px-1">
                      +{resizeSource.pageCount - 8} more
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Output Card */}
          <div className="order-2 lg:col-span-5 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                  Resized PDF Output
                </h3>
                <p className="text-xs text-[#64748B]">
                  Target Limit: Under {resizeMaxKB} KB
                </p>
              </div>
              {resizedResult && (
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                    resizedResult.withinTarget
                      ? "bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A]"
                      : "bg-amber-50 border border-amber-200 text-amber-800"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{resizedResult.sizeKB} KB</span>
                </span>
              )}
            </div>

            {resizeProcessing && (
              <div className="p-6 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-[#2864E8] animate-spin mx-auto" />
                <div className="text-xs font-semibold text-[#64748B]">
                  Compressing PDF in your browser...
                </div>
              </div>
            )}

            {!resizeProcessing && resizedResult && resizeSource && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Original
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0F172A] mt-0.5">
                      {resizedResult.originalSizeKB} KB
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      New Size
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#16A34A] mt-0.5">
                      {resizedResult.sizeKB} KB
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Saved
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2864E8] mt-0.5">
                      {resizedResult.originalSizeKB > 0
                        ? `${Math.max(
                            0,
                            Math.round(
                              ((resizedResult.originalSizeKB - resizedResult.sizeKB) /
                                resizedResult.originalSizeKB) *
                                100
                            )
                          )}%`
                        : "0%"}
                    </div>
                  </div>
                </div>

                {!resizedResult.withinTarget && (
                  <div className="p-3 rounded-[12px] bg-amber-50 border border-amber-200 text-xs text-amber-800">
                    This {resizedResult.pageCount}-page PDF reached its minimum readable size at{" "}
                    <strong>{resizedResult.sizeKB} KB</strong>. Try a slightly higher KB target or
                    Split PDF to reduce page count first.
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    downloadPdfBlob(
                      resizedResult.blob,
                      `${resizeSource.name.replace(/\.pdf$/i, "")}-${Math.round(
                        resizedResult.sizeKB
                      )}kb.pdf`,
                      "pdf-resizer"
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download Resized PDF ({resizedResult.sizeKB} KB)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: MERGE PDF ==================== */}
      {activeTool === "merge" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 space-y-4 overflow-hidden">
            <label className="group cursor-pointer w-full min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                    {mergeLoadingFiles
                      ? "Loading PDF files..."
                      : "Tap to Add 2 or More PDF Files"}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    Reorder PDFs and combine them into one crisp vector PDF
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Add PDFs
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                multiple
                onChange={handleMergePdfsUpload}
                className="hidden"
              />
            </label>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                PDF Queue ({mergeList.length} {mergeList.length === 1 ? "file" : "files"})
              </span>
              <div className="flex items-center gap-2">
                {mergeList.length < 2 && (
                  <button
                    type="button"
                    onClick={handleLoadSampleMergePdfs}
                    className="min-h-[36px] px-3 py-1 rounded-[10px] bg-[#F5F7FA] border border-[#E2E8F0] hover:border-[#2864E8] text-xs font-semibold text-[#2864E8] transition"
                  >
                    Load 2 Sample PDFs
                  </button>
                )}
                {mergeList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMergeList([])}
                    className="min-h-[36px] px-2 text-xs font-semibold text-red-600 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>

            {mergeList.length === 0 ? (
              <div className="p-6 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-center text-xs text-[#64748B]">
                Add at least 2 PDF files above (or click &ldquo;Load 2 Sample PDFs&rdquo;) to merge them.
              </div>
            ) : (
              <div className="space-y-2">
                {mergeList.map((pdf, idx) => (
                  <div
                    key={pdf.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-[#2864E8] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      {pdf.thumbnails[0] ? (
                        <img
                          src={pdf.thumbnails[0]}
                          alt={pdf.name}
                          className="w-9 h-12 object-cover rounded border border-[#E2E8F0] bg-white shrink-0"
                        />
                      ) : (
                        <FileText className="w-8 h-8 text-[#2864E8] shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                          {pdf.name}
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          {pdf.pageCount} {pdf.pageCount === 1 ? "page" : "pages"} • {pdf.sizeKB} KB
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        aria-label="Move Up"
                        disabled={idx === 0}
                        onClick={() =>
                          setMergeList((prev) => {
                            const copy = [...prev];
                            const tmp = copy[idx - 1];
                            copy[idx - 1] = copy[idx];
                            copy[idx] = tmp;
                            return copy;
                          })
                        }
                        className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move Down"
                        disabled={idx === mergeList.length - 1}
                        onClick={() =>
                          setMergeList((prev) => {
                            const copy = [...prev];
                            const tmp = copy[idx + 1];
                            copy[idx + 1] = copy[idx];
                            copy[idx] = tmp;
                            return copy;
                          })
                        }
                        className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Remove PDF"
                        onClick={() =>
                          setMergeList((prev) => prev.filter((item) => item.id !== pdf.id))
                        }
                        className="min-h-[38px] min-w-[38px] rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Merged Output */}
          <div className="order-2 lg:col-span-5 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A]">Merged PDF Output</h3>
                <p className="text-xs text-[#64748B]">Lossless vector PDF merge</p>
              </div>
              {mergedResult && (
                <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{mergedResult.sizeKB} KB</span>
                </span>
              )}
            </div>

            {mergeProcessing && (
              <div className="p-6 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-[#2864E8] animate-spin mx-auto" />
                <div className="text-xs font-semibold text-[#64748B]">Merging PDFs...</div>
              </div>
            )}

            {!mergeProcessing && !mergedResult && (
              <div className="p-6 rounded-[12px] border border-dashed border-[#E2E8F0] bg-[#F5F7FA] text-center text-xs text-[#64748B]">
                Add at least 2 PDFs to combine them into a single file.
              </div>
            )}

            {!mergeProcessing && mergedResult && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">Files</div>
                    <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                      {mergeList.length}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">Pages</div>
                    <div className="text-sm font-bold text-[#2864E8] mt-0.5">
                      {mergedResult.pageCount}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">Size</div>
                    <div className="text-sm font-extrabold text-[#16A34A] mt-0.5">
                      {mergedResult.sizeKB} KB
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadPdfBlob(
                      mergedResult.blob,
                      `merged-${mergedResult.pageCount}-pages.pdf`,
                      "pdf-merge"
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download Merged PDF ({mergedResult.sizeKB} KB)</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendMergedToResizer}
                  className="w-full min-h-[42px] py-2 px-4 rounded-[12px] bg-[#F5F7FA] hover:bg-[#2864E8]/10 border border-[#E2E8F0] hover:border-[#2864E8] text-[#2864E8] font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  <Minimize2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Resize Merged PDF to Under 100KB / 200KB</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: SPLIT PDF ==================== */}
      {activeTool === "split" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 space-y-4 overflow-hidden">
            <label className="group cursor-pointer w-full min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                    {splitLoadingFile ? "Reading PDF pages..." : "Tap to Upload PDF to Split"}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {splitSource
                      ? `Loaded: ${splitSource.name} (${splitSource.pageCount} pages, ${splitSource.sizeKB} KB)`
                      : "Extract a page range or split into separate page PDFs"}
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Choose PDF
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleSplitPdfUpload}
                className="hidden"
              />
            </label>

            {/* Split Output Mode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSplitMode("extract-one")}
                className={`min-h-[48px] p-3 rounded-[12px] border text-left transition ${
                  splitMode === "extract-one"
                    ? "bg-[#2864E8] text-white border-[#2864E8]"
                    : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                }`}
              >
                <div className="text-xs sm:text-sm font-extrabold">
                  Extract Selected into 1 PDF
                </div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    splitMode === "extract-one" ? "text-white/80" : "text-[#64748B]"
                  }`}
                >
                  Save selected pages together
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSplitMode("split-each")}
                className={`min-h-[48px] p-3 rounded-[12px] border text-left transition ${
                  splitMode === "split-each"
                    ? "bg-[#2864E8] text-white border-[#2864E8]"
                    : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                }`}
              >
                <div className="text-xs sm:text-sm font-extrabold">
                  Split Into Separate PDFs
                </div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    splitMode === "split-each" ? "text-white/80" : "text-[#64748B]"
                  }`}
                >
                  1 PDF file per selected page
                </div>
              </button>
            </div>

            {splitSource && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                    <label
                      htmlFor="split-range-input"
                      className="text-xs font-bold text-[#0F172A] shrink-0"
                    >
                      Pages / Range:
                    </label>
                    <input
                      id="split-range-input"
                      type="text"
                      value={splitRangeText}
                      onChange={(e) => applySplitRangeText(e.target.value)}
                      onBlur={() => {
                        if (!splitSource || !splitRangeText.trim()) return;
                        try {
                          parsePageRangeInput(splitRangeText, splitSource.pageCount);
                        } catch (err) {
                          setErrorMessage(
                            err instanceof Error ? err.message : "Invalid page range"
                          );
                        }
                      }}
                      placeholder={`e.g. 1-${splitSource.pageCount} or 1, 3`}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-[10px] border border-[#E2E8F0] bg-[#F5F7FA] text-xs font-semibold text-[#0F172A] focus:border-[#2864E8] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const all = Array.from(
                          { length: splitSource.pageCount },
                          (_, i) => i + 1
                        );
                        setSplitSelectedPages(all);
                        setSplitRangeText(
                          splitSource.pageCount > 1 ? `1-${splitSource.pageCount}` : "1"
                        );
                      }}
                      className="text-xs font-semibold text-[#2864E8] hover:underline"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSplitSelectedPages([]);
                        setSplitRangeText("");
                      }}
                      className="text-xs font-semibold text-[#64748B] hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Clickable Page Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[340px] overflow-y-auto p-1">
                  {Array.from({ length: splitSource.pageCount }, (_, i) => i + 1).map(
                    (pageNum) => {
                      const isSelected = splitSelectedPages.includes(pageNum);
                      const thumb = splitSource.thumbnails[pageNum - 1];
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => toggleSplitPage(pageNum)}
                          className={`relative rounded-[12px] p-1.5 border text-center transition ${
                            isSelected
                              ? "border-[#2864E8] bg-[#2864E8]/5 ring-2 ring-[#2864E8]/25"
                              : "border-[#E2E8F0] bg-[#F5F7FA] opacity-75 hover:opacity-100"
                          }`}
                        >
                          {isSelected && (
                            <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#2864E8] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={`Page ${pageNum}`}
                              className="w-full h-24 object-contain bg-white rounded-md border border-[#E2E8F0]"
                            />
                          ) : (
                            <div className="w-full h-24 bg-white rounded-md border border-[#E2E8F0] flex items-center justify-center text-xs font-bold text-[#64748B]">
                              Page {pageNum}
                            </div>
                          )}
                          <span className="block text-[11px] font-bold text-[#0F172A] mt-1">
                            Page {pageNum}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Split Output */}
          <div className="order-2 lg:col-span-5 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A]">Split PDF Output</h3>
                <p className="text-xs text-[#64748B]">
                  {splitSelectedPages.length} of {splitSource?.pageCount || 0} pages selected
                </p>
              </div>
              {splitSingleResult && (
                <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{splitSingleResult.sizeKB} KB</span>
                </span>
              )}
            </div>

            {splitProcessing && (
              <div className="p-6 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-[#2864E8] animate-spin mx-auto" />
                <div className="text-xs font-semibold text-[#64748B]">Splitting PDF...</div>
              </div>
            )}

            {!splitProcessing && splitSelectedPages.length === 0 && (
              <div className="p-6 rounded-[12px] border border-dashed border-[#E2E8F0] bg-[#F5F7FA] text-center text-xs text-[#64748B]">
                Select at least 1 page (or enter a range like 1-2) to split.
              </div>
            )}

            {!splitProcessing &&
              splitMode === "extract-one" &&
              splitSingleResult &&
              splitSource && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                      <div className="text-[10px] font-bold uppercase text-[#64748B]">
                        Extracted Pages
                      </div>
                      <div className="text-sm font-bold text-[#2864E8] mt-0.5">
                        {splitSingleResult.pageCount}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                      <div className="text-[10px] font-bold uppercase text-[#64748B]">
                        Output Size
                      </div>
                      <div className="text-sm font-extrabold text-[#16A34A] mt-0.5">
                        {splitSingleResult.sizeKB} KB
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      downloadPdfBlob(
                        splitSingleResult.blob,
                        `${splitSource.name.replace(/\.pdf$/i, "")}-pages-${splitSelectedPages.join(
                          "-"
                        )}.pdf`,
                        "pdf-split"
                      )
                    }
                    className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Download Extracted PDF ({splitSingleResult.sizeKB} KB)</span>
                  </button>
                </div>
              )}

            {!splitProcessing &&
              splitMode === "split-each" &&
              splitEachResults.length > 0 && (
                <div className="space-y-3">
                  <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
                    {splitEachResults.map((item) => (
                      <div
                        key={item.pageNumber}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#0F172A] truncate">
                            Page {item.pageNumber} — {item.filename}
                          </div>
                          <div className="text-[11px] text-[#64748B]">{item.sizeKB} KB</div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            downloadPdfBlob(item.blob, item.filename, "pdf-split-each")
                          }
                          className="min-h-[36px] px-3 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center gap-1 shrink-0 transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {splitEachResults.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        splitEachResults.forEach((item, idx) => {
                          setTimeout(() => {
                            downloadPdfBlob(item.blob, item.filename, "pdf-split-all");
                          }, idx * 250);
                        });
                      }}
                      className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Download All {splitEachResults.length} Separate PDFs</span>
                    </button>
                  )}
                </div>
              )}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: IMAGES TO PDF (<100KB / <200KB / <300KB) ==================== */}
      {activeTool === "images" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 space-y-4 overflow-hidden">
            <label className="group cursor-pointer w-full min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold text-[#0F172A]">
                    Tap to Add Document Images (1–5)
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    Combines JPG, PNG, or WebP images into one PDF under 100KB, 200KB, or 300KB
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Add Images
              </span>
              <input
                type="file"
                accept="image/*,.webp,.png,.jpg,.jpeg"
                multiple
                onChange={handleImgUpload}
                className="hidden"
              />
            </label>

            {/* Target Size Limit */}
            <div className="space-y-2">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Choose Maximum PDF Size Limit
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {IMAGE_PDF_BUDGETS.map((b) => {
                  const active = imgMaxKB === b.max;
                  return (
                    <button
                      key={b.title}
                      type="button"
                      onClick={() => {
                        setImgMinKB(b.min);
                        setImgMaxKB(b.max);
                      }}
                      className={`min-h-[48px] p-3 rounded-[12px] border text-left transition ${
                        active
                          ? "bg-[#2864E8] text-white border-[#2864E8]"
                          : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                      }`}
                    >
                      <div className="text-sm font-extrabold">{b.title}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          active ? "text-white/80" : "text-[#64748B]"
                        }`}
                      >
                        {b.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout & Enhancement Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoPerPage}
                  onChange={(e) => setTwoPerPage(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  2 Images per A4 Page
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={imgSharpen}
                  onChange={(e) => setImgSharpen(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Sharpen Small Text
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={imgGrayscale}
                  onChange={(e) => setImgGrayscale(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2864E8] shrink-0"
                />
                <span className="text-xs font-semibold text-[#0F172A]">
                  Black &amp; White Scan
                </span>
              </label>
            </div>

            {/* Selected Pages List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Selected Pages ({imgPages.length} / 5)
                </span>
                {imgPages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setImgPages([])}
                    className="min-h-[36px] px-2 text-xs text-red-600 hover:underline font-semibold"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {imgPages.map((page, index) => (
                <div
                  key={page.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-[12px] border border-[#E2E8F0] bg-[#F5F7FA]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#2864E8] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <img
                      src={page.image.src}
                      alt={page.name}
                      className="w-10 h-10 object-cover rounded-lg border border-[#E2E8F0] bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                        {page.name}
                      </div>
                      <div className="text-[11px] text-[#64748B]">
                        {page.image.naturalWidth}×{page.image.naturalHeight} px
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      aria-label="Rotate 90 degrees"
                      onClick={() =>
                        setImgPages((prev) =>
                          prev.map((p, i) =>
                            i === index ? { ...p, rotation: (p.rotation + 90) % 360 } : p
                          )
                        )
                      }
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 flex items-center justify-center"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move Up"
                      disabled={index === 0}
                      onClick={() =>
                        setImgPages((prev) => {
                          const copy = [...prev];
                          const tmp = copy[index - 1];
                          copy[index - 1] = copy[index];
                          copy[index] = tmp;
                          return copy;
                        })
                      }
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move Down"
                      disabled={index === imgPages.length - 1}
                      onClick={() =>
                        setImgPages((prev) => {
                          const copy = [...prev];
                          const tmp = copy[index + 1];
                          copy[index + 1] = copy[index];
                          copy[index] = tmp;
                          return copy;
                        })
                      }
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-100 disabled:opacity-35 flex items-center justify-center"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete Page"
                      onClick={() =>
                        setImgPages((prev) => prev.filter((p) => p.id !== page.id))
                      }
                      className="min-h-[38px] min-w-[38px] rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Output Card */}
          <div className="order-2 lg:col-span-5 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                  Compressed PDF Output
                </h3>
                <p className="text-xs text-[#64748B]">
                  Valid PDF-1.4 • Target {imgMinKB}–{imgMaxKB} KB
                </p>
              </div>
              {packedImgPdf && (
                <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{packedImgPdf.sizeKB} KB</span>
                </span>
              )}
            </div>

            {imgPdfProcessing && (
              <div className="p-6 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0] text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-[#2864E8] animate-spin mx-auto" />
                <div className="text-xs font-semibold text-[#64748B]">
                  Building compressed PDF...
                </div>
              </div>
            )}

            {!imgPdfProcessing && !packedImgPdf && (
              <div className="p-6 rounded-[12px] border border-dashed border-[#E2E8F0] bg-[#F5F7FA] text-center text-xs text-[#64748B]">
                Add 1 to 5 images to build a compressed PDF under {imgMaxKB} KB.
              </div>
            )}

            {!imgPdfProcessing && packedImgPdf && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Size
                    </div>
                    <div className="text-sm font-extrabold text-[#16A34A] mt-0.5">
                      {packedImgPdf.sizeKB} KB
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      A4 Pages
                    </div>
                    <div className="text-sm font-bold text-[#0F172A] mt-0.5">
                      {packedImgPdf.pageCount}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Width
                    </div>
                    <div className="text-sm font-bold text-[#2864E8] mt-0.5">
                      {packedImgPdf.resolutionWidthPx} px
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadPdfBlob(
                      packedImgPdf.blob,
                      `document-compressed-${Math.round(packedImgPdf.sizeKB)}kb.pdf`,
                      "images-to-pdf"
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download PDF ({packedImgPdf.sizeKB} KB)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar */}
      {stickyAction && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden shadow-[0_-4px_16px_rgba(15,23,42,0.08)]">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <div className="min-w-0 shrink">
              <div className="text-[11px] font-semibold text-[#16A34A] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{stickyAction.line1}</span>
              </div>
              <div className="text-xs font-bold text-[#0F172A] truncate">
                {stickyAction.line2}
              </div>
            </div>
            <button
              type="button"
              onClick={stickyAction.onTrigger}
              className="min-h-[48px] px-4 rounded-[12px] bg-[#16A34A] active:bg-[#15803D] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-xs shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{stickyAction.ctaLabel}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
