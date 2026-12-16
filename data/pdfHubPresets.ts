import { ExamPreset } from "./examTypes";

export const PDF_RESIZER_SUITE_PRESET: ExamPreset = {
  slug: "pdf-compressor",
  shortName: "PDF Resizer (<100KB)",
  title: "PDF Resizer Online — Compress PDF Under 100KB, 200KB, Merge & Split PDF",
  metaTitle: "PDF Resizer — Compress PDF Under 100KB, Merge & Split",
  metaDescription:
    "Free online PDF resizer to compress any PDF under 100KB, 200KB, 300KB, or custom KB, plus lossless PDF merge & split — 100% browser-private with zero upload.",
  h1: "PDF Resizer, Merge & Split.",
  subtitle:
    "Resize and compress any PDF to exact KB limits (<100KB, <200KB, <300KB, or custom KB), merge multiple PDFs, or split PDF pages 100% privately in your browser.",
  conductingBody: "ExamDoc Client-Side PDF Engine",
  officialPortal: "https://www.examdoc.in/pdf-compressor",
  category: "PDF & Marksheet",
  defaultTab: "pdf",
  widthPx: 1240,
  heightPx: 1754,
  widthCm: "21.0 cm",
  heightCm: "29.7 cm",
  minKB: 50,
  maxKB: 95,
  dpi: 200,
  requiresNameDop: false,
  requiresFaceOval: false,
  format: "PDF",
  guidelines: [
    "PDF Resizer compresses any standard .pdf file strictly inside your chosen KB budget (<100KB, <200KB, <300KB, <500KB, <1MB, or custom KB).",
    "Unlike server-upload PDF websites, ExamDoc processes files 100% locally in your browser RAM — zero cloud uploads and zero daily limits.",
    "Merge PDF combines 2 or more PDF files in exact page order while preserving vector text sharpness.",
    "Split PDF extracts page ranges (e.g. 1-3, 5) into one PDF or exports every selected page individually."
  ],
  keywords: [
    "pdf resizer",
    "pdf resizer under 100kb",
    "compress pdf to 100kb",
    "pdf size reducer online free",
    "resize pdf to 200kb",
    "pdf compressor without losing quality"
  ],
  presets: [
    {
      id: "pdf-resizer-100kb",
      label: "PDF Resizer (Under 100 KB)",
      tab: "pdf",
      widthPx: 1240,
      heightPx: 1754,
      widthCm: "21.0 cm",
      heightCm: "29.7 cm",
      minKB: 20,
      maxKB: 95,
      dpi: 200,
      requiresNameDop: false,
      requiresFaceOval: false,
      format: "PDF",
      notes: "Compresses any PDF strictly under 100 KB for strict web upload portals."
    },
    {
      id: "pdf-resizer-200kb",
      label: "PDF Resizer (Under 200 KB / 300 KB)",
      tab: "pdf",
      widthPx: 1240,
      heightPx: 1754,
      widthCm: "21.0 cm",
      heightCm: "29.7 cm",
      minKB: 50,
      maxKB: 190,
      dpi: 200,
      requiresNameDop: false,
      requiresFaceOval: false,
      format: "PDF",
      notes: "High-clarity PDF resizing under 200 KB, 300 KB, 500 KB, 1 MB, or custom KB."
    }
  ],
  rejectionReasons: [
    "Uploading oversized PDFs (above 100KB / 200KB / 300KB) that fail strict portal size checks.",
    "Using cloud-upload PDF compressors that store confidential documents on external servers or enforce daily task limits.",
    "Keeping unnecessary blank or extra pages in a PDF — use Split PDF first for even sharper <100KB output."
  ],
  howToSteps: [
    {
      name: "Upload Any PDF File in PDF Resizer",
      text: "Click Choose PDF to open any .pdf file from your phone or computer directly in browser memory."
    },
    {
      name: "Select Under 100KB, 200KB, 300KB, or Enter Custom KB",
      text: "Pick a preset KB cap or type your exact Custom KB limit. Optional Sharpen Text & B&W Scan improve scan readability."
    },
    {
      name: "Download Exact-Size Compressed PDF",
      text: "Check the live New Size and % Saved badge, then click Download Resized PDF instantly."
    }
  ],
  faqs: [
    {
      question: "How do I resize a PDF to under 100KB online for free?",
      answer:
        "Upload your PDF in ExamDoc's PDF Resizer, click 'Under 100 KB', and download the compressed PDF immediately. Everything runs locally in your browser with no file upload and no watermark."
    },
    {
      question: "Why choose ExamDoc PDF Resizer over cloud PDF tools?",
      answer:
        "Most online PDF compressors only offer vague 'Low / Medium / High' compression and upload your private documents to remote servers. ExamDoc lets you lock an exact KB cap (such as <100KB, <200KB, or custom KB) 100% offline in your browser."
    },
    {
      question: "Can I merge PDFs first and then resize under 100KB or 200KB?",
      answer:
        "Yes. Combine your files in the Merge PDF tab, then click 'Resize Merged PDF to Under 100KB / 200KB' in one click."
    }
  ],
  updatedYear: "2026"
};

export const MERGE_PDF_PRESET: ExamPreset = {
  slug: "merge-pdf",
  shortName: "Merge PDF Online",
  title: "Merge PDF Online Free — Combine Multiple PDF Files (100% Private, No Upload)",
  metaTitle: "Merge PDF Online Free — Combine PDF Files Privately",
  metaDescription:
    "Merge multiple PDF files into one single PDF in seconds. Reorder pages, zero quality loss, no watermarks, no daily limits, and 100% private in your browser.",
  h1: "Merge PDF Files Online.",
  subtitle:
    "Combine 2 or more PDF documents in your chosen order with zero vector quality loss — 100% private in your browser without uploading files to any server.",
  conductingBody: "ExamDoc Lossless Vector PDF Merger",
  officialPortal: "https://www.examdoc.in/merge-pdf",
  category: "PDF & Marksheet",
  defaultTab: "pdf",
  widthPx: 1240,
  heightPx: 1754,
  widthCm: "21.0 cm",
  heightCm: "29.7 cm",
  minKB: 20,
  maxKB: 950,
  dpi: 300,
  requiresNameDop: false,
  requiresFaceOval: false,
  format: "PDF",
  guidelines: [
    "Add 2 or more PDF files from PC or mobile and arrange their exact order using the Up / Down arrows.",
    "Preserves 100% original vector text, fonts, and page dimensions without blurry re-encoding.",
    "Need the combined PDF under 100KB or 200KB? Click 'Resize Merged PDF' right after merging.",
    "Zero files are uploaded to external servers — safe for IDs, certificates, invoices, and official forms."
  ],
  keywords: [
    "pdf merge",
    "merge pdf",
    "merge pdf online free",
    "combine pdf files",
    "merge pdf under 100kb",
    "join pdf files without upload"
  ],
  presets: [
    {
      id: "merge-pdf-lossless",
      label: "Lossless Vector PDF Merger",
      tab: "pdf",
      widthPx: 1240,
      heightPx: 1754,
      widthCm: "21.0 cm",
      heightCm: "29.7 cm",
      minKB: 20,
      maxKB: 950,
      dpi: 300,
      requiresNameDop: false,
      requiresFaceOval: false,
      format: "PDF",
      notes: "Combines unlimited PDF pages in custom order while keeping crisp vector fonts intact."
    }
  ],
  rejectionReasons: [
    "Uploading sensitive personal or financial PDFs to third-party cloud servers just to combine two files.",
    "Merging pages in the wrong sequence — check thumbnail previews and reorder with Up/Down buttons before downloading.",
    "Exceeding portal KB limits after combining multi-page PDFs — send the merged file directly to PDF Resizer."
  ],
  howToSteps: [
    {
      name: "Select 2 or More PDF Files",
      text: "Tap Add PDFs to pick multiple .pdf documents from your phone or computer."
    },
    {
      name: "Arrange File Order",
      text: "Check page counts and thumbnails, and use the Up/Down buttons to set the exact page sequence."
    },
    {
      name: "Download Combined PDF (Or Resize to <100KB)",
      text: "Download your merged PDF immediately, or click Resize Merged PDF to compress it to an exact KB target."
    }
  ],
  faqs: [
    {
      question: "Is ExamDoc Merge PDF completely free with no file upload?",
      answer:
        "Yes. ExamDoc merges PDFs directly inside your web browser using local device memory. There are no server uploads, no watermarks, no sign-up, and no daily limits."
    },
    {
      question: "Does merging PDFs reduce text or image quality?",
      answer:
        "No. Merge PDF copies the original vector PDF pages directly without re-compressing them, so text and diagrams remain 100% sharp."
    },
    {
      question: "Can I compress my merged PDF under 100KB or 200KB?",
      answer:
        "Yes. Right below the Download button, click 'Resize Merged PDF to Under 100KB / 200KB' to open your combined file directly in PDF Resizer."
    }
  ],
  updatedYear: "2026"
};

export const SPLIT_PDF_PRESET: ExamPreset = {
  slug: "split-pdf",
  shortName: "Split PDF Online",
  title: "Split PDF Online Free — Extract Pages or Split Every PDF Page Privately",
  metaTitle: "Split PDF Online Free — Extract PDF Pages Instantly",
  metaDescription:
    "Split PDF pages online for free. Extract custom page ranges (e.g. 1-3, 5) into one PDF or split every page into separate PDFs — 100% browser-private.",
  h1: "Split & Extract PDF Pages.",
  subtitle:
    "Click page thumbnails or type page ranges (like 1-3, 5) to extract selected pages into a clean PDF or split into individual 1-page PDFs in your browser.",
  conductingBody: "ExamDoc Client-Side PDF Splitter",
  officialPortal: "https://www.examdoc.in/split-pdf",
  category: "PDF & Marksheet",
  defaultTab: "pdf",
  widthPx: 1240,
  heightPx: 1754,
  widthCm: "21.0 cm",
  heightCm: "29.7 cm",
  minKB: 20,
  maxKB: 950,
  dpi: 300,
  requiresNameDop: false,
  requiresFaceOval: false,
  format: "PDF",
  guidelines: [
    "Click individual page thumbnails to toggle pages, or type ranges such as '1-3, 5' in the Pages / Range input.",
    "Choose 'Extract Selected into 1 PDF' to save chosen pages together, or 'Split Into Separate PDFs' for 1 file per page.",
    "Preserves original vector text sharpness and exact page dimensions.",
    "100% local execution in your browser — zero server uploads."
  ],
  keywords: [
    "split pdf",
    "pdf splitter online free",
    "extract pages from pdf",
    "remove pages from pdf online",
    "separate pdf pages free"
  ],
  presets: [
    {
      id: "split-pdf-lossless",
      label: "Extract Page Range or Split Individual Pages",
      tab: "pdf",
      widthPx: 1240,
      heightPx: 1754,
      widthCm: "21.0 cm",
      heightCm: "29.7 cm",
      minKB: 20,
      maxKB: 950,
      dpi: 300,
      requiresNameDop: false,
      requiresFaceOval: false,
      format: "PDF",
      notes: "Visual page picker and range extractor with lossless vector output."
    }
  ],
  rejectionReasons: [
    "Uploading a 20-page PDF booklet when an application portal only asks for a single certificate page.",
    "Using server-based PDF splitters that upload confidential records externally."
  ],
  howToSteps: [
    {
      name: "Upload Your Multi-Page PDF",
      text: "Select any .pdf document to preview every page thumbnail instantly in your browser."
    },
    {
      name: "Pick Pages Visually or Enter a Range",
      text: "Tap the pages you want to keep or type a range like '1-2' or '1, 3, 5'."
    },
    {
      name: "Download Extracted PDF or Separate Page Files",
      text: "Save your selected pages as a single clean PDF or download individual 1-page PDFs."
    }
  ],
  faqs: [
    {
      question: "How can I extract only 1 or 2 pages from a PDF for free?",
      answer:
        "Open ExamDoc Split PDF, upload your PDF, click the page thumbnails you need (or enter a range like '1-2'), and click Download Extracted PDF."
    },
    {
      question: "Are my PDF pages uploaded anywhere during splitting?",
      answer:
        "No. Page thumbnails and extracted PDFs are generated 100% locally inside your browser."
    }
  ],
  updatedYear: "2026"
};
