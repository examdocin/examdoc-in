async function getPdfLib() {
  return import("pdf-lib");
}

export interface LoadedPdfInfo {
  id: string;
  name: string;
  bytes: Uint8Array;
  sizeKB: number;
  pageCount: number;
  thumbnails: string[];
}

export interface PdfResizeOptions {
  maxKB: number;
  grayscale: boolean;
  enhanceText: boolean;
  keepOriginalIfSmaller?: boolean;
}

export interface ResizedPdfResult {
  blob: Blob;
  uint8Array: Uint8Array;
  sizeKB: number;
  originalSizeKB: number;
  pageCount: number;
  withinTarget: boolean;
  maxKB: number;
  modeUsed: "vector-resave" | "raster-compressed";
  qualityUsed: number;
  scaleWidthPx: number;
}

export interface MergedPdfResult {
  blob: Blob;
  uint8Array: Uint8Array;
  sizeKB: number;
  pageCount: number;
}

export interface SplitPageOutput {
  pageNumber: number;
  filename: string;
  blob: Blob;
  sizeKB: number;
}

type PdfJsModule = typeof import("pdfjs-dist");
let pdfJsPromise: Promise<PdfJsModule> | null = null;

async function getPdfJs(): Promise<PdfJsModule> {
  if (!pdfJsPromise) {
    pdfJsPromise = import("pdfjs-dist").then((mod) => {
      mod.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      return mod;
    });
  }
  return pdfJsPromise;
}

function uint8ToPdfBlob(bytes: Uint8Array): Blob {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return new Blob([copy.buffer], { type: "application/pdf" });
}

function clampByte(n: number): number {
  return n < 0 ? 0 : n > 255 ? 255 : Math.round(n);
}

function applyCanvasEnhancements(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  enhanceText: boolean,
  grayscale: boolean
): void {
  if (!enhanceText && !grayscale) return;
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    if (grayscale) {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      r = lum;
      g = lum;
      b = lum;
    }

    if (enhanceText) {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (lum > 195) {
        const f = Math.min(1, (lum - 195) / 52);
        r = r + (255 - r) * f * 0.85;
        g = g + (255 - g) * f * 0.85;
        b = b + (255 - b) * f * 0.85;
      } else if (lum < 110) {
        r *= 0.84;
        g *= 0.84;
        b *= 0.84;
      }
    }

    data[i] = clampByte(r);
    data[i + 1] = clampByte(g);
    data[i + 2] = clampByte(b);
  }

  ctx.putImageData(imgData, 0, 0);
}

async function canvasToJpegBytes(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error("Failed to encode PDF page image"));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      "image/jpeg",
      quality
    );
  });
}

function isEncryptedError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return msg.includes("encrypt") || msg.includes("password");
}

/**
 * Loads a PDF file or byte array, validates it, and renders page thumbnails in the browser.
 */
export async function inspectPdfBytes(
  bytes: Uint8Array,
  name: string,
  maxThumbnails = 36
): Promise<LoadedPdfInfo> {
  if (bytes.byteLength === 0) {
    throw new Error("The selected PDF file is empty.");
  }

  const pdfjs = await getPdfJs();
  const loadingTask = pdfjs.getDocument({ data: bytes.slice() });
  try {
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;
    const thumbLimit = Math.min(pageCount, maxThumbnails);
    const thumbnails: string[] = [];

    for (let p = 1; p <= thumbLimit; p++) {
      const page = await pdfDoc.getPage(p);
      const baseVp = page.getViewport({ scale: 1 });
      const targetThumbW = 140;
      const scale = targetThumbW / Math.max(1, baseVp.width);
      const vp = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(vp.width));
      canvas.height = Math.max(1, Math.round(vp.height));
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, viewport: vp }).promise;
        thumbnails.push(canvas.toDataURL("image/jpeg", 0.65));
      } else {
        thumbnails.push("");
      }
    }

    return {
      id: `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      bytes,
      sizeKB: Number((bytes.byteLength / 1024).toFixed(2)),
      pageCount,
      thumbnails
    };
  } catch (err) {
    if (isEncryptedError(err)) {
      throw new Error("This PDF is password-protected. Please unlock it first.");
    }
    throw new Error("Could not read this PDF. Please upload a valid .pdf file.");
  } finally {
    await loadingTask.destroy();
  }
}

export async function inspectPdfFile(file: File): Promise<LoadedPdfInfo> {
  const buf = await file.arrayBuffer();
  return inspectPdfBytes(new Uint8Array(buf), file.name);
}

/**
 * Generates a lightweight 2-page sample PDF (~135KB) so users can test PDF Resizer, Merge, and Split fast.
 */
export async function createDemoSamplePdf(
  titlePrefix = "Sample Document"
): Promise<LoadedPdfInfo> {
  const { PDFDocument, StandardFonts, rgb } = await getPdfLib();
  const doc = await PDFDocument.create();
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await doc.embedFont(StandardFonts.Helvetica);

  const pageColors = [
    rgb(0.157, 0.392, 0.91),
    rgb(0.086, 0.639, 0.29)
  ];

  for (let i = 0; i < 2; i++) {
    const page = doc.addPage([595, 842]);
    // Render a compact raster block per page so the demo PDF is ~135KB and compresses visibly under 100KB
    const c = document.createElement("canvas");
    c.width = 760;
    c.height = 500;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 3;
      ctx.strokeRect(18, 18, c.width - 36, c.height - 36);

      ctx.fillStyle = i === 0 ? "#2864E8" : "#16A34A";
      ctx.fillRect(18, 18, c.width - 36, 70);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 24px Arial, sans-serif";
      ctx.fillText(`${titlePrefix} — Page ${i + 1} of 2`, 38, 62);

      ctx.fillStyle = "#0F172A";
      ctx.font = "bold 20px Arial, sans-serif";
      ctx.fillText(`Section ${i + 1}: Official Record & Summary`, 38, 130);

      ctx.fillStyle = "#475569";
      ctx.font = "16px Arial, sans-serif";
      const lines = [
        "100% browser-side PDF processing with zero server upload.",
        "Use PDF Resizer to compress PDFs under 100KB, 200KB, or custom KB.",
        "Use Merge PDF to combine multiple documents in any order.",
        "Use Split PDF to extract specific page ranges or split every page."
      ];
      lines.forEach((line, idx) => {
        ctx.fillText(line, 38, 178 + idx * 36);
      });

      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1.5;
      for (let y = 340; y < 465; y += 22) {
        ctx.beginPath();
        ctx.moveTo(38, y);
        ctx.lineTo(720, y);
        ctx.stroke();
      }
      const jpgBytes = await canvasToJpegBytes(c, 0.88);
      const embedded = await doc.embedJpg(jpgBytes);
      page.drawImage(embedded, { x: 35, y: 270, width: 525, height: 345 });
    }

    page.drawRectangle({
      x: 35,
      y: 775,
      width: 525,
      height: 36,
      color: pageColors[i]
    });
    page.drawText(`${titlePrefix} • Page ${i + 1}`, {
      x: 50,
      y: 787,
      size: 14,
      font: boldFont,
      color: rgb(1, 1, 1)
    });
    page.drawText(`Generated locally in browser • Page ${i + 1} / 2`, {
      x: 35,
      y: 45,
      size: 10,
      font: regularFont,
      color: rgb(0.4, 0.45, 0.54)
    });
  }

  const bytes = await doc.save({ useObjectStreams: false });
  return inspectPdfBytes(bytes, `${titlePrefix.toLowerCase().replace(/\s+/g, "-")}.pdf`);
}

/**
 * Compresses/resizes any PDF to fit within options.maxKB while preserving page aspect ratios.
 */
export async function resizePdfBytes(
  bytes: Uint8Array,
  options: PdfResizeOptions
): Promise<ResizedPdfResult> {
  const originalSizeKB = Number((bytes.byteLength / 1024).toFixed(2));
  const maxBytes = Math.max(15 * 1024, Math.floor(options.maxKB * 1024));

  // Fast path: if keeping original is allowed and no visual filter is requested, try lossless re-save
  if (options.keepOriginalIfSmaller && !options.grayscale && !options.enhanceText) {
    try {
      const { PDFDocument } = await getPdfLib();
      const loaded = await PDFDocument.load(bytes);
      const pageCount = loaded.getPageCount();
      if (bytes.byteLength <= maxBytes) {
        return {
          blob: uint8ToPdfBlob(bytes),
          uint8Array: bytes,
          sizeKB: originalSizeKB,
          originalSizeKB,
          pageCount,
          withinTarget: true,
          maxKB: options.maxKB,
          modeUsed: "vector-resave",
          qualityUsed: 1,
          scaleWidthPx: 0
        };
      }
      const resaved = await loaded.save({ useObjectStreams: true });
      if (resaved.byteLength <= maxBytes) {
        return {
          blob: uint8ToPdfBlob(resaved),
          uint8Array: resaved,
          sizeKB: Number((resaved.byteLength / 1024).toFixed(2)),
          originalSizeKB,
          pageCount,
          withinTarget: true,
          maxKB: options.maxKB,
          modeUsed: "vector-resave",
          qualityUsed: 1,
          scaleWidthPx: 0
        };
      }
    } catch {
      // Fall back to raster compression below
    }
  }

  const pdfjs = await getPdfJs();
  const loadingTask = pdfjs.getDocument({ data: bytes.slice() });
  try {
    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;

    const kbPerPage = options.maxKB / Math.max(1, pageCount);
    const candidateWidths =
      kbPerPage < 40
        ? [880, 720, 580, 460, 360]
        : kbPerPage < 95
          ? [1060, 880, 720, 580, 460]
          : [1380, 1140, 960, 800, 640];

    interface RenderedSourcePage {
      canvas: HTMLCanvasElement;
      ptWidth: number;
      ptHeight: number;
    }

    let bestBytes: Uint8Array | null = null;
    let bestQuality = 0.65;
    let bestWidth = candidateWidths[0];

    const { PDFDocument } = await getPdfLib();
    const assembleFromJpegs = async (
      pages: { jpeg: Uint8Array; ptWidth: number; ptHeight: number }[]
    ): Promise<Uint8Array> => {
      const out = await PDFDocument.create();
      for (const p of pages) {
        const jpg = await out.embedJpg(p.jpeg);
        const page = out.addPage([p.ptWidth, p.ptHeight]);
        page.drawImage(jpg, {
          x: 0,
          y: 0,
          width: p.ptWidth,
          height: p.ptHeight
        });
      }
      return out.save({ useObjectStreams: true });
    };

    for (const targetWidth of candidateWidths) {
      const renderedPages: RenderedSourcePage[] = [];
      for (let i = 1; i <= pageCount; i++) {
        const page = await pdfDoc.getPage(i);
        const baseVp = page.getViewport({ scale: 1 });
        const scale = Math.min(2.2, targetWidth / Math.max(1, baseVp.width));
        const vp = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(vp.width));
        canvas.height = Math.max(1, Math.round(vp.height));
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas, viewport: vp }).promise;
          applyCanvasEnhancements(
            ctx,
            canvas.width,
            canvas.height,
            options.enhanceText,
            options.grayscale
          );
        }
        renderedPages.push({
          canvas,
          ptWidth: baseVp.width,
          ptHeight: baseVp.height
        });
      }

      let low = 0.16;
      let high = 0.9;
      let candidateForWidth: Uint8Array | null = null;
      let qForWidth = 0.6;

      for (let iter = 0; iter < 6; iter++) {
        const mid = (low + high) / 2;
        const encoded = await Promise.all(
          renderedPages.map(async (rp) => ({
            jpeg: await canvasToJpegBytes(rp.canvas, mid),
            ptWidth: rp.ptWidth,
            ptHeight: rp.ptHeight
          }))
        );
        const candidate = await assembleFromJpegs(encoded);
        if (candidate.byteLength <= maxBytes) {
          candidateForWidth = candidate;
          qForWidth = mid;
          low = mid;
        } else {
          high = mid;
        }
      }

      if (candidateForWidth) {
        bestBytes = candidateForWidth;
        bestQuality = qForWidth;
        bestWidth = targetWidth;
        if (qForWidth >= 0.48) {
          break;
        }
      }
    }

    // Fallback if PDF has many dense pages and even lowest quality exceeded maxBytes
    if (!bestBytes) {
      const fallbackWidth = candidateWidths[candidateWidths.length - 1];
      const encoded: { jpeg: Uint8Array; ptWidth: number; ptHeight: number }[] = [];
      for (let i = 1; i <= pageCount; i++) {
        const page = await pdfDoc.getPage(i);
        const baseVp = page.getViewport({ scale: 1 });
        const scale = fallbackWidth / Math.max(1, baseVp.width);
        const vp = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(vp.width));
        canvas.height = Math.max(1, Math.round(vp.height));
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas, viewport: vp }).promise;
          applyCanvasEnhancements(
            ctx,
            canvas.width,
            canvas.height,
            options.enhanceText,
            options.grayscale
          );
        }
        encoded.push({
          jpeg: await canvasToJpegBytes(canvas, 0.2),
          ptWidth: baseVp.width,
          ptHeight: baseVp.height
        });
      }
      bestBytes = await assembleFromJpegs(encoded);
      bestQuality = 0.2;
      bestWidth = fallbackWidth;
    }

    const sizeKB = Number((bestBytes.byteLength / 1024).toFixed(2));
    return {
      blob: uint8ToPdfBlob(bestBytes),
      uint8Array: bestBytes,
      sizeKB,
      originalSizeKB,
      pageCount,
      withinTarget: bestBytes.byteLength <= maxBytes,
      maxKB: options.maxKB,
      modeUsed: "raster-compressed",
      qualityUsed: Number(bestQuality.toFixed(2)),
      scaleWidthPx: bestWidth
    };
  } finally {
    await loadingTask.destroy();
  }
}

/**
 * Merges multiple PDF documents into a single PDF while preserving vector fidelity.
 */
export async function mergePdfDocuments(
  items: { bytes: Uint8Array }[]
): Promise<MergedPdfResult> {
  if (items.length < 2) {
    throw new Error("Please add at least 2 PDF files to merge.");
  }

  const { PDFDocument } = await getPdfLib();
  const merged = await PDFDocument.create();
  for (const item of items) {
    const src = await PDFDocument.load(item.bytes);
    const copied = await merged.copyPages(src, src.getPageIndices());
    copied.forEach((page) => merged.addPage(page));
  }

  const outBytes = await merged.save({ useObjectStreams: true });
  return {
    blob: uint8ToPdfBlob(outBytes),
    uint8Array: outBytes,
    sizeKB: Number((outBytes.byteLength / 1024).toFixed(2)),
    pageCount: merged.getPageCount()
  };
}

/**
 * Parses page range syntax like "1-3, 5, 7-8" into 0-based page indices.
 */
export function parsePageRangeInput(input: string, totalPages: number): number[] {
  const cleaned = input.trim();
  if (!cleaned) {
    throw new Error(`Enter page numbers or ranges between 1 and ${totalPages}.`);
  }

  const result: number[] = [];
  const seen = new Set<number>();
  const parts = cleaned.split(",");

  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (!part) continue;

    if (part.includes("-")) {
      const bounds = part.split("-").map((s) => s.trim());
      if (bounds.length !== 2 || !bounds[0] || !bounds[1]) {
        throw new Error(`Invalid range "${part}". Use format like 1-3.`);
      }
      const start = Number(bounds[0]);
      const end = Number(bounds[1]);
      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end < 1 ||
        start > totalPages ||
        end > totalPages
      ) {
        throw new Error(`Range "${part}" is outside 1–${totalPages}.`);
      }
      const step = start <= end ? 1 : -1;
      for (let p = start; step > 0 ? p <= end : p >= end; p += step) {
        const idx = p - 1;
        if (!seen.has(idx)) {
          seen.add(idx);
          result.push(idx);
        }
      }
    } else {
      const pageNum = Number(part);
      if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
        throw new Error(`Page "${part}" is outside 1–${totalPages}.`);
      }
      const idx = pageNum - 1;
      if (!seen.has(idx)) {
        seen.add(idx);
        result.push(idx);
      }
    }
  }

  if (result.length === 0) {
    throw new Error(`Select at least 1 page between 1 and ${totalPages}.`);
  }
  return result;
}

/**
 * Extracts selected 0-based pages into a single PDF file.
 */
export async function splitPdfExtractPages(
  bytes: Uint8Array,
  zeroBasedIndices: number[]
): Promise<MergedPdfResult> {
  if (zeroBasedIndices.length === 0) {
    throw new Error("Select at least 1 page to extract.");
  }

  const { PDFDocument } = await getPdfLib();
  const src = await PDFDocument.load(bytes);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, zeroBasedIndices);
  copied.forEach((p) => out.addPage(p));

  const outBytes = await out.save({ useObjectStreams: true });
  return {
    blob: uint8ToPdfBlob(outBytes),
    uint8Array: outBytes,
    sizeKB: Number((outBytes.byteLength / 1024).toFixed(2)),
    pageCount: out.getPageCount()
  };
}

/**
 * Splits each selected 0-based page into its own standalone single-page PDF file.
 */
export async function splitPdfIntoIndividualPages(
  bytes: Uint8Array,
  zeroBasedIndices: number[],
  baseName: string
): Promise<SplitPageOutput[]> {
  if (zeroBasedIndices.length === 0) {
    throw new Error("Select at least 1 page to split.");
  }

  const { PDFDocument } = await getPdfLib();
  const cleanBase = baseName.replace(/\.pdf$/i, "") || "document";
  const src = await PDFDocument.load(bytes);
  const outputs: SplitPageOutput[] = [];

  for (const idx of zeroBasedIndices) {
    const single = await PDFDocument.create();
    const [copied] = await single.copyPages(src, [idx]);
    single.addPage(copied);
    const outBytes = await single.save({ useObjectStreams: true });
    const pageNumber = idx + 1;
    outputs.push({
      pageNumber,
      filename: `${cleanBase}-page-${pageNumber}.pdf`,
      blob: uint8ToPdfBlob(outBytes),
      sizeKB: Number((outBytes.byteLength / 1024).toFixed(2))
    });
  }

  return outputs;
}
