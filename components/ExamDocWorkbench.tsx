"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { sendGAEvent } from "@next/third-parties/google";
import {
  Camera,
  FileText,
  Image as ImageIcon,
  PenTool,
  Printer,
  Upload,
  Download,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  ShieldCheck,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sliders,
  RefreshCw,
  Eye,
  ChevronDown,
  ChevronUp,
  Wand2,
  ScanLine,
  Maximize2,
  X
} from "lucide-react";
import InteractivePanZoomBox from "./InteractivePanZoomBox";
import AllExamsDirectory from "./AllExamsDirectory";
import {
  ExamToolMeta,
  DocumentPreset,
  ToolTabId
} from "@/data/examTypes";
import { OFFICIAL_DECLARATIONS } from "@/data/examDeclarations";
import {
  encodeCompliantJpeg,
  PackedJpegResult
} from "@/lib/jpegBinaryEngine";
import {
  loadImageFromFile,
  renderPassportPhotoCanvas,
  draw80PercentFaceGuideOverlay,
  renderSignatureThresholdCanvas,
  render4x6StudioPrintSheet,
  InkColorMode
} from "@/lib/imageProcessing";
import {
  packImagesToCompliantPdf,
  PdfPageItem,
  PackedPdfResult
} from "@/lib/pdfBinaryEngine";
import {
  createDemoPassportPhoto,
  createDemoGrayPaperSignature,
  createDemoDocumentPages
} from "@/lib/sampleGenerator";

const DocumentScannerStudio = dynamic(() => import("./DocumentScannerStudio"), {
  ssr: false,
  loading: () => (
    <div className="bg-white rounded-[16px] border border-[#E2E8F0] p-8 text-center text-sm font-semibold text-[#64748B]">
      Loading Document Scanner...
    </div>
  )
});

export type WorkbenchHubMode =
  | "photo"
  | "signature"
  | "scanner"
  | "pdf"
  | "all-exams"
  | "full";

interface ExamDocWorkbenchProps {
  exams: ExamToolMeta[];
  initialExamSlug?: string;
  isHomePage?: boolean;
  hubMode?: WorkbenchHubMode;
}

const SCANNER_HANDOFF_KEY = "examdoc_scanner_handoff";

const HUB_ALLOWED_TABS: Record<WorkbenchHubMode, ToolTabId[]> = {
  photo: ["photo", "webcam", "printsheet"],
  signature: ["signature"],
  scanner: ["scanner"],
  pdf: ["pdf"],
  "all-exams": [],
  full: ["photo", "signature", "scanner", "pdf", "webcam", "printsheet"]
};

const HUB_QUICK_CHIPS: Record<
  Exclude<WorkbenchHubMode, "all-exams">,
  { label: string; slug: string }[]
> = {
  photo: [
    { label: "SSC", slug: "ssc-cgl-photo-resizer-20kb-to-50kb" },
    { label: "UPSC", slug: "upsc-photo-resizer-350x350-to-1000x1000-name-date" },
    { label: "IBPS", slug: "ibps-sbi-photo-resizer-200x230-20kb-50kb" },
    { label: "RRB", slug: "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb" },
    { label: "NEET", slug: "neet-ug-photo-resizer-80-percent-face-name-date" },
    { label: "NEET 4×6", slug: "neet-postcard-size-photo-4x6-inch-resizer" },
    { label: "PAN", slug: "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer" },
    { label: "WBPSC", slug: "wbpsc-wbcs-wb-police-photo-signature-resizer" },
    { label: "GDS", slug: "jee-main-cuet-india-post-gds-photo-signature-resizer" },
    { label: "Passport 4×6", slug: "passport-size-photo-maker-4x6" }
  ],
  signature: [
    { label: "SSC Sign (10–20KB)", slug: "ssc-signature-resizer-10kb-to-20kb" },
    { label: "SSC CGL 6×2cm", slug: "ssc-cgl-signature-resize" },
    { label: "RRB Sign (30–70KB)", slug: "rrb-railway-signature-resizer-30kb-to-70kb" },
    { label: "IBPS Left Thumb", slug: "ibps-sbi-left-thumb-impression-resizer-20kb-50kb" },
    { label: "IBPS Declaration", slug: "ibps-sbi-handwritten-declaration-resizer-800x400-50kb-100kb" },
    { label: "UPSC Sign", slug: "upsc-signature-resize" },
    { label: "PAN Sign", slug: "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer" },
    { label: "WBPSC", slug: "wbpsc-wbcs-wb-police-photo-signature-resizer" },
    { label: "UPPSC", slug: "uppsc-upsssc-photo-signature-resize" },
    { label: "KB Booster", slug: "increase-image-kb-online" }
  ],
  scanner: [
    { label: "AI Doc Scanner", slug: "online-document-scanner-auto-crop-pdf" },
    { label: "Scan Marksheet (<100KB)", slug: "scan-marksheet-to-pdf-under-100kb" },
    { label: "ID Card 2-in-1", slug: "id-card-front-back-scanner-pdf" },
    { label: "SSC Doc Scanner", slug: "ssc-doc-scanner-online" },
    { label: "PC & Laptop Scanner", slug: "doc-scanner-for-pc-laptop" }
  ],
  pdf: [
    { label: "Marksheet PDF (<100KB)", slug: "marksheet-pdf-size-reducer-under-100kb-200kb" },
    { label: "Aadhaar Front+Back (<100KB)", slug: "aadhaar-card-front-back-merge-pdf-under-100kb-300kb" }
  ],
  full: [
    { label: "SSC", slug: "ssc-cgl-photo-resizer-20kb-to-50kb" },
    { label: "UPSC", slug: "upsc-photo-resizer-350x350-to-1000x1000-name-date" },
    { label: "IBPS", slug: "ibps-sbi-photo-resizer-200x230-20kb-50kb" },
    { label: "SBI", slug: "ibps-sbi-handwritten-declaration-resizer-800x400-50kb-100kb" },
    { label: "RRB", slug: "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb" },
    { label: "NEET", slug: "neet-ug-photo-resizer-80-percent-face-name-date" },
    { label: "PAN", slug: "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer" },
    { label: "WBPSC", slug: "wbpsc-wbcs-wb-police-photo-signature-resizer" },
    { label: "GDS", slug: "jee-main-cuet-india-post-gds-photo-signature-resizer" },
    { label: "Doc Scanner", slug: "online-document-scanner-auto-crop-pdf" },
    { label: "Passport 4×6", slug: "passport-size-photo-maker-4x6" },
    { label: "Marksheet PDF", slug: "marksheet-pdf-size-reducer-under-100kb-200kb" }
  ]
};

function getMatchingPresetForHub(
  exam: ExamToolMeta,
  hubMode: WorkbenchHubMode
): DocumentPreset | undefined {
  const allowed = HUB_ALLOWED_TABS[hubMode];
  if (allowed.length === 0) return exam.presets[0];
  return exam.presets.find((p) => allowed.includes(p.tab)) || exam.presets[0];
}

function getTodayFormattedDDMMYYYY(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export default function ExamDocWorkbench({
  exams,
  initialExamSlug,
  isHomePage = false,
  hubMode = "full"
}: ExamDocWorkbenchProps) {
  const router = useRouter();
  const allowedTabs = HUB_ALLOWED_TABS[hubMode];

  const currentExam: ExamToolMeta =
    exams.find((e) => e.slug === initialExamSlug) || exams[0];
  const initialPreset = getMatchingPresetForHub(currentExam, hubMode);

  const [selectedExamSlug, setSelectedExamSlug] = useState<string>(currentExam.slug);
  const activeExam = exams.find((e) => e.slug === selectedExamSlug) || exams[0];

  const [activeTab, setActiveTab] = useState<ToolTabId>(
    initialPreset?.tab || currentExam.defaultTab
  );
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    initialPreset?.id || "ssc-cgl-photo"
  );

  // Shared Specification State
  const [widthPx, setWidthPx] = useState<number>(initialPreset?.widthPx || 275);
  const [heightPx, setHeightPx] = useState<number>(initialPreset?.heightPx || 354);
  const [minKB, setMinKB] = useState<number>(initialPreset?.minKB || 20);
  const [maxKB, setMaxKB] = useState<number>(initialPreset?.maxKB || 50);
  const [dpi, setDpi] = useState<200 | 300 | 600>(initialPreset?.dpi || 200);

  // Collapsible Accordion States (collapsed by default on both mobile & desktop)
  const [showPhotoAdjustAccordion, setShowPhotoAdjustAccordion] = useState<boolean>(false);
  const [showSignAdjustAccordion, setShowSignAdjustAccordion] = useState<boolean>(false);
  const [showBinaryDetails, setShowBinaryDetails] = useState<boolean>(false);

  // Tab 1: Photo Maker State
  const [photoImage, setPhotoImage] = useState<HTMLImageElement | null>(null);
  const [uploadedPhotoName, setUploadedPhotoName] = useState<string>("Sample Demo Photo");
  const [photoZoom, setPhotoZoom] = useState<number>(1.0);
  const [photoPanX, setPhotoPanX] = useState<number>(0);
  const [photoPanY, setPhotoPanY] = useState<number>(0);
  const [photoRotation, setPhotoRotation] = useState<number>(0);
  const [photoBrightness, setPhotoBrightness] = useState<number>(6);
  const [photoContrast, setPhotoContrast] = useState<number>(8);
  const [whiteBgBoost, setWhiteBgBoost] = useState<boolean>(true);
  const [showNameDop, setShowNameDop] = useState<boolean>(
    initialPreset?.requiresNameDop ?? true
  );
  const [candidateName, setCandidateName] = useState<string>("AARAV SHARMA");
  const [dateOfPhoto, setDateOfPhoto] = useState<string>(getTodayFormattedDDMMYYYY());
  const [dopPrefix, setDopPrefix] = useState<string>("DOP:");
  const [show80FaceGuide, setShow80FaceGuide] = useState<boolean>(
    initialPreset?.requiresFaceOval ?? true
  );
  const [packedPhoto, setPackedPhoto] = useState<PackedJpegResult | null>(null);
  const [cleanPhotoCanvas, setCleanPhotoCanvas] = useState<HTMLCanvasElement | null>(null);
  const [photoProcessing, setPhotoProcessing] = useState<boolean>(false);
  const photoPreviewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Tab 2: Signature, Thumb & Declaration State
  const [signImage, setSignImage] = useState<HTMLImageElement | null>(null);
  const [uploadedSignName, setUploadedSignName] = useState<string>("Sample Handwritten Signature");
  const [signZoom, setSignZoom] = useState<number>(1.0);
  const [signPanX, setSignPanX] = useState<number>(0);
  const [signPanY, setSignPanY] = useState<number>(0);
  const [signRotation, setSignRotation] = useState<number>(0);
  const [adaptiveThreshold, setAdaptiveThreshold] = useState<number>(58);
  const [inkSharpness, setInkSharpness] = useState<number>(68);
  const [inkMode, setInkMode] = useState<InkColorMode>("natural");
  const [packedSign, setPackedSign] = useState<PackedJpegResult | null>(null);
  const [cleanSignCanvas, setCleanSignCanvas] = useState<HTMLCanvasElement | null>(null);
  const [signProcessing, setSignProcessing] = useState<boolean>(false);
  const signPreviewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [declBankKey, setDeclBankKey] = useState<string>("IBPS");
  const [declCandidateName, setDeclCandidateName] = useState<string>("Aarav Sharma");
  const [declDob, setDeclDob] = useState<string>("15/08/2003");
  const [copiedDecl, setCopiedDecl] = useState<boolean>(false);

  // Tab 3: Marksheet & Aadhaar PDF <100KB / <300KB State
  const [pdfPages, setPdfPages] = useState<PdfPageItem[]>([]);
  const [pdfMinKB, setPdfMinKB] = useState<number>(
    initialPreset && (initialPreset.tab === "pdf" || initialPreset.tab === "scanner")
      ? initialPreset.minKB
      : 50
  );
  const [pdfMaxKB, setPdfMaxKB] = useState<number>(
    initialPreset && (initialPreset.tab === "pdf" || initialPreset.tab === "scanner")
      ? initialPreset.maxKB
      : 95
  );
  const [mergeFrontBackSinglePage, setMergeFrontBackSinglePage] = useState<boolean>(true);
  const [enhancePdfContrast, setEnhancePdfContrast] = useState<boolean>(true);
  const [pdfGrayscale, setPdfGrayscale] = useState<boolean>(false);
  const [packedPdf, setPackedPdf] = useState<PackedPdfResult | null>(null);
  const [pdfProcessing, setPdfProcessing] = useState<boolean>(false);

  // Tab 4: SSC Live Webcam Studio State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const webcamOverlayRef = useRef<HTMLCanvasElement | null>(null);
  const [webcamActive, setWebcamActive] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [webcamBrightnessBoost, setWebcamBrightnessBoost] = useState<number>(18);
  const [webcamCountdown, setWebcamCountdown] = useState<number | null>(null);
  const [webcamCapturedResult, setWebcamCapturedResult] = useState<PackedJpegResult | null>(null);

  // Tab 5: 4x6 Inch Studio Print Sheet State
  const [sheetLayout, setSheetLayout] = useState<"8-landscape" | "8-portrait" | "12-landscape">(
    "8-landscape"
  );
  const [sheetCutLines, setSheetCutLines] = useState<boolean>(true);
  const [sheetPhotoBorder, setSheetPhotoBorder] = useState<boolean>(true);
  const [packedSheet, setPackedSheet] = useState<PackedJpegResult | null>(null);
  const [sheetProcessing, setSheetProcessing] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [enlargedPreview, setEnlargedPreview] = useState<{
    src: string;
    title: string;
    meta: string;
  } | null>(null);

  const applyPreset = useCallback((preset: DocumentPreset) => {
    setSelectedPresetId(preset.id);
    setActiveTab(preset.tab);
    if (preset.tab === "pdf" || preset.tab === "scanner") {
      setPdfMinKB(preset.minKB);
      setPdfMaxKB(preset.maxKB);
    } else {
      setWidthPx(preset.widthPx);
      setHeightPx(preset.heightPx);
      setMinKB(preset.minKB);
      setMaxKB(preset.maxKB);
      setDpi(preset.dpi);
      if (preset.tab === "photo") {
        setShowNameDop(preset.requiresNameDop);
        setShow80FaceGuide(preset.requiresFaceOval);
      }
    }
  }, []);

  /**
   * Smart tab switcher: automatically syncs the active Document Preset, Pixel Dimensions,
   * and KB Rules whenever the user switches tabs so a Photo preset (20-50KB) never stays active
   * when switching to the Signature tab (10-20KB) or vice versa.
   */
  const handleSwitchTab = useCallback(
    (nextTab: ToolTabId) => {
      // 1. Check if the currently active exam already has a preset for nextTab
      const matchInCurrentExam = activeExam.presets.find((p) => p.tab === nextTab);
      if (matchInCurrentExam) {
        applyPreset(matchInCurrentExam);
        return;
      }

      // 2. Otherwise, apply the matching specification for nextTab based on exam family
      setActiveTab(nextTab);
      const slug = activeExam.slug;

      if (nextTab === "signature") {
        if (slug.includes("rrb")) {
          setWidthPx(315);
          setHeightPx(157);
          setMinKB(32);
          setMaxKB(68);
          setDpi(200);
        } else if (slug.includes("ibps") || slug.includes("sbi")) {
          setWidthPx(140);
          setHeightPx(60);
          setMinKB(10);
          setMaxKB(20);
          setDpi(200);
        } else if (slug.includes("upsc")) {
          setWidthPx(500);
          setHeightPx(500);
          setMinKB(25);
          setMaxKB(250);
          setDpi(300);
        } else if (slug.includes("pan")) {
          setWidthPx(400);
          setHeightPx(200);
          setMinKB(12);
          setMaxKB(45);
          setDpi(600);
        } else if (slug.includes("gds")) {
          setWidthPx(300);
          setHeightPx(120);
          setMinKB(25);
          setMaxKB(90);
          setDpi(200);
        } else {
          // Standard SSC / NEET / State PSC Signature: 315x157 px, 10-20 KB, 200 DPI
          setWidthPx(315);
          setHeightPx(157);
          setMinKB(10);
          setMaxKB(20);
          setDpi(200);
        }
      } else if (nextTab === "photo") {
        if (slug.includes("rrb")) {
          setWidthPx(275);
          setHeightPx(354);
          setMinKB(32);
          setMaxKB(68);
          setDpi(200);
        } else if (slug.includes("ibps") || slug.includes("sbi")) {
          setWidthPx(200);
          setHeightPx(230);
          setMinKB(20);
          setMaxKB(50);
          setDpi(200);
        } else if (slug.includes("upsc")) {
          setWidthPx(550);
          setHeightPx(550);
          setMinKB(25);
          setMaxKB(250);
          setDpi(300);
        } else if (slug.includes("pan")) {
          setWidthPx(213);
          setHeightPx(213);
          setMinKB(10);
          setMaxKB(28);
          setDpi(300);
        } else if (slug.includes("neet")) {
          setWidthPx(413);
          setHeightPx(531);
          setMinKB(15);
          setMaxKB(180);
          setDpi(300);
        } else {
          // Standard SSC / State PSC Photo: 275x354 px, 20-50 KB, 200 DPI
          setWidthPx(275);
          setHeightPx(354);
          setMinKB(20);
          setMaxKB(50);
          setDpi(200);
        }
      } else if (nextTab === "pdf" || nextTab === "scanner") {
        setPdfMinKB(50);
        setPdfMaxKB(95);
      }
    },
    [activeExam, applyPreset]
  );

  // Check optional scanner handoff once on mount
  const handoffCheckedRef = useRef<boolean>(false);
  useEffect(() => {
    if (hubMode === "all-exams" || handoffCheckedRef.current) return;
    handoffCheckedRef.current = true;
    try {
      const rawHandoff = sessionStorage.getItem(SCANNER_HANDOFF_KEY);
      if (rawHandoff) {
        const parsed = JSON.parse(rawHandoff) as {
          dataUrl?: string;
          name?: string;
          targetTab?: "photo" | "signature";
        };
        if (
          parsed.dataUrl &&
          parsed.targetTab &&
          (hubMode === "full" || hubMode === parsed.targetTab)
        ) {
          sessionStorage.removeItem(SCANNER_HANDOFF_KEY);
          const img = new Image();
          img.onload = () => {
            if (parsed.targetTab === "photo") {
              setPhotoImage(img);
              setUploadedPhotoName(parsed.name || "Scanned-Photo.jpg");
              setPhotoZoom(1.0);
              setPhotoPanX(0);
              setPhotoPanY(0);
              setPhotoRotation(0);
              setActiveTab("photo");
            } else {
              setSignImage(img);
              setUploadedSignName(parsed.name || "Scanned-Signature.jpg");
              setSignZoom(1.0);
              setSignPanX(0);
              setSignPanY(0);
              setSignRotation(0);
              setActiveTab("signature");
            }
          };
          img.src = parsed.dataUrl;
        }
      }
    } catch {
      // Ignore sessionStorage errors
    }
  }, [hubMode]);

  // Lazy-load ONLY the active tab's demo sample on demand (avoids generating unused canvases/PDFs on mount)
  useEffect(() => {
    if (hubMode === "all-exams") return;
    let mounted = true;
    (async () => {
      try {
        if ((activeTab === "photo" || activeTab === "printsheet") && !photoImage) {
          const demoPhoto = await createDemoPassportPhoto();
          if (mounted) setPhotoImage((prev) => prev || demoPhoto);
        } else if (activeTab === "signature" && !signImage) {
          const demoSign = await createDemoGrayPaperSignature();
          if (mounted) setSignImage((prev) => prev || demoSign);
        } else if (activeTab === "pdf" && pdfPages.length === 0) {
          const demoDocs = await createDemoDocumentPages();
          if (mounted) {
            setPdfPages((prev) =>
              prev.length > 0
                ? prev
                : demoDocs.map((d, idx) => ({
                    id: `demo-page-${idx}`,
                    name: d.name,
                    image: d.image,
                    rotation: 0
                  }))
            );
          }
        }
      } catch {
        // Ignore demo init errors
      }
    })();
    return () => {
      mounted = false;
    };
  }, [hubMode, activeTab, photoImage, signImage, pdfPages.length]);

  // Instant 60fps Canvas Preview for Tab 1 Photo Maker (only when Photo or 4x6 Print is active)
  useEffect(() => {
    if (!photoImage || (activeTab !== "photo" && activeTab !== "printsheet")) return;
    const rafId = requestAnimationFrame(() => {
      try {
        const renderedCanvas = renderPassportPhotoCanvas(photoImage, {
          widthPx: Math.max(50, Math.min(2400, widthPx)),
          heightPx: Math.max(50, Math.min(2400, heightPx)),
          zoom: photoZoom,
          panX: photoPanX,
          panY: photoPanY,
          rotation: photoRotation,
          brightness: photoBrightness,
          contrast: photoContrast,
          whiteBgBoost,
          showNameDopPlaque: showNameDop,
          candidateName,
          dateOfPhoto,
          dopPrefix,
          borderWidthPx: 0
        });

        setCleanPhotoCanvas(renderedCanvas);

        const previewCanvas = photoPreviewCanvasRef.current;
        if (previewCanvas) {
          previewCanvas.width = renderedCanvas.width;
          previewCanvas.height = renderedCanvas.height;
          const pCtx = previewCanvas.getContext("2d");
          if (pCtx) {
            pCtx.drawImage(renderedCanvas, 0, 0);
            if (show80FaceGuide) {
              draw80PercentFaceGuideOverlay(
                pCtx,
                renderedCanvas.width,
                renderedCanvas.height,
                showNameDop
              );
            }
          }
        }
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Photo rendering failed");
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [
    activeTab,
    photoImage,
    widthPx,
    heightPx,
    photoZoom,
    photoPanX,
    photoPanY,
    photoRotation,
    photoBrightness,
    photoContrast,
    whiteBgBoost,
    showNameDop,
    candidateName,
    dateOfPhoto,
    dopPrefix,
    show80FaceGuide
  ]);

  // Debounced Binary JPEG Size Packer for Tab 1 Photo Maker (active tab only)
  useEffect(() => {
    if (!cleanPhotoCanvas || activeTab !== "photo") return;
    let cancelled = false;
    setPhotoProcessing(true);

    const timer = setTimeout(async () => {
      try {
        const safeMinKB = Math.max(4, Math.min(minKB, maxKB - 2));
        const safeMaxKB = Math.max(safeMinKB + 2, maxKB);
        const packed = await encodeCompliantJpeg(cleanPhotoCanvas, {
          minKB: safeMinKB,
          maxKB: safeMaxKB,
          dpi
        });

        if (!cancelled) {
          setPackedPhoto(packed);
          setPhotoProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(err instanceof Error ? err.message : "Photo processing failed");
          setPhotoProcessing(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [cleanPhotoCanvas, minKB, maxKB, dpi]);

  // Instant Canvas Preview for Tab 2 Signature, Thumb & Declaration (active tab only)
  useEffect(() => {
    if (!signImage || activeTab !== "signature") return;
    const rafId = requestAnimationFrame(() => {
      try {
        const signW = activeTab === "signature" ? widthPx : 315;
        const signH = activeTab === "signature" ? heightPx : 157;

        const renderedCanvas = renderSignatureThresholdCanvas(signImage, {
          widthPx: Math.max(40, Math.min(2400, signW)),
          heightPx: Math.max(30, Math.min(2400, signH)),
          zoom: signZoom,
          panX: signPanX,
          panY: signPanY,
          rotation: signRotation,
          adaptiveThreshold,
          inkSharpness,
          inkMode,
          autoTrimPadding: true
        });

        setCleanSignCanvas(renderedCanvas);

        const previewCanvas = signPreviewCanvasRef.current;
        if (previewCanvas) {
          previewCanvas.width = renderedCanvas.width;
          previewCanvas.height = renderedCanvas.height;
          const pCtx = previewCanvas.getContext("2d");
          if (pCtx) {
            pCtx.drawImage(renderedCanvas, 0, 0);
          }
        }
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Signature rendering failed");
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [
    signImage,
    activeTab,
    widthPx,
    heightPx,
    signZoom,
    signPanX,
    signPanY,
    signRotation,
    adaptiveThreshold,
    inkSharpness,
    inkMode
  ]);

  // Debounced Binary JPEG Size Packer for Tab 2 Signature (active tab only)
  useEffect(() => {
    if (!cleanSignCanvas || activeTab !== "signature") return;
    let cancelled = false;
    setSignProcessing(true);

    const timer = setTimeout(async () => {
      try {
        const signMin = activeTab === "signature" ? minKB : 10;
        const signMax = activeTab === "signature" ? maxKB : 20;
        const safeMin = Math.max(4, Math.min(signMin, signMax - 2));
        const safeMax = Math.max(safeMin + 2, signMax);
        const packed = await encodeCompliantJpeg(cleanSignCanvas, {
          minKB: safeMin,
          maxKB: safeMax,
          dpi
        });

        if (!cancelled) {
          setPackedSign(packed);
          setSignProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(err instanceof Error ? err.message : "Signature processing failed");
          setSignProcessing(false);
        }
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [cleanSignCanvas, activeTab, minKB, maxKB, dpi]);

  // Re-render Tab 3 PDF Packer (active tab only)
  useEffect(() => {
    if (activeTab !== "pdf") return;
    if (pdfPages.length === 0) {
      setPackedPdf(null);
      return;
    }
    let cancelled = false;
    setPdfProcessing(true);

    const timer = setTimeout(async () => {
      try {
        const result = await packImagesToCompliantPdf(pdfPages, {
          minKB: pdfMinKB,
          maxKB: pdfMaxKB,
          mergeFrontBackOnSinglePage: mergeFrontBackSinglePage,
          enhanceDocumentContrast: enhancePdfContrast,
          grayscaleMode: pdfGrayscale
        });
        if (!cancelled) {
          setPackedPdf(result);
          setPdfProcessing(false);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(err instanceof Error ? err.message : "PDF packing failed");
          setPdfProcessing(false);
        }
      }
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    activeTab,
    pdfPages,
    pdfMinKB,
    pdfMaxKB,
    mergeFrontBackSinglePage,
    enhancePdfContrast,
    pdfGrayscale
  ]);

  // Re-render Tab 5 4x6 Inch Studio Print Sheet (active tab only)
  useEffect(() => {
    if (!cleanPhotoCanvas || activeTab !== "printsheet") return;
    let cancelled = false;
    setSheetProcessing(true);

    const timer = setTimeout(async () => {
      try {
        const sheetCanvas = render4x6StudioPrintSheet(cleanPhotoCanvas, {
          layout: sheetLayout,
          showCutLines: sheetCutLines,
          showPhotoBorder: sheetPhotoBorder,
          paperMarginPx: 42
        });

        const packed = await encodeCompliantJpeg(sheetCanvas, {
          minKB: 180,
          maxKB: 650,
          dpi: 300
        });

        if (!cancelled) {
          setPackedSheet(packed);
          setSheetProcessing(false);
        }
      } catch {
        if (!cancelled) setSheetProcessing(false);
      }
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [activeTab, cleanPhotoCanvas, sheetLayout, sheetCutLines, sheetPhotoBorder]);

  // Tab 4: Webcam Lifecycle Management
  const stopWebcam = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setWebcamActive(false);
  }, []);

  const startWebcam = useCallback(
    async (mode: "user" | "environment" = facingMode) => {
      setWebcamError(null);
      stopWebcam();
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error(
            "Camera API is not available in this browser context. Ensure you are on HTTPS or localhost."
          );
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: mode,
            width: { ideal: 1280 },
            height: { ideal: 960 }
          },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setWebcamActive(true);

          const guideCanvas = webcamOverlayRef.current;
          if (guideCanvas) {
            guideCanvas.width = 550;
            guideCanvas.height = 708;
            const gCtx = guideCanvas.getContext("2d");
            if (gCtx) {
              gCtx.clearRect(0, 0, 550, 708);
              draw80PercentFaceGuideOverlay(gCtx, 550, 708, showNameDop);
            }
          }
        }
      } catch (err) {
        setWebcamError(
          err instanceof Error
            ? err.message
            : "Camera permission denied. Please allow camera access in your browser address bar."
        );
      }
    },
    [facingMode, showNameDop, stopWebcam]
  );

  useEffect(() => {
    if (activeTab !== "webcam") {
      stopWebcam();
    }
  }, [activeTab, stopWebcam]);

  const captureFromWebcam = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !webcamActive) return;

    const vw = video.videoWidth || 640;
    const vh = video.videoHeight || 480;

    const targetAspect = 275 / 354;
    let cropW = vw;
    let cropH = Math.round(vw / targetAspect);
    if (cropH > vh) {
      cropH = vh;
      cropW = Math.round(vh * targetAspect);
    }
    const sx = Math.round((vw - cropW) / 2);
    const sy = Math.round((vh - cropH) / 2);

    const rawCaptureCanvas = document.createElement("canvas");
    rawCaptureCanvas.width = 550;
    rawCaptureCanvas.height = 708;
    const rCtx = rawCaptureCanvas.getContext("2d");
    if (!rCtx) return;

    rCtx.save();
    if (facingMode === "user") {
      rCtx.translate(550, 0);
      rCtx.scale(-1, 1);
    }
    rCtx.drawImage(video, sx, sy, cropW, cropH, 0, 0, 550, 708);
    rCtx.restore();

    const dataUrl = rawCaptureCanvas.toDataURL("image/png");
    const img = new Image();
    img.onload = async () => {
      setPhotoImage(img);
      setUploadedPhotoName("Webcam Live Capture");
      setPhotoBrightness(webcamBrightnessBoost);
      setWhiteBgBoost(true);

      const sscCanvas = renderPassportPhotoCanvas(img, {
        widthPx: 275,
        heightPx: 354,
        zoom: 1.0,
        panX: 0,
        panY: 0,
        rotation: 0,
        brightness: webcamBrightnessBoost,
        contrast: 10,
        whiteBgBoost: true,
        showNameDopPlaque: showNameDop,
        candidateName,
        dateOfPhoto,
        dopPrefix,
        borderWidthPx: 0
      });

      const packed = await encodeCompliantJpeg(sscCanvas, {
        minKB: 20,
        maxKB: 50,
        dpi: 200
      });
      setWebcamCapturedResult(packed);
    };
    img.src = dataUrl;
  }, [
    webcamActive,
    facingMode,
    webcamBrightnessBoost,
    showNameDop,
    candidateName,
    dateOfPhoto,
    dopPrefix
  ]);

  const triggerWebcamCountdownCapture = () => {
    setWebcamCountdown(3);
    let count = 3;
    const interval = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(interval);
        setWebcamCountdown(null);
        captureFromWebcam();
      } else {
        setWebcamCountdown(count);
      }
    }, 850);
  };

  // File upload handlers
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    try {
      const img = await loadImageFromFile(file);
      setPhotoImage(img);
      setUploadedPhotoName(file.name);
      setPhotoZoom(1.0);
      setPhotoPanX(0);
      setPhotoPanY(0);
      setPhotoRotation(0);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not load photo");
    }
  };

  const handleSignatureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    try {
      const img = await loadImageFromFile(file);
      setSignImage(img);
      setUploadedSignName(file.name);
      setSignZoom(1.0);
      setSignPanX(0);
      setSignPanY(0);
      setSignRotation(0);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not load signature image");
    }
  };

  const handlePdfImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setErrorMessage(null);
    try {
      const remainingSlots = Math.max(0, 5 - pdfPages.length);
      const toLoad = files.slice(0, Math.max(1, remainingSlots));
      const loadedItems: PdfPageItem[] = [];
      for (const f of toLoad) {
        const img = await loadImageFromFile(f);
        loadedItems.push({
          id: `page-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: f.name,
          image: img,
          rotation: 0
        });
      }
      setPdfPages((prev) => [...prev, ...loadedItems].slice(0, 5));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Could not load document pages");
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    try {
      sendGAEvent("event", "document_download", {
        exam_slug: activeExam.slug,
        tool_type: activeTab,
        filename
      });
    } catch {
      // Ignore analytics errors if blocked by ad-blocker
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const getPersonalizedDeclarationText = (): string => {
    const raw =
      OFFICIAL_DECLARATIONS[declBankKey]?.text || OFFICIAL_DECLARATIONS.IBPS.text;
    return raw
      .replace("_______ (Name of the candidate)", declCandidateName || "_______")
      .replace("______", declDob || "______");
  };

  const handleCopyDeclaration = () => {
    navigator.clipboard.writeText(getPersonalizedDeclarationText());
    setCopiedDecl(true);
    setTimeout(() => setCopiedDecl(false), 2500);
  };

  const TABS: {
    id: ToolTabId;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "photo",
      title: "Photo Maker",
      subtitle: "Exact KB, Name & Date",
      icon: ImageIcon
    },
    {
      id: "signature",
      title: "Sign & Thumb",
      subtitle: "White Paper Enhancer",
      icon: PenTool
    },
    {
      id: "scanner",
      title: "Doc Scanner",
      subtitle: "Auto-Crop & Magic Color",
      icon: ScanLine
    },
    {
      id: "pdf",
      title: "PDF Compressor",
      subtitle: "Marksheet & Aadhaar",
      icon: FileText
    },
    {
      id: "webcam",
      title: "SSC Webcam",
      subtitle: "80% Face Guide",
      icon: Camera
    },
    {
      id: "printsheet",
      title: "4×6 Print",
      subtitle: "8 Photos • ₹10",
      icon: Printer
    }
  ];

  // Determine active sticky mobile download action (compact 2-line left meta + concise right CTA)
  const getStickyDownloadAction = (): {
    line1: string;
    line2: string;
    ctaLabel: string;
    onTrigger: () => void;
  } | null => {
    if (activeTab === "photo" && packedPhoto) {
      return {
        line1: `${packedPhoto.report.dpiX} DPI • ${minKB}–${maxKB} KB`,
        line2: `${packedPhoto.report.widthPx}×${packedPhoto.report.heightPx} px • JPG`,
        ctaLabel: `Download (${packedPhoto.report.sizeKB} KB)`,
        onTrigger: () =>
          downloadBlob(
            packedPhoto.blob,
            `${activeExam.slug.split("-")[0]}-photo-${widthPx}x${heightPx}-${dpi}dpi-${Math.round(
              packedPhoto.report.sizeKB
            )}kb.jpg`
          )
      };
    }
    if (activeTab === "signature" && packedSign) {
      return {
        line1: `${packedSign.report.dpiX} DPI • ${minKB}–${maxKB} KB`,
        line2: `${packedSign.report.widthPx}×${packedSign.report.heightPx} px • JPG`,
        ctaLabel: `Download (${packedSign.report.sizeKB} KB)`,
        onTrigger: () =>
          downloadBlob(
            packedSign.blob,
            `signature-${widthPx}x${heightPx}-${dpi}dpi-${Math.round(
              packedSign.report.sizeKB
            )}kb.jpg`
          )
      };
    }
    if (activeTab === "pdf" && packedPdf) {
      return {
        line1: `Under ${packedPdf.maxKB} KB • PDF`,
        line2: `${packedPdf.pageCount} A4 ${packedPdf.pageCount === 1 ? "Page" : "Pages"}`,
        ctaLabel: `Download (${packedPdf.sizeKB} KB)`,
        onTrigger: () =>
          downloadBlob(
            packedPdf.blob,
            `document-verified-${Math.round(packedPdf.sizeKB)}kb.pdf`
          )
      };
    }
    if (activeTab === "webcam" && webcamCapturedResult) {
      return {
        line1: `200 DPI • 20–50 KB`,
        line2: `275×354 px • JPG`,
        ctaLabel: `Download (${webcamCapturedResult.report.sizeKB} KB)`,
        onTrigger: () =>
          downloadBlob(
            webcamCapturedResult.blob,
            `ssc-live-photo-275x354-200dpi-${Math.round(
              webcamCapturedResult.report.sizeKB
            )}kb.jpg`
          )
      };
    }
    if (activeTab === "printsheet" && packedSheet) {
      return {
        line1: `300 DPI • 4×6 Inch`,
        line2: `1800×1200 px • JPG`,
        ctaLabel: `Download (${packedSheet.report.sizeKB} KB)`,
        onTrigger: () =>
          downloadBlob(
            packedSheet.blob,
            `4x6-inch-300dpi-studio-print-sheet-${sheetLayout}.jpg`
          )
      };
    }
    return null;
  };

  const stickyDownload = hubMode === "all-exams" ? null : getStickyDownloadAction();
  const isToolView = hubMode !== "all-exams";

  const availableExams =
    hubMode === "full" || hubMode === "all-exams"
      ? exams
      : exams.filter((exam) =>
          exam.presets.some((p) => allowedTabs.includes(p.tab))
        );

  const visiblePresets =
    hubMode === "full"
      ? activeExam.presets
      : activeExam.presets.filter((p) => allowedTabs.includes(p.tab));

  const quickChips =
    hubMode === "all-exams" ? [] : HUB_QUICK_CHIPS[hubMode];

  const visibleTabs =
    hubMode === "photo"
      ? TABS.filter((t) => allowedTabs.includes(t.id))
      : hubMode === "full"
        ? TABS
        : [];

  const handleSelectExamSlug = (slug: string) => {
    setSelectedExamSlug(slug);
    const found = exams.find((ex) => ex.slug === slug);
    if (found) {
      const matched = getMatchingPresetForHub(found, hubMode);
      if (matched) applyPreset(matched);
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
      {isToolView && (
        <>
          {/* Mobile-First Exam Preset & Document Slot Selector Card */}
          <div className="bg-white rounded-[16px] p-4 sm:p-5 shadow-[0_1px_3px_rgba(15,23,42,0.05)] border border-[#E2E8F0] space-y-4">
            {/* Quick Selectable Exam Chips (Zero Horizontal Overflow, Clean Wrap) */}
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Popular Exams &amp; Portals
              </span>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {quickChips.map((chip) => {
                  const isChipActive = selectedExamSlug === chip.slug;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => handleSelectExamSlug(chip.slug)}
                      className={`min-h-[36px] px-3 py-1 rounded-[10px] text-xs font-semibold border transition ${
                        isChipActive
                          ? "bg-[#2864E8] text-white border-[#2864E8] shadow-2xs"
                          : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                      }`}
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start pt-3 border-t border-[#E2E8F0]">
              {/* Step 1: Filtered Exam Preset Dropdown */}
              <div className="lg:col-span-5">
                <label
                  htmlFor="exam-selector"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#2864E8] mb-1.5"
                >
                  1. Exam / Portal Specification
                </label>
                <div className="relative">
                  <select
                    id="exam-selector"
                    value={selectedExamSlug}
                    onChange={(e) => handleSelectExamSlug(e.target.value)}
                    className="w-full min-h-[44px] appearance-none px-3.5 py-2 pr-10 truncate rounded-[12px] border border-[#E2E8F0] hover:border-[#2864E8]/60 focus:border-[#2864E8] focus:outline-none bg-[#F5F7FA] text-[#0F172A] font-semibold text-base sm:text-sm transition cursor-pointer"
                  >
                    {availableExams.map((exam) => (
                      <option key={exam.slug} value={exam.slug}>
                        {exam.shortName} ({exam.conductingBody})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Step 2: Document Type Toggle Pills */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    2. Document Slot
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A] bg-[#16A34A]/10 border border-[#16A34A]/20 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {activeTab === "pdf" || activeTab === "scanner"
                        ? `${pdfMinKB}–${pdfMaxKB} KB PDF`
                        : `${widthPx}×${heightPx} px • ${minKB}–${maxKB} KB • ${dpi} DPI`}
                    </span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visiblePresets.map((preset) => {
                    const isSelected = preset.id === selectedPresetId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`min-h-[44px] w-full sm:w-auto px-3 py-2 rounded-[12px] text-xs font-semibold border transition-all flex items-center justify-between sm:justify-start gap-2 ${
                          isSelected
                            ? "bg-[#2864E8] text-white border-[#2864E8] shadow-2xs"
                            : "bg-[#F5F7FA] text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50"
                        }`}
                      >
                        <span className="text-left break-words min-w-0">{preset.label}</span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                            isSelected
                              ? "bg-white/20 text-white"
                              : "bg-white text-[#64748B] border border-[#E2E8F0]"
                          }`}
                        >
                          {preset.minKB}–{preset.maxKB} KB
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Tools Switcher (6 tabs on full SEO pages; 3 photo-related tabs on Photo Maker; hidden on single-tool hubs) */}
          {visibleTabs.length > 0 && (
            <div
              role="tablist"
              aria-label={
                hubMode === "photo"
                  ? "Photo Maker Suite Modes"
                  : "ExamDoc 6-in-1 Document Suite"
              }
              className={`grid gap-2.5 ${
                visibleTabs.length === 3
                  ? "grid-cols-3"
                  : "grid-cols-3 lg:grid-cols-6"
              }`}
            >
              {visibleTabs.map((t) => {
                const Icon = t.icon;
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSwitchTab(t.id)}
                    className={`min-h-[56px] p-2.5 sm:px-3 sm:py-2.5 rounded-[16px] border transition-all flex flex-col sm:flex-row items-center justify-center sm:justify-start text-center sm:text-left gap-1.5 sm:gap-2.5 ${
                      isActive
                        ? "bg-[#2864E8] text-white border-[#2864E8] shadow-[0_2px_8px_rgba(40,100,232,0.22)]"
                        : "bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#2864E8]/50 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 ${
                        isActive ? "bg-white/20 text-white" : "bg-[#F5F7FA] text-[#2864E8]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] sm:text-xs font-bold leading-tight">
                        {t.title}
                      </div>
                      <div
                        className={`hidden sm:block text-[10px] truncate ${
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
          )}
        </>
      )}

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

      {/* ==================== TAB 1: PHOTO MAKER ==================== */}
      {isToolView && activeTab === "photo" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          {/* 1. Prominent Upload Dropzone (Mobile Order 1, Desktop Left Col) */}
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 overflow-hidden space-y-3">
            <label className="group cursor-pointer w-full max-w-full overflow-hidden min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shadow-2xs shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1 whitespace-normal">
                  <div className="text-sm sm:text-base font-bold text-[#0F172A]">
                    Tap to Upload Passport Photo
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    Supports JPG, PNG, WebP, HEIC
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5 truncate max-w-full">
                    Active:{" "}
                    <span className="font-semibold text-[#2864E8]">{uploadedPhotoName}</span>
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Choose Photo
              </span>
              <input
                type="file"
                accept="image/*,.webp,.png,.jpg,.jpeg,.heic"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>100% browser-side • Never uploaded</span>
              <button
                type="button"
                onClick={async () => {
                  const demo = await createDemoPassportPhoto();
                  setPhotoImage(demo);
                  setUploadedPhotoName("Sample Demo Photo");
                  setPhotoZoom(1.0);
                  setPhotoPanX(0);
                  setPhotoPanY(0);
                  setPhotoRotation(0);
                }}
                className="text-xs font-semibold text-[#2864E8] hover:underline py-1 min-h-[36px]"
              >
                Load Sample Demo Photo
              </button>
            </div>
          </div>

          {/* 2. Live Output Preview Card (Mobile Order 2, Desktop Right Col spanning rows) */}
          <div className="order-2 lg:col-span-5 lg:row-span-3 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 flex flex-col items-center">
            <div className="w-full flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Live Output Preview
                </h3>
                <p className="text-xs text-[#64748B]">
                  Portal-Verified JPG • {dpi} DPI
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {photoProcessing ? (
                  <span className="px-2.5 py-1 rounded-full bg-[#2864E8]/10 text-[#2864E8] text-xs font-semibold flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Updating...
                  </span>
                ) : packedPhoto ? (
                  <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {packedPhoto.report.sizeKB} KB Ready
                  </span>
                ) : null}

                {packedPhoto && (
                  <button
                    type="button"
                    aria-label="Enlarge Preview"
                    onClick={() =>
                      setEnlargedPreview({
                        src: packedPhoto.dataUrl,
                        title: `Passport Photo Preview (${packedPhoto.report.widthPx}×${packedPhoto.report.heightPx} px)`,
                        meta: `${packedPhoto.report.sizeKB} KB • ${packedPhoto.report.dpiX} DPI • Portal-Verified JPG`
                      })
                    }
                    className="min-h-[44px] min-w-[44px] rounded-[10px] border border-[#E2E8F0] bg-[#F5F7FA] hover:bg-slate-200/70 text-[#0F172A] flex items-center justify-center transition shrink-0"
                    title="Enlarge Preview"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Preview Backdrop (Drag, Scroll-Zoom, 2-Finger Pinch & Move) */}
            <InteractivePanZoomBox
              zoom={photoZoom}
              panX={photoPanX}
              panY={photoPanY}
              minZoom={0.6}
              maxZoom={2.4}
              panMin={-120}
              panMax={120}
              isModified={
                photoZoom !== 1.0 ||
                photoPanX !== 0 ||
                photoPanY !== 0 ||
                photoRotation !== 0
              }
              onChange={({ zoom, panX, panY }) => {
                setPhotoZoom(zoom);
                setPhotoPanX(panX);
                setPhotoPanY(panY);
              }}
              onRotate={() => setPhotoRotation((r) => (r + 90) % 360)}
              onReset={() => {
                setPhotoZoom(1.0);
                setPhotoPanX(0);
                setPhotoPanY(0);
                setPhotoRotation(0);
              }}
              minHeightClass="min-h-[200px] sm:min-h-[270px]"
            >
              <canvas
                ref={photoPreviewCanvasRef}
                className="max-h-[210px] sm:max-h-[290px] w-auto rounded-lg shadow-[0_2px_10px_rgba(15,23,42,0.08)] bg-white border border-[#E2E8F0] pointer-events-none"
              />
            </InteractivePanZoomBox>

            {show80FaceGuide && (
              <p className="mt-2 text-[11px] text-[#64748B] text-center">
                Green 80% oval guide is for alignment only and will{" "}
                <strong className="text-[#0F172A]">not</strong> appear on the downloaded photo.
              </p>
            )}

            {packedPhoto && (
              <div className="w-full mt-4 space-y-3">
                {/* 3 Stat Chips: File Size, Dimensions, DPI */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      File Size
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#16A34A]">
                      {packedPhoto.report.sizeKB} KB
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Dimensions
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0F172A]">
                      {packedPhoto.report.widthPx}×{packedPhoto.report.heightPx}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Resolution
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2864E8]">
                      {packedPhoto.report.dpiX} DPI
                    </div>
                  </div>
                </div>

                {/* Primary Download CTA */}
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      packedPhoto.blob,
                      `${activeExam.slug.split("-")[0]}-photo-${widthPx}x${heightPx}-${dpi}dpi-${Math.round(
                        packedPhoto.report.sizeKB
                      )}kb.jpg`
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base shadow-xs flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>
                    Download Ready Photo ({packedPhoto.report.sizeKB} KB)
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchTab("printsheet")}
                    className="min-h-[44px] px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>4×6 Print Sheet</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchTab("signature")}
                    className="min-h-[44px] px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <PenTool className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Next: Signature</span>
                  </button>
                </div>

                {/* Plain Trust Badge + Optional Technical Header Modal/Drawer */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowBinaryDetails((v) => !v)}
                    className="w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-emerald-800 text-xs font-semibold"
                  >
                    <span className="flex items-center gap-1.5 text-left">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Portal-Verified JPG • {packedPhoto.report.dpiX} DPI</span>
                    </span>
                    <span className="underline text-[11px] shrink-0 ml-2">
                      {showBinaryDetails ? "Hide Header" : "Inspect Header"}
                    </span>
                  </button>

                  {showBinaryDetails && (
                    <div className="mt-2 p-3 rounded-xl bg-slate-900 text-slate-200 text-[11px] font-mono space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Exact Bytes:</span>
                        <span>{packedPhoto.report.byteLength.toLocaleString()} bytes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Allowed Window:</span>
                        <span className="text-emerald-300">
                          {packedPhoto.report.minKB}–{packedPhoto.report.maxKB} KB
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">JPEG Magic:</span>
                        <span className="text-amber-300">0x{packedPhoto.report.magicHex}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">DPI Header Bytes:</span>
                        <span className="text-cyan-300">
                          {packedPhoto.report.jfifBytes13To17Hex} ({packedPhoto.report.dpiX} DPI)
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 3. Print Candidate Name & Date (DOP) Card (Mobile Order 3, Desktop Left Col) */}
          <div className="order-3 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showNameDop}
                  onChange={(e) => setShowNameDop(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 shrink-0"
                />
                <span className="text-sm font-bold text-slate-900">
                  Print Candidate Name &amp; Date (DOP) on Photo
                </span>
              </label>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 shrink-0">
                SSC / UPSC / NEET
              </span>
            </div>

            {showNameDop && (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                <div className="sm:col-span-5">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Candidate Full Name
                  </label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. AARAV SHARMA"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 focus:border-blue-600 focus:outline-none text-base sm:text-sm font-bold uppercase bg-white"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Date of Photo
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dateOfPhoto}
                      onChange={(e) => setDateOfPhoto(e.target.value)}
                      placeholder="18-11-2026"
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 focus:border-blue-600 focus:outline-none text-base sm:text-sm font-semibold bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setDateOfPhoto(getTodayFormattedDDMMYYYY())}
                      className="min-h-[44px] px-3 rounded-xl bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-800 text-xs font-bold shrink-0"
                    >
                      Today
                    </button>
                  </div>
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Date Prefix
                  </label>
                  <select
                    value={dopPrefix}
                    onChange={(e) => setDopPrefix(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                  >
                    <option value="DOP:">DOP: Date</option>
                    <option value="">Date Only</option>
                    <option value="DATE:">DATE: Date</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* 4. Collapsible "Adjust Crop, Zoom & Lighting" Accordion (Collapsed by default, Mobile Order 4, Desktop Left Col) */}
          <div className="order-4 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <button
              type="button"
              aria-expanded={showPhotoAdjustAccordion}
              onClick={() => setShowPhotoAdjustAccordion((v) => !v)}
              className="w-full min-h-[48px] px-4 sm:px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <Sliders className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Adjust Crop, Zoom, Lighting &amp; Custom Size</span>
              </span>
              {showPhotoAdjustAccordion ? (
                <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </button>

            {showPhotoAdjustAccordion && (
              <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={show80FaceGuide}
                      onChange={(e) => setShow80FaceGuide(e.target.checked)}
                      className="w-5 h-5 rounded text-emerald-600"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">
                      80% Face Alignment Oval Guide
                    </span>
                  </label>

                  <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whiteBgBoost}
                      onChange={(e) => setWhiteBgBoost(e.target.checked)}
                      className="w-5 h-5 rounded text-blue-600"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">
                      Auto-Brighten Plain Wall
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Zoom Face</span>
                      <span className="text-blue-600 font-bold">{Math.round(photoZoom * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.6}
                      max={2.4}
                      step={0.02}
                      value={photoZoom}
                      onChange={(e) => setPhotoZoom(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Move Left / Right</span>
                      <span className="text-slate-500">{photoPanX}</span>
                    </div>
                    <input
                      type="range"
                      min={-120}
                      max={120}
                      step={1}
                      value={photoPanX}
                      onChange={(e) => setPhotoPanX(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Move Up / Down</span>
                      <span className="text-slate-500">{photoPanY}</span>
                    </div>
                    <input
                      type="range"
                      min={-120}
                      max={120}
                      step={1}
                      value={photoPanY}
                      onChange={(e) => setPhotoPanY(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Brightness</span>
                      <span className="text-slate-500">
                        {photoBrightness > 0 ? `+${photoBrightness}` : photoBrightness}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-40}
                      max={50}
                      step={1}
                      value={photoBrightness}
                      onChange={(e) => setPhotoBrightness(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                      <span>Contrast</span>
                      <span className="text-slate-500">
                        {photoContrast > 0 ? `+${photoContrast}` : photoContrast}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-30}
                      max={45}
                      step={1}
                      value={photoContrast}
                      onChange={(e) => setPhotoContrast(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>

                  <div className="flex items-end gap-2">
                    <button
                      type="button"
                      onClick={() => setPhotoRotation((r) => (r + 90) % 360)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Rotate
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoZoom(1.0);
                        setPhotoPanX(0);
                        setPhotoPanY(0);
                        setPhotoRotation(0);
                        setPhotoBrightness(6);
                        setPhotoContrast(8);
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Custom Dimensions & DPI Override */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={2400}
                      value={widthPx}
                      onChange={(e) => setWidthPx(Number(e.target.value) || 275)}
                      className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={2400}
                      value={heightPx}
                      onChange={(e) => setHeightPx(Number(e.target.value) || 354)}
                      className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Min KB
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={500}
                      value={minKB}
                      onChange={(e) => setMinKB(Number(e.target.value) || 20)}
                      className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Max KB
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={1000}
                      value={maxKB}
                      onChange={(e) => setMaxKB(Number(e.target.value) || 50)}
                      className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      DPI
                    </label>
                    <select
                      value={dpi}
                      onChange={(e) => setDpi(Number(e.target.value) as 200 | 300 | 600)}
                      className="w-full min-h-[44px] px-2.5 py-1.5 rounded-lg border border-slate-300 text-base sm:text-sm font-semibold bg-white"
                    >
                      <option value={200}>200 DPI</option>
                      <option value={300}>300 DPI</option>
                      <option value={600}>600 DPI</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: SIGNATURE, THUMB & DECLARATION ==================== */}
      {isToolView && activeTab === "signature" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          {/* 1. Prominent Upload Dropzone (Mobile Order 1, Desktop Left Col) */}
          <div className="order-1 lg:col-span-7 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-4 sm:p-5 overflow-hidden space-y-3">
            <label className="group cursor-pointer w-full max-w-full overflow-hidden min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-[12px] border-2 border-dashed border-[#2864E8]/35 bg-[#F5F7FA] hover:border-[#2864E8] hover:bg-[#2864E8]/5 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto min-w-0 flex-1">
                <div className="w-11 h-11 rounded-[12px] bg-[#2864E8] text-white flex items-center justify-center shadow-2xs shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1 whitespace-normal">
                  <div className="text-sm sm:text-base font-bold text-[#0F172A]">
                    Tap to Upload Signature, Thumb or Declaration
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    Turns gray notebook paper pure white
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5 truncate max-w-full">
                    Active:{" "}
                    <span className="font-semibold text-[#2864E8]">{uploadedSignName}</span>
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-[#2864E8] group-hover:bg-[#1E52C8] text-white font-semibold text-sm flex items-center justify-center shrink-0 transition">
                Choose Image
              </span>
              <input
                type="file"
                accept="image/*,.webp,.png,.jpg,.jpeg"
                onChange={handleSignatureUpload}
                className="hidden"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span>100% browser-side • Never uploaded</span>
              <button
                type="button"
                onClick={async () => {
                  const demo = await createDemoGrayPaperSignature();
                  setSignImage(demo);
                  setUploadedSignName("Sample Handwritten Signature");
                  setSignZoom(1.0);
                  setSignPanX(0);
                  setSignPanY(0);
                  setSignRotation(0);
                }}
                className="text-xs font-semibold text-[#2864E8] hover:underline py-1 min-h-[36px]"
              >
                Load Sample Signature
              </button>
            </div>
          </div>

          {/* 2. Live Output Preview Card (Mobile Order 2, Desktop Right Col) */}
          <div className="order-2 lg:col-span-5 lg:row-span-3 bg-white rounded-[16px] border border-[#E2E8F0] shadow-[0_2px_6px_rgba(15,23,42,0.05)] p-4 sm:p-5 flex flex-col items-center">
            <div className="w-full flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Whitened Output Preview
                </h3>
                <p className="text-xs text-[#64748B]">
                  Portal-Verified JPG • {dpi} DPI
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {signProcessing ? (
                  <span className="text-xs font-semibold text-[#2864E8]">Cleaning...</span>
                ) : packedSign ? (
                  <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 text-[#16A34A] text-xs font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {packedSign.report.sizeKB} KB Ready
                  </span>
                ) : null}

                {packedSign && (
                  <button
                    type="button"
                    aria-label="Enlarge Signature Preview"
                    onClick={() =>
                      setEnlargedPreview({
                        src: packedSign.dataUrl,
                        title: `Signature / Declaration Preview (${packedSign.report.widthPx}×${packedSign.report.heightPx} px)`,
                        meta: `${packedSign.report.sizeKB} KB • ${packedSign.report.dpiX} DPI • Pure White Paper`
                      })
                    }
                    className="min-h-[44px] min-w-[44px] rounded-[10px] border border-[#E2E8F0] bg-[#F5F7FA] hover:bg-slate-200/70 text-[#0F172A] flex items-center justify-center transition shrink-0"
                    title="Enlarge Preview"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <InteractivePanZoomBox
              zoom={signZoom}
              panX={signPanX}
              panY={signPanY}
              minZoom={0.5}
              maxZoom={2.2}
              panMin={-100}
              panMax={100}
              isModified={
                signZoom !== 1.0 ||
                signPanX !== 0 ||
                signPanY !== 0 ||
                signRotation !== 0
              }
              onChange={({ zoom, panX, panY }) => {
                setSignZoom(zoom);
                setSignPanX(panX);
                setSignPanY(panY);
              }}
              onRotate={() => setSignRotation((r) => (r + 90) % 360)}
              onReset={() => {
                setSignZoom(1.0);
                setSignPanX(0);
                setSignPanY(0);
                setSignRotation(0);
              }}
              minHeightClass="min-h-[175px] sm:min-h-[215px]"
            >
              {signImage ? (
                <canvas
                  ref={signPreviewCanvasRef}
                  className="max-h-[180px] sm:max-h-[210px] w-auto rounded-lg shadow-[0_2px_8px_rgba(15,23,42,0.06)] bg-white border border-[#E2E8F0] pointer-events-none"
                />
              ) : (
                <span className="text-xs text-[#64748B]">
                  Upload a signature image to preview
                </span>
              )}
            </InteractivePanZoomBox>

            {packedSign && (
              <div className="w-full mt-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      File Size
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#16A34A]">
                      {packedSign.report.sizeKB} KB
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Dimensions
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0F172A]">
                      {packedSign.report.widthPx}×{packedSign.report.heightPx}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-[12px] bg-[#F5F7FA] border border-[#E2E8F0]">
                    <div className="text-[10px] font-bold uppercase text-[#64748B]">
                      Resolution
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#2864E8]">
                      {packedSign.report.dpiX} DPI
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      packedSign.blob,
                      `signature-${widthPx}x${heightPx}-${dpi}dpi-${Math.round(
                        packedSign.report.sizeKB
                      )}kb.jpg`
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-[12px] bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm sm:text-base shadow-xs flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>
                    Download Ready Signature ({packedSign.report.sizeKB} KB)
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* 3. Target Size Presets & Paper Whitener Controls (Mobile Order 3, Desktop Left Col) */}
          <div className="order-3 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Target Size Preset
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    label: "SSC 2026 Sign 6×2cm (472×157)",
                    w: 472,
                    h: 157,
                    min: 10,
                    max: 20,
                    d: 200 as const
                  },
                  {
                    label: "SSC / NEET Sign 4×2cm (10–20 KB)",
                    w: 315,
                    h: 157,
                    min: 10,
                    max: 20,
                    d: 200 as const
                  },
                  {
                    label: "IBPS / SBI Sign (140×60)",
                    w: 140,
                    h: 60,
                    min: 10,
                    max: 20,
                    d: 200 as const
                  },
                  {
                    label: "Left Thumb (240×240)",
                    w: 240,
                    h: 240,
                    min: 20,
                    max: 50,
                    d: 200 as const
                  },
                  {
                    label: "IBPS Declaration (800×400)",
                    w: 800,
                    h: 400,
                    min: 50,
                    max: 100,
                    d: 200 as const
                  },
                  {
                    label: "UPSC Sign (500×500)",
                    w: 500,
                    h: 500,
                    min: 25,
                    max: 250,
                    d: 300 as const
                  },
                  {
                    label: "PAN Sign (400×200, 600 DPI)",
                    w: 400,
                    h: 200,
                    min: 12,
                    max: 45,
                    d: 600 as const
                  },
                  {
                    label: "Railway RRB Sign (30–70 KB)",
                    w: 315,
                    h: 157,
                    min: 32,
                    max: 68,
                    d: 200 as const
                  }
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setWidthPx(p.w);
                      setHeightPx(p.h);
                      setMinKB(p.min);
                      setMaxKB(p.max);
                      setDpi(p.d);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border transition ${
                      widthPx === p.w && heightPx === p.h && minKB === p.min
                        ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Paper Whitener &amp; Ink Enhancer</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Paper Whitening Strength</span>
                    <span className="text-blue-600 font-bold">{adaptiveThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={95}
                    step={1}
                    value={adaptiveThreshold}
                    onChange={(e) => setAdaptiveThreshold(Number(e.target.value))}
                    className="w-full h-6 accent-blue-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Ink Darkness &amp; Sharpness</span>
                    <span className="text-blue-600 font-bold">{inkSharpness}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={1}
                    value={inkSharpness}
                    onChange={(e) => setInkSharpness(Number(e.target.value))}
                    className="w-full h-6 accent-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "natural", label: "Auto Ink" },
                    { id: "black", label: "Black Ink" },
                    { id: "blue", label: "Blue Ink" }
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setInkMode(mode.id)}
                    className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold border transition ${
                      inkMode === mode.id
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Collapsible Crop & Official Declaration Accordion (Mobile Order 4, Desktop Left Col) */}
          <div className="order-4 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <button
              type="button"
              aria-expanded={showSignAdjustAccordion}
              onClick={() => setShowSignAdjustAccordion((v) => !v)}
              className="w-full min-h-[48px] px-4 sm:px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <Sliders className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Adjust Zoom, Rotate &amp; Copy IBPS/SBI Declaration Text</span>
              </span>
              {showSignAdjustAccordion ? (
                <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </button>

            {showSignAdjustAccordion && (
              <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Zoom</span>
                      <span>{Math.round(signZoom * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={2.2}
                      step={0.02}
                      value={signZoom}
                      onChange={(e) => setSignZoom(Number(e.target.value))}
                      className="w-full h-6 accent-blue-600"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Move Position</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="range"
                        min={-100}
                        max={100}
                        value={signPanX}
                        onChange={(e) => setSignPanX(Number(e.target.value))}
                        className="w-1/2 h-6 accent-blue-600"
                      />
                      <input
                        type="range"
                        min={-100}
                        max={100}
                        value={signPanY}
                        onChange={(e) => setSignPanY(Number(e.target.value))}
                        className="w-1/2 h-6 accent-blue-600"
                      />
                    </div>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setSignRotation((r) => (r + 90) % 360)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Rotate 90°
                    </button>
                  </div>
                </div>

                {/* Official Copyable IBPS / SBI / RBI Hand-Written Declaration Box */}
                <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">
                      Official Hand-Written Declaration Text (IBPS / SBI / RBI)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(OFFICIAL_DECLARATIONS).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setDeclBankKey(key)}
                          className={`min-h-[44px] px-3 rounded-xl text-xs font-bold transition ${
                            declBankKey === key
                              ? "bg-amber-600 text-white"
                              : "bg-white text-slate-700 border border-amber-300"
                          }`}
                        >
                          {key}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={declCandidateName}
                      onChange={(e) => setDeclCandidateName(e.target.value)}
                      placeholder="Enter Your Full Name"
                      className="min-h-[44px] px-3 py-2 rounded-xl border border-amber-300 bg-white text-base sm:text-sm font-semibold"
                    />
                    {declBankKey === "SBI" && (
                      <input
                        type="text"
                        value={declDob}
                        onChange={(e) => setDeclDob(e.target.value)}
                        placeholder="Date of Birth (DD/MM/YYYY)"
                        className="min-h-[44px] px-3 py-2 rounded-xl border border-amber-300 bg-white text-base sm:text-sm font-semibold"
                      />
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-amber-200 text-xs sm:text-sm font-serif text-slate-800 leading-relaxed select-all">
                    &ldquo;{getPersonalizedDeclarationText()}&rdquo;
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-amber-800 font-semibold">
                      Required Size: 800×400 px • 50–100 KB • 200 DPI
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDeclaration}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                    >
                      {copiedDecl ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: MARKSHEET & AADHAAR PDF <100KB / <300KB ==================== */}
      {isToolView && activeTab === "pdf" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          {/* 1. Prominent Upload Dropzone */}
          <div className="order-1 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4 overflow-hidden">
            <label className="group cursor-pointer w-full max-w-full overflow-hidden min-h-[110px] flex flex-col items-center text-center gap-3 sm:flex-row sm:text-left sm:justify-between p-4 rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 hover:border-blue-500 hover:bg-blue-50 transition">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto min-w-0 flex-1">
                <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1 break-words whitespace-normal">
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 break-words">
                    Tap to Add Marksheet or Aadhaar Photos (1–5)
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5 break-words whitespace-normal">
                    Combines images into a single clear PDF under 100KB, 200KB, or 300KB
                  </div>
                </div>
              </div>
              <span className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 group-hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 transition">
                Add Pages
              </span>
              <input
                type="file"
                accept="image/*,.webp,.png,.jpg,.jpeg"
                multiple
                onChange={handlePdfImagesUpload}
                className="hidden"
              />
            </label>

            {/* Target PDF KB Budget Buttons */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Choose Maximum PDF Size Limit
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  {
                    title: "Under 100 KB",
                    desc: "50–95 KB (Aadhaar / Caste)",
                    min: 50,
                    max: 95
                  },
                  {
                    title: "Under 200 KB",
                    desc: "100–190 KB (Marksheet)",
                    min: 100,
                    max: 190
                  },
                  {
                    title: "Under 300 KB",
                    desc: "150–285 KB (UPSC / PAN)",
                    min: 150,
                    max: 285
                  }
                ].map((b) => {
                  const active = pdfMaxKB === b.max;
                  return (
                    <button
                      key={b.title}
                      type="button"
                      onClick={() => {
                        setPdfMinKB(b.min);
                        setPdfMaxKB(b.max);
                      }}
                      className={`min-h-[48px] p-3 rounded-2xl border text-left transition ${
                        active
                          ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                          : "bg-slate-50 text-slate-800 border-slate-200 hover:border-blue-400"
                      }`}
                    >
                      <div className="text-sm font-extrabold">{b.title}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          active ? "text-blue-100" : "text-slate-500"
                        }`}
                      >
                        {b.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout & Contrast Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mergeFrontBackSinglePage}
                  onChange={(e) => setMergeFrontBackSinglePage(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600 shrink-0"
                />
                <span className="text-xs font-bold text-slate-800">
                  Front + Back on 1 Page
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enhancePdfContrast}
                  onChange={(e) => setEnhancePdfContrast(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600 shrink-0"
                />
                <span className="text-xs font-bold text-slate-800">
                  Sharpen Small Text
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pdfGrayscale}
                  onChange={(e) => setPdfGrayscale(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600 shrink-0"
                />
                <span className="text-xs font-bold text-slate-800">
                  Black &amp; White Scan
                </span>
              </label>
            </div>

            {/* Uploaded Pages List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Selected Pages ({pdfPages.length} / 5)
                </span>
                {pdfPages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPdfPages([])}
                    className="min-h-[44px] px-2 text-xs text-red-600 hover:underline font-bold"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {pdfPages.map((page, index) => (
                <div
                  key={page.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 bg-white"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <img
                      src={page.image.src}
                      alt={page.name}
                      className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                        {page.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {page.image.naturalWidth}×{page.image.naturalHeight} px
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setPdfPages((prev) =>
                          prev.map((p, i) =>
                            i === index ? { ...p, rotation: (p.rotation + 90) % 360 } : p
                          )
                        )
                      }
                      className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600"
                      title="Rotate Page 90°"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() =>
                        setPdfPages((prev) => {
                          const copy = [...prev];
                          const temp = copy[index - 1];
                          copy[index - 1] = copy[index];
                          copy[index] = temp;
                          return copy;
                        })
                      }
                      className="min-h-[44px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === pdfPages.length - 1}
                      onClick={() =>
                        setPdfPages((prev) => {
                          const copy = [...prev];
                          const temp = copy[index + 1];
                          copy[index + 1] = copy[index];
                          copy[index] = temp;
                          return copy;
                        })
                      }
                      className="min-h-[44px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPdfPages((prev) => prev.filter((_, i) => i !== index))
                      }
                      className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-red-50 text-red-600"
                      title="Remove Page"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Right PDF Output Card */}
          <div className="order-2 lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Compressed PDF Output
                </h3>
                <p className="text-xs text-slate-500">
                  Portal-Verified PDF • Under {pdfMaxKB} KB
                </p>
              </div>
              {pdfProcessing ? (
                <span className="text-xs font-bold text-blue-600">Compressing...</span>
              ) : packedPdf ? (
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {packedPdf.sizeKB} KB Ready
                </span>
              ) : null}
            </div>

            {packedPdf ? (
              <div className="space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50/50 to-emerald-50/50 border border-blue-200/80 text-center space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    {packedPdf.pageCount} A4 {packedPdf.pageCount === 1 ? "Page" : "Pages"} Merged
                  </div>

                  <div className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                    {packedPdf.sizeKB} <span className="text-lg text-emerald-600">KB</span>
                  </div>

                  <p className="text-xs text-slate-600">
                    Target Window: <strong>{packedPdf.minKB}–{packedPdf.maxKB} KB</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      packedPdf.blob,
                      `document-verified-${Math.round(packedPdf.sizeKB)}kb.pdf`
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>Download Ready PDF ({packedPdf.sizeKB} KB)</span>
                </button>
              </div>
            ) : (
              <div className="p-6 text-center text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-2xl">
                Add 1 to 5 images to build a guaranteed &lt;100KB or &lt;300KB PDF.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: SSC LIVE WEBCAM STUDIO ==================== */}
      {isToolView && activeTab === "webcam" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  SSC Live Webcam Studio (80% Face Guide)
                </h3>
                <p className="text-xs text-slate-500">
                  Take a live eye-level photo against a plain wall and export directly to 20–50 KB JPG.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {!webcamActive ? (
                  <button
                    type="button"
                    onClick={() => startWebcam(facingMode)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-2xs"
                  >
                    <Camera className="w-4 h-4" />
                    Start Camera
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const nextMode = facingMode === "user" ? "environment" : "user";
                        setFacingMode(nextMode);
                        startWebcam(nextMode);
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700"
                    >
                      Switch Camera
                    </button>
                    <button
                      type="button"
                      onClick={stopWebcam}
                      className="min-h-[44px] px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold"
                    >
                      Stop
                    </button>
                  </>
                )}
              </div>
            </div>

            {webcamError && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs space-y-1">
                <div className="font-bold">Camera Access Required:</div>
                <div>{webcamError}</div>
              </div>
            )}

            <div className="relative bg-slate-900 rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[320px] flex items-center justify-center border border-slate-200">
              <video
                ref={videoRef}
                playsInline
                muted
                className={`max-h-[340px] w-auto object-contain ${
                  facingMode === "user" ? "scale-x-[-1]" : ""
                }`}
                style={{
                  filter: `brightness(${100 + webcamBrightnessBoost}%) contrast(106%)`
                }}
              />
              <canvas
                ref={webcamOverlayRef}
                className="absolute inset-0 m-auto max-h-[340px] w-auto pointer-events-none"
              />

              {webcamCountdown !== null && (
                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                  <span className="text-6xl font-black text-white drop-shadow-lg animate-pulse">
                    {webcamCountdown}
                  </span>
                </div>
              )}

              {!webcamActive && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-5 text-slate-300 space-y-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center">
                    <Camera className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="max-w-sm space-y-1">
                    <p className="text-sm font-bold text-white">
                      Tap &ldquo;Start Camera&rdquo; to open the Live Studio
                    </p>
                    <p className="text-xs text-slate-400">
                      Remove spectacles to prevent lens glare and sit facing a light wall.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Wall Brightness Boost</span>
                  <span className="text-blue-600 font-bold">+{webcamBrightnessBoost}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={45}
                  value={webcamBrightnessBoost}
                  onChange={(e) => setWebcamBrightnessBoost(Number(e.target.value))}
                  className="w-full h-6 accent-blue-600"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={!webcamActive}
                  onClick={captureFromWebcam}
                  className="flex-1 min-h-[48px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-bold text-xs sm:text-sm shadow-2xs flex items-center justify-center gap-1.5"
                >
                  <Camera className="w-4 h-4" />
                  Capture Photo
                </button>
                <button
                  type="button"
                  disabled={!webcamActive}
                  onClick={triggerWebcamCountdownCapture}
                  className="min-h-[48px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-bold text-xs"
                >
                  3s Timer
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <h4 className="text-sm font-extrabold text-slate-900">
              Captured SSC Photo (275×354 px • 20–50 KB)
            </h4>

            {webcamCapturedResult ? (
              <div className="space-y-4">
                <div className="bg-slate-50 p-3 rounded-2xl flex justify-center border border-slate-200">
                  <img
                    src={webcamCapturedResult.dataUrl}
                    alt="SSC Webcam Captured Photo"
                    className="max-h-[210px] rounded-lg shadow-sm bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      webcamCapturedResult.blob,
                      `ssc-live-photo-275x354-200dpi-${Math.round(
                        webcamCapturedResult.report.sizeKB
                      )}kb.jpg`
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download SSC Photo ({webcamCapturedResult.report.sizeKB} KB)
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/70 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-blue-600 shrink-0" />
                  Quick Tips for 100% SSC Approval:
                </div>
                <ul className="list-disc pl-4 space-y-1.5">
                  <li>
                    <strong>Remove Spectacles:</strong> Glare on glasses causes automated rejection on ssc.gov.in.
                  </li>
                  <li>
                    <strong>Both Ears Visible:</strong> Look straight ahead inside the green oval.
                  </li>
                  <li>
                    <strong>Plain Background:</strong> Sit against a plain white or light wall.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: 4x6 INCH STUDIO PRINT SHEET ==================== */}
      {isToolView && activeTab === "printsheet" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          <div className="order-2 lg:order-1 lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 space-y-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1">
                8 Photos • ₹10 Local Print
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                4×6 Inch (300 DPI) 8-Photo Print Sheet
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Arranges 8 copies of your passport photo onto a standard 4×6 inch postcard sheet for ₹10 printing at any photo shop.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-500">
                Choose Sheet Layout
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    id: "8-landscape" as const,
                    label: "8 Passport Photos — 4×2 Landscape (1800×1200 px)"
                  },
                  {
                    id: "8-portrait" as const,
                    label: "8 Passport Photos — 2×4 Portrait (1200×1800 px)"
                  },
                  {
                    id: "12-landscape" as const,
                    label: "12 Mini / Stamp Photos — 4×3 Grid (1800×1200 px)"
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSheetLayout(opt.id)}
                    className={`min-h-[44px] p-3 rounded-xl border text-left text-xs font-bold transition ${
                      sheetLayout === opt.id
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:border-blue-400"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sheetCutLines}
                  onChange={(e) => setSheetCutLines(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600"
                />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Show Scissor Cut Lines
                </span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sheetPhotoBorder}
                  onChange={(e) => setSheetPhotoBorder(e.target.checked)}
                  className="w-5 h-5 rounded text-blue-600"
                />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Add Crisp Black Border Around Each Photo
                </span>
              </label>
            </div>

            {packedSheet && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      packedSheet.blob,
                      `4x6-inch-300dpi-studio-print-sheet-${sheetLayout}.jpg`
                    )
                  }
                  className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>
                    Download 4×6 Print Sheet ({packedSheet.report.sizeKB} KB)
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-4 sm:p-5 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                4×6 Inch (10×15 cm) 300-DPI Print Preview
              </span>
              {sheetProcessing && (
                <span className="text-xs font-bold text-blue-600">Generating Sheet...</span>
              )}
            </div>

            <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 flex items-center justify-center min-h-[200px] sm:min-h-[320px]">
              {packedSheet ? (
                <img
                  src={packedSheet.dataUrl}
                  alt="4x6 Inch 8-Photo Studio Print Sheet Preview"
                  className="max-h-[210px] sm:max-h-[380px] w-auto rounded-lg shadow-sm bg-white"
                />
              ) : (
                <span className="text-xs text-slate-400">
                  Upload a photo in Tab 1 to generate your 4×6 studio print sheet.
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 6: AI DOCUMENT & ID CARD SCANNER ==================== */}
      {isToolView && activeTab === "scanner" && (
        <DocumentScannerStudio
          initialMode={
            selectedExamSlug.includes("id-card") ? "id-card" : "document"
          }
          initialBudget={
            pdfMaxKB <= 100 ? "100" : pdfMaxKB <= 200 ? "200" : "300"
          }
          onSendToResizer={(img, name, targetTab) => {
            if (hubMode === "scanner") {
              try {
                const canvas = document.createElement("canvas");
                canvas.width = img.naturalWidth || img.width;
                canvas.height = img.naturalHeight || img.height;
                const ctx = canvas.getContext("2d");
                if (ctx) {
                  ctx.drawImage(img, 0, 0);
                  sessionStorage.setItem(
                    SCANNER_HANDOFF_KEY,
                    JSON.stringify({
                      dataUrl: canvas.toDataURL("image/png"),
                      name,
                      targetTab
                    })
                  );
                }
              } catch {
                // Ignore serialization fallback
              }
              router.push(targetTab === "photo" ? "/photo-maker" : "/sign-and-thumb");
              return;
            }
            if (targetTab === "photo") {
              setPhotoImage(img);
              setUploadedPhotoName(name);
              setPhotoZoom(1.0);
              setPhotoPanX(0);
              setPhotoPanY(0);
              setPhotoRotation(0);
              setActiveTab("photo");
            } else {
              setSignImage(img);
              setUploadedSignName(name);
              setSignZoom(1.0);
              setSignPanX(0);
              setSignPanY(0);
              setSignRotation(0);
              setActiveTab("signature");
            }
          }}
        />
      )}

      {/* Dedicated All-Exams Directory (legacy full homepage mode) */}
      {(hubMode === "all-exams" || (isHomePage && hubMode === "full")) && (
        <AllExamsDirectory exams={exams} />
      )}

      {/* Mobile Sticky Bottom Download Bar (Thumb Zone + Android/iOS Safe-Area Support) */}
      {stickyDownload && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden shadow-[0_-4px_16px_rgba(15,23,42,0.08)]">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <div className="min-w-0 shrink">
              <div className="text-[11px] font-semibold text-[#16A34A] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{stickyDownload.line1}</span>
              </div>
              <div className="text-xs font-bold text-[#0F172A] truncate">
                {stickyDownload.line2}
              </div>
            </div>
            <button
              type="button"
              onClick={stickyDownload.onTrigger}
              className="min-h-[48px] px-4 rounded-[12px] bg-[#16A34A] active:bg-[#15803D] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-xs shrink-0"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{stickyDownload.ctaLabel}</span>
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Preview Enlargement Modal */}
      {enlargedPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedPreview.title}
          onClick={() => setEnlargedPreview(null)}
          className="fixed inset-0 z-50 bg-[#0F172A]/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[16px] max-w-lg w-full p-4 sm:p-5 space-y-3 shadow-2xl border border-[#E2E8F0]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[#0F172A] truncate">
                  {enlargedPreview.title}
                </h4>
                <p className="text-xs text-[#64748B] truncate">
                  {enlargedPreview.meta}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close Preview"
                onClick={() => setEnlargedPreview(null)}
                className="min-h-[44px] min-w-[44px] rounded-[12px] border border-[#E2E8F0] hover:bg-[#F5F7FA] text-[#0F172A] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F5F7FA] border border-[#E2E8F0] rounded-[12px] p-4 flex items-center justify-center">
              <img
                src={enlargedPreview.src}
                alt={enlargedPreview.title}
                className="max-h-[65vh] w-auto rounded-lg bg-white border border-[#E2E8F0] shadow-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
