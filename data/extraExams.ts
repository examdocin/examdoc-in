import { ExamPreset } from "./examTypes";

export const EXTRA_EXAMS: ExamPreset[] = [
  // 19. SSC CGL Signature & Photo Resize (6cm x 2cm + 10-20KB)
  {
    slug: "ssc-cgl-signature-resize",
    shortName: "SSC CGL Signature (6×2cm)",
    title: "SSC CGL Signature Resize 6cm x 2cm (10–20KB, 2026) & Photo Converter",
    metaTitle: "SSC CGL Signature Resize 6cm x 2cm (10–20KB)",
    metaDescription:
      "Free SSC CGL 2026 signature resizer (6cm x 2cm & 4cm x 2cm, 10–20KB, 200 DPI) & photo converter. Fix blur and miniature errors instantly in your browser.",
    h1: "SSC CGL Signature Resize (6cm × 2cm, 10–20KB) & Photo Converter",
    subtitle:
      "Updated for 2026 ssc.gov.in CGL OTR & Tier-1 application. Crops horizontal signatures to exact 6cm × 2cm (472×157 px) or 4cm × 2cm (315×157 px) on pure white paper.",
    conductingBody: "Staff Selection Commission (SSC CGL)",
    officialPortal: "https://ssc.gov.in",
    category: "Central Govt",
    defaultTab: "signature",
    widthPx: 472,
    heightPx: 157,
    widthCm: "6.0 cm",
    heightCm: "2.0 cm",
    minKB: 10,
    maxKB: 20,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "2026 SSC CGL Signature Standard: 6.0 cm (width) × 2.0 cm (height) = 472 × 157 pixels at 200 DPI (4.0 cm × 2.0 cm legacy preset also included).",
      "File Size: Strictly between 10 KB and 20 KB in baseline JPG/JPEG format.",
      "Write horizontally in running hand with black or dark blue pen on unruled pure white paper — never in ALL CAPITAL LETTERS.",
      "Ensure the signature fills at least 70% of the white box so SSC's automated validator does not flag it as a 'miniature signature'."
    ],
    keywords: [
      "ssc cgl signature resize",
      "ssc signature resize 6cm x 2cm",
      "ssc cgl signature 10 to 20 kb online",
      "ssc signature miniature error fix"
    ],
    presets: [
      {
        id: "ssc-cgl-sign-6x2",
        label: "SSC CGL Signature 6×2 cm (472×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 472,
        heightPx: 157,
        widthCm: "6.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Updated 2026 SSC horizontal 6cm × 2cm specification at 200 DPI, strictly 10KB–20KB."
      },
      {
        id: "ssc-cgl-sign-4x2",
        label: "SSC Legacy Signature 4×2 cm (315×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "4.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Classic 4cm × 2cm SSC signature specification at 200 DPI, strictly 10KB–20KB."
      },
      {
        id: "ssc-cgl-photo-20-50",
        label: "SSC CGL Passport Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "3.5cm × 4.5cm passport photo at 200 DPI, 20KB–50KB."
      }
    ],
    rejectionReasons: [
      "Miniature or vertically oriented signature (wide horizontal 6cm × 2cm framing is required in 2026 SSC notices).",
      "Blurry signature photo clicked under dim indoor lighting with gray paper shadows.",
      "Signature written in ALL BLOCK CAPITALS instead of running handwriting.",
      "File size dropping to 5KB–8KB after cropping and failing SSC's strict 10KB floor."
    ],
    howToSteps: [
      {
        name: "Sign Horizontally on Plain White Paper",
        text: "Sign clearly across a 6cm wide box using black or dark blue ballpoint ink and take a sharp overhead photo."
      },
      {
        name: "Upload & Bleach Gray Paper to Pure White",
        text: "Upload your image above. ExamDoc removes camera shadows automatically and sharpens ink strokes at exact 472×157 px (6cm × 2cm)."
      },
      {
        name: "Download Verified 10–20KB 200 DPI JPG",
        text: "Click Download to save a portal-verified JPEG guaranteed between 10KB and 20KB (zero miniature or blur rejections)."
      }
    ],
    faqs: [
      {
        question: "What is the official SSC CGL signature size in 2026?",
        answer:
          "SSC CGL 2026 mandates a horizontal signature in JPG/JPEG format between 10 KB and 20 KB, with dimensions of 6.0 cm × 2.0 cm (472 × 157 px at 200 DPI) on plain white paper. Legacy forms also accept 4.0 cm × 2.0 cm (315 × 157 px)."
      },
      {
        question: "SSC CGL signature 6cm x 2cm (10 to 20 KB) mobile se kaise banaye?",
        answer:
          "Apne signature ka photo upload karein, 'SSC CGL Signature 6×2 cm' preset select rakhein. ExamDoc gray paper ko pure white karke aur ink ko dark karke exact 14–18 KB ka 200 DPI JPG bana deta hai."
      },
      {
        question: "How do I fix SSC 'Blurred or Miniature Signature' rejection?",
        answer:
          "Use the Zoom slider inside 'Adjust Zoom & Rotate' so your signature fills ~80% of the 6cm × 2cm frame, increase Ink Darkness to 75%, and download the sharpened 200 DPI JPG."
      }
    ],
    relatedSlugs: [
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "ssc-signature-resizer-10kb-to-20kb",
      "ssc-chsl-signature-resize",
      "ssc-gd-photo-signature-resize",
      "ssc-doc-scanner-online"
    ],
    updatedYear: "2026"
  },

  // 20. SSC CHSL Signature Resize
  {
    slug: "ssc-chsl-signature-resize",
    shortName: "SSC CHSL Signature",
    title: "SSC CHSL Signature Resize Online (6cm x 2cm, 10–20KB, 2026)",
    metaTitle: "SSC CHSL Signature Resize Online (10–20KB)",
    metaDescription:
      "Resize & crop SSC CHSL 2026 signature to exact 10–20KB JPG (6cm x 2cm & 4cm x 2cm) with crisp white background. Free, instant & Sarkari Result compatible.",
    h1: "SSC CHSL Signature Resize Online (6cm × 2cm, 10–20KB)",
    subtitle:
      "Instant 100% browser-private signature cropper and white-paper cleaner for SSC CHSL 10+2 LDC/JSA/DEO applications on ssc.gov.in.",
    conductingBody: "Staff Selection Commission (SSC CHSL)",
    officialPortal: "https://ssc.gov.in",
    category: "Central Govt",
    defaultTab: "signature",
    widthPx: 472,
    heightPx: 157,
    widthCm: "6.0 cm",
    heightCm: "2.0 cm",
    minKB: 10,
    maxKB: 20,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Dimensions: 6.0 cm × 2.0 cm (472 × 157 px) or 4.0 cm × 2.0 cm (315 × 157 px) at 200 DPI.",
      "File Size: Strictly between 10 KB and 20 KB in JPG format.",
      "Must be horizontally aligned on plain white unruled paper in running handwriting."
    ],
    keywords: [
      "ssc chsl signature resize",
      "ssc chsl signature size 10kb to 20kb",
      "ssc chsl photo and signature resizer online"
    ],
    presets: [
      {
        id: "ssc-chsl-sign-6x2",
        label: "SSC CHSL Signature 6×2 cm (472×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 472,
        heightPx: 157,
        widthCm: "6.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "2026 SSC CHSL horizontal signature spec at 200 DPI, 10–20KB."
      },
      {
        id: "ssc-chsl-photo",
        label: "SSC CHSL Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "3.5 × 4.5 cm SSC CHSL photo at 200 DPI, 20–50KB."
      }
    ],
    rejectionReasons: [
      "Sideways / vertical rotated signature uploaded directly from phone camera.",
      "Ruled notebook lines or dark gray paper shadow behind the signature.",
      "File size below 10KB or above 20KB."
    ],
    howToSteps: [
      {
        name: "Upload Your CHSL Signature Photo",
        text: "Select your signature photo from phone gallery or computer."
      },
      {
        name: "Auto-Whiten Paper & Sharpen Ink",
        text: "Our paper whitener strips gray shadows to pure #FFFFFF while keeping black/blue strokes sharp."
      },
      {
        name: "Download Exact 10–20KB JPG",
        text: "Download your 200 DPI CHSL signature and upload directly to ssc.gov.in."
      }
    ],
    faqs: [
      {
        question: "SSC CHSL signature ka size kitna hona chahiye?",
        answer:
          "SSC CHSL 2026 ke liye signature horizontal JPG format me 10 KB se 20 KB ke beech aur 6.0 cm × 2.0 cm (472 × 157 px) dimensions me hona chahiye."
      },
      {
        question: "Can I use blue pen ink for SSC CHSL signature?",
        answer:
          "Yes, dark black or royal blue ink on plain white unruled paper is accepted. Black ink is recommended for sharpest contrast during Admit Card verification."
      }
    ],
    relatedSlugs: [
      "ssc-cgl-signature-resize",
      "ssc-signature-resizer-10kb-to-20kb",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "ssc-mts-signature-resize",
      "ssc-doc-scanner-online"
    ],
    updatedYear: "2026"
  },

  // 21. SSC GD Photo & Signature Resize
  {
    slug: "ssc-gd-photo-signature-resize",
    shortName: "SSC GD Photo & Sign",
    title: "SSC GD Constable Photo (20–50KB) & Signature (10–20KB) Resizer",
    metaTitle: "SSC GD Photo & Signature Resize (20–50KB)",
    metaDescription:
      "Resize SSC GD Constable photo (20–50KB, 3.5x4.5cm) with Name & Date and signature (10–20KB, 6x2cm) online free. Includes SSC Live Webcam 80% face guide.",
    h1: "SSC GD Constable Photo (20–50KB) & Signature (10–20KB) Resizer",
    subtitle:
      "Built for SSC GD BSF, CISF, CRPF, SSB, ITBP & Assam Rifles applications on ssc.gov.in. Zero glare, 80% face guide, and pure white signatures.",
    conductingBody: "Staff Selection Commission (SSC GD)",
    officialPortal: "https://ssc.gov.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 50,
    dpi: 200,
    requiresNameDop: true,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "SSC GD Photo: 3.5 cm × 4.5 cm (275 × 354 px at 200 DPI), strictly 20 KB to 50 KB without cap or spectacles.",
      "SSC GD Signature: 6.0 cm × 2.0 cm (472 × 157 px) or 4.0 cm × 2.0 cm, strictly 10 KB to 20 KB.",
      "For live webcam capture on ssc.gov.in, use Tab 4 (SSC Webcam) to verify lighting and 80% face framing."
    ],
    keywords: [
      "ssc gd photo and signature resize",
      "ssc gd photo size 20kb to 50kb",
      "ssc gd signature resizer 10kb to 20kb"
    ],
    presets: [
      {
        id: "ssc-gd-photo",
        label: "SSC GD Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "3.5x4.5 cm at 200 DPI, 20–50KB, plain light background."
      },
      {
        id: "ssc-gd-sign",
        label: "SSC GD Signature (472×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 472,
        heightPx: 157,
        widthCm: "6.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "6cm × 2cm horizontal white-paper signature, 10–20KB."
      }
    ],
    rejectionReasons: [
      "Spectacles, sunglasses, or cap worn in the SSC GD photograph.",
      "Dark outdoor or patterned background behind the head.",
      "Signature under 10KB or uploaded with shadows."
    ],
    howToSteps: [
      {
        name: "Upload Passport Photo or Open SSC Webcam",
        text: "Align your head inside the green 80% face oval with both ears visible."
      },
      {
        name: "Switch to Sign & Thumb Tab for 10–20KB Signature",
        text: "Clean gray paper to pure white and download your 6cm × 2cm signature."
      }
    ],
    faqs: [
      {
        question: "SSC GD form me photo aur signature ka size kitna chahiye?",
        answer:
          "SSC GD me photo 20 KB se 50 KB (3.5×4.5 cm) aur signature 10 KB se 20 KB (6×2 cm ya 4×2 cm) JPG format me upload karna hota hai."
      }
    ],
    relatedSlugs: [
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "ssc-cgl-signature-resize",
      "ssc-mts-signature-resize",
      "up-police-photo-signature-resize",
      "wbp-police-photo-signature-resize"
    ],
    updatedYear: "2026"
  },

  // 22. SSC MTS & Havaldar Signature Resize
  {
    slug: "ssc-mts-signature-resize",
    shortName: "SSC MTS Signature",
    title: "SSC MTS & Havaldar Signature Resizer (10–20KB, 6cm x 2cm)",
    metaTitle: "SSC MTS Signature Resizer 10–20KB Online",
    metaDescription:
      "Crop & resize SSC MTS & Havaldar signature to exact 10–20KB (6cm x 2cm, 200 DPI) on pure white background. Instant, free & 100% private.",
    h1: "SSC MTS & Havaldar Signature Resizer (10–20KB, 6cm × 2cm)",
    subtitle:
      "Removes shadows from mobile notebook photos and guarantees exact 10KB–20KB 200 DPI JPG output for SSC MTS & Havaldar forms.",
    conductingBody: "Staff Selection Commission (SSC MTS)",
    officialPortal: "https://ssc.gov.in",
    category: "Central Govt",
    defaultTab: "signature",
    widthPx: 472,
    heightPx: 157,
    widthCm: "6.0 cm",
    heightCm: "2.0 cm",
    minKB: 10,
    maxKB: 20,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Dimensions: 6.0 cm × 2.0 cm (472 × 157 px) at 200 DPI.",
      "File Size: Strictly 10 KB to 20 KB in JPG format.",
      "Sign in running hand on clean white paper without ruled notebook lines."
    ],
    keywords: [
      "ssc mts signature resizer 10kb to 20kb",
      "ssc mts photo and signature resize",
      "ssc havaldar signature size in kb"
    ],
    presets: [
      {
        id: "ssc-mts-sign-6x2",
        label: "SSC MTS Signature (472×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 472,
        heightPx: 157,
        widthCm: "6.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "2026 SSC MTS 6cm × 2cm signature at 200 DPI, 10–20KB."
      },
      {
        id: "ssc-mts-photo",
        label: "SSC MTS Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "SSC MTS 3.5×4.5 cm photo, 20–50KB."
      }
    ],
    rejectionReasons: [
      "Signature cropped too small (<10KB) or blurry.",
      "Dark paper shadow from indoor room bulb."
    ],
    howToSteps: [
      {
        name: "Upload Signature Image",
        text: "Select your handwritten signature photo from your phone or PC."
      },
      {
        name: "Download Verified 10–20KB JPG",
        text: "ExamDoc automatically cleans the background to pure white and locks the file size between 10KB and 20KB."
      }
    ],
    faqs: [
      {
        question: "SSC MTS signature 10 to 20 KB kaise kare?",
        answer:
          "ExamDoc par apni signature photo upload karein; automatic white paper cleaner aur exact KB lock se 2 second me 15 KB ka verified JPG download ho jata hai."
      }
    ],
    relatedSlugs: [
      "ssc-cgl-signature-resize",
      "ssc-chsl-signature-resize",
      "ssc-gd-photo-signature-resize",
      "ssc-signature-resizer-10kb-to-20kb",
      "ssc-doc-scanner-online"
    ],
    updatedYear: "2026"
  },

  // 23. SSC Doc Scanner Online (OTR Marksheet & Certificate PDF)
  {
    slug: "ssc-doc-scanner-online",
    shortName: "SSC Doc Scanner (PDF)",
    title: "SSC Doc Scanner Online Free — Marksheet & Certificate PDF (<100KB)",
    metaTitle: "SSC Doc Scanner Online Free — Marksheet & PDF",
    metaDescription:
      "Scan SSC OTR documents, 10th/12th marksheets & caste/EWS certificates online. Auto-crop, remove shadows with Magic Color & compress PDF under 100KB–200KB.",
    h1: "SSC Doc Scanner Online Free — Marksheet & Certificate PDF (<100KB)",
    subtitle:
      "Auto-crops desk backgrounds, flattens angled smartphone camera shots, removes shadows with Magic Color, and packs SSC OTR PDFs under 100KB or 200KB.",
    conductingBody: "Staff Selection Commission (SSC OTR)",
    officialPortal: "https://ssc.gov.in",
    category: "PDF & Marksheet",
    defaultTab: "scanner",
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
      "Auto-detects 4 document corners and flattens tilted mobile camera shots using pure client-side homography.",
      "Magic Color removes yellow lamp cast while preserving official seals, QR codes, and blue signatures.",
      "Export cleanly under 100KB, 200KB, or 300KB with zero third-party watermarks."
    ],
    keywords: [
      "ssc doc scan",
      "ssc document scanner online",
      "ssc otr document upload size pdf",
      "ssc marksheet scan to pdf under 100kb"
    ],
    presets: [
      {
        id: "ssc-doc-100kb",
        label: "SSC OTR Document Scan (<100 KB PDF)",
        tab: "scanner",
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
        notes: "Perspective-flattened scan under 100KB with zero watermark."
      },
      {
        id: "ssc-doc-200kb",
        label: "SSC Marksheet / Caste PDF (<200 KB)",
        tab: "scanner",
        widthPx: 1240,
        heightPx: 1754,
        widthCm: "21.0 cm",
        heightCm: "29.7 cm",
        minKB: 100,
        maxKB: 190,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "PDF",
        notes: "High-legibility A4 PDF under 200KB."
      }
    ],
    rejectionReasons: [
      "Third-party scanner app watermarks on official 10th marksheet or OBC-NCL/EWS certificates.",
      "Un-cropped table edges wasting file size and blurring roll numbers."
    ],
    howToSteps: [
      {
        name: "Take Photo or Upload Document",
        text: "Capture your 10th marksheet or category certificate directly with your phone camera."
      },
      {
        name: "Confirm 4 Corners & Apply Magic Color",
        text: "Drag any corner using the floating 2.5× magnifier loupe and apply Magic Color to whiten paper."
      },
      {
        name: "Download Watermark-Free PDF (<100KB)",
        text: "Export your exact-KB PDF directly in your browser with zero server upload."
      }
    ],
    faqs: [
      {
        question: "How do I scan SSC documents without a physical scanner or watermark app?",
        answer:
          "Use ExamDoc's browser Document Scanner above. Take a phone photo, auto-crop the 4 edges, apply Magic Color shadow removal, and save a crisp PDF under 100KB or 200KB with zero watermarks."
      }
    ],
    relatedSlugs: [
      "online-document-scanner-auto-crop-pdf",
      "scan-marksheet-to-pdf-under-100kb",
      "doc-scanner-for-pc-laptop",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "ssc-cgl-signature-resize"
    ],
    updatedYear: "2026"
  },

  // 24. RRB NTPC & Station Master Signature Resize
  {
    slug: "rrb-ntpc-signature-resize",
    shortName: "RRB NTPC Signature (30–70KB)",
    title: "RRB NTPC & Station Master Signature Resize (30KB–70KB + KB Booster)",
    metaTitle: "RRB NTPC & Station Master Signature Resize",
    metaDescription:
      "Online RRB NTPC & Station Master signature resizer (30–70KB, 50x20mm, white background). Built-in 30KB booster fixes under-30KB upload errors instantly.",
    h1: "RRB NTPC & Station Master Signature Resize (30–70KB + KB Booster)",
    subtitle:
      "Solves rrbapply.gov.in's #1 upload error: boosts cropped 8KB signatures cleanly to 45KB (30KB–70KB) at 200 DPI without stretching or blurring ink.",
    conductingBody: "Railway Recruitment Boards (RRB NTPC)",
    officialPortal: "https://www.rrbapply.gov.in",
    category: "Railways & Post",
    defaultTab: "signature",
    widthPx: 394,
    heightPx: 157,
    widthCm: "5.0 cm",
    heightCm: "2.0 cm",
    minKB: 32,
    maxKB: 68,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Official RRB NTPC / Station Master Signature Spec: 50 mm × 20 mm (394 × 157 px at 200 DPI).",
      "Strict File Size Window: Minimum 30 KB and Maximum 70 KB in JPG format.",
      "Built-In 30KB KB Booster: Automatically boosts lightweight white-background signatures into the 42–55 KB sweet spot so rrbapply.gov.in never rejects them.",
      "Sign in running hand with black or blue ink on plain white paper (no capital letters)."
    ],
    keywords: [
      "rrb ntpc signature resize",
      "rrb ntpc signature resize online",
      "rrb station master signature resize",
      "rrb signature size increase to 30kb",
      "rrb signature 50mm x 20mm resizer"
    ],
    presets: [
      {
        id: "rrb-ntpc-sign-50x20",
        label: "RRB NTPC Signature 50×20mm (394×157 px, 30–70KB)",
        tab: "signature",
        widthPx: 394,
        heightPx: 157,
        widthCm: "5.0 cm",
        heightCm: "2.0 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "50mm × 20mm at 200 DPI with built-in 30KB–70KB safe KB booster."
      },
      {
        id: "rrb-ntpc-photo-35x45",
        label: "RRB NTPC Photo 35×45mm (275×354 px, 30–70KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "35mm × 45mm white background photo, 30–70KB."
      }
    ],
    rejectionReasons: [
      "Under-30KB upload error: clean white 50×20mm signatures naturally compress to 8KB–12KB and fail RRB's 30KB floor.",
      "Block capital letters or dim gray notebook background."
    ],
    howToSteps: [
      {
        name: "Upload Signature Image",
        text: "Upload your signature photo snapped on plain white paper."
      },
      {
        name: "Auto-Whiten & Boost Above 30KB",
        text: "ExamDoc bleaches shadows to pure #FFFFFF and automatically boosts the file safely into the 32KB–68KB range."
      },
      {
        name: "Download 200 DPI JPG for rrbapply.gov.in",
        text: "Save your verified 50×20mm signature and upload with zero portal errors."
      }
    ],
    faqs: [
      {
        question: "Railway RRB NTPC signature ka size 30 KB se zyada kaise badhaye?",
        answer:
          "Normal resize karne par signature 8–10 KB ka reh jata hai jo rrbapply.gov.in reject kar deta hai. ExamDoc ka built-in KB Booster exact 50×20mm pixel size rakhte hue file ko safely 45–55 KB (30–70 KB range) me convert kar deta hai."
      },
      {
        question: "What is the exact dimension for RRB Station Master & NTPC signature?",
        answer:
          "RRB NTPC (Station Master, Goods Train Manager, Clerk) requires 50 mm × 20 mm (394 × 157 px at 200 DPI) in JPG format strictly between 30 KB and 70 KB."
      }
    ],
    relatedSlugs: [
      "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
      "rrb-railway-signature-resizer-30kb-to-70kb",
      "rrb-group-d-signature-resize",
      "rrb-alp-photo-signature-resize",
      "increase-image-kb-online"
    ],
    updatedYear: "2026"
  },

  // 25. RRB Group D Signature Size Converter
  {
    slug: "rrb-group-d-signature-resize",
    shortName: "RRB Group D Signature",
    title: "RRB Group D Signature Size Converter (30–70KB, 50x20mm) Online",
    metaTitle: "RRB Group D Signature Size Converter (30–70KB)",
    metaDescription:
      "Free RRB Group D photo & signature size converter (30–70KB, 50x20mm JPG). Clean gray shadows, boost KB above 30KB & meet exact Railway portal specs.",
    h1: "RRB Group D Signature Size Converter (30–70KB + KB Booster)",
    subtitle:
      "Dedicated RRC / RRB Group D Level-1 signature and photo converter. Fixes under-30KB errors and bleaches mobile paper shadows automatically.",
    conductingBody: "Railway Recruitment Boards (RRB Group D)",
    officialPortal: "https://www.rrbapply.gov.in",
    category: "Railways & Post",
    defaultTab: "signature",
    widthPx: 394,
    heightPx: 157,
    widthCm: "5.0 cm",
    heightCm: "2.0 cm",
    minKB: 32,
    maxKB: 68,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "RRB Group D Signature: 50 mm × 20 mm (394 × 157 px), strictly 30 KB to 70 KB, 200 DPI JPG.",
      "RRB Group D Photo: 35 mm × 45 mm (275 × 354 px), strictly 30 KB to 70 KB on plain white background.",
      "Keep 12 physical copies via Tab 5 (4×6 Print Sheet) for CBT, PET & Document Verification."
    ],
    keywords: [
      "rrb group d signature size converter",
      "rrb group d signature resize 30kb to 70kb",
      "railway group d photo and signature size"
    ],
    presets: [
      {
        id: "rrb-groupd-sign",
        label: "RRB Group D Signature (394×157 px, 30–70KB)",
        tab: "signature",
        widthPx: 394,
        heightPx: 157,
        widthCm: "5.0 cm",
        heightCm: "2.0 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "50×20mm Group D signature boosted cleanly into 32–68KB."
      },
      {
        id: "rrb-groupd-photo",
        label: "RRB Group D Photo (275×354 px, 30–70KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "35×45mm Group D passport photo, 30–70KB."
      }
    ],
    rejectionReasons: [
      "Signature falling under 30KB minimum requirement.",
      "Signature written in ALL CAPITAL LETTERS."
    ],
    howToSteps: [
      {
        name: "Upload Group D Signature Photo",
        text: "Select your signature photo on white paper."
      },
      {
        name: "Download 30–70KB Verified JPG",
        text: "Our safe binary engine guarantees 42–55KB output at 200 DPI."
      }
    ],
    faqs: [
      {
        question: "RRB Group D signature 30 KB kaise kare mobile se?",
        answer:
          "Apna signature photo upload karein; ExamDoc background white karke file size ko automatically 30 KB se 70 KB ke beech set kar deta hai."
      }
    ],
    relatedSlugs: [
      "rrb-ntpc-signature-resize",
      "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
      "rrb-railway-signature-resizer-30kb-to-70kb",
      "rrb-alp-photo-signature-resize",
      "increase-image-kb-online"
    ],
    updatedYear: "2026"
  },

  // 26. RRB ALP, Technician & RPF Photo & Signature Resize
  {
    slug: "rrb-alp-photo-signature-resize",
    shortName: "RRB ALP & RPF Photo/Sign",
    title: "RRB ALP, Technician, JE & RPF Photo & Signature Resize (30–70KB)",
    metaTitle: "RRB ALP, JE & RPF Photo & Sign Resize (30–70KB)",
    metaDescription:
      "Resize Railway RRB ALP, Technician, JE & RPF Constable photo (35x45mm) and signature (50x20mm) to exact 30–70KB, 200 DPI JPG online free.",
    h1: "RRB ALP, Technician, JE & RPF Photo & Signature Resizer (30–70KB)",
    subtitle:
      "Pre-configured for Assistant Loco Pilot (ALP), Technician, Junior Engineer & RPF Constable/SI recruitment portals on rrbapply.gov.in.",
    conductingBody: "Railway Recruitment Boards (RRB ALP / RPF)",
    officialPortal: "https://www.rrbapply.gov.in",
    category: "Railways & Post",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 32,
    maxKB: 68,
    dpi: 200,
    requiresNameDop: true,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Photo: 35 mm × 45 mm (275 × 354 px at 200 DPI), strictly 30 KB to 70 KB on plain white background.",
      "Signature: 50 mm × 20 mm (394 × 157 px at 200 DPI), strictly 30 KB to 70 KB in running hand."
    ],
    keywords: [
      "rrb alp photo and signature resize",
      "rrb rpf constable photo signature resize",
      "rrb je photo and signature size converter",
      "rrb technician signature resize 30kb to 70kb"
    ],
    presets: [
      {
        id: "rrb-alp-photo",
        label: "RRB ALP / RPF Photo (275×354 px, 30–70KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Plain white background, 30–70KB at 200 DPI."
      },
      {
        id: "rrb-alp-sign",
        label: "RRB ALP / RPF Signature (394×157 px, 30–70KB)",
        tab: "signature",
        widthPx: 394,
        heightPx: 157,
        widthCm: "5.0 cm",
        heightCm: "2.0 cm",
        minKB: 32,
        maxKB: 68,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "White paper running-hand signature boosted cleanly into 32–68KB."
      }
    ],
    rejectionReasons: [
      "Colored or patterned wall background behind head.",
      "Signature under 30KB."
    ],
    howToSteps: [
      {
        name: "Upload ALP / RPF Photo",
        text: "Align face inside the 80% oval and enable Plain Wall White Background Boost."
      },
      {
        name: "Switch to Sign & Thumb Tab for 30–70KB Signature",
        text: "Export your 50×20mm signature guaranteed above 30KB."
      }
    ],
    faqs: [
      {
        question: "Do RRB ALP, JE, Technician, and RPF use the same photo and signature size?",
        answer:
          "Yes, all rrbapply.gov.in notifications require 30 KB to 70 KB (200 DPI JPG) for both the passport photograph (35×45 mm) and running-hand signature (50×20 mm)."
      }
    ],
    relatedSlugs: [
      "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
      "rrb-ntpc-signature-resize",
      "rrb-group-d-signature-resize",
      "rrb-railway-signature-resizer-30kb-to-70kb",
      "passport-size-photo-maker-4x6"
    ],
    updatedYear: "2026"
  },

  // 27. UPSC Photo with Name & Date Maker
  {
    slug: "upsc-photo-with-name-date-maker",
    shortName: "UPSC Photo (Name & Date)",
    title: "UPSC Photo Maker with Name & Date Stamp (350–1000 px, 75% Face)",
    metaTitle: "UPSC Photo Maker with Name & Date (75% Face)",
    metaDescription:
      "Add Candidate Name & Date of Photo to your UPSC CSE, IAS, NDA, CDS photo (350x350 to 1000x1000 px, 20–300KB) with 3/4th (75%) face framing online free.",
    h1: "UPSC Photo Maker with Name & Date Stamp (350×350–1000×1000 px)",
    subtitle:
      "Prints a crisp high-contrast white Name & Date plaque at the bottom of your UPSC OTR/CSE photo while enforcing 550×550 px (inside UPSC's 350–1000 px rule).",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialPortal: "https://upsconline.nic.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 550,
    heightPx: 550,
    widthCm: "4.6 cm",
    heightCm: "4.6 cm",
    minKB: 25,
    maxKB: 250,
    dpi: 300,
    requiresNameDop: true,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Mandatory Name & Date Rule: Candidate's Full Name and Date on which the photograph was taken must be clearly printed at the bottom.",
      "Freshness Rule: Photo must not be more than 10 days old from the start of the UPSC application window.",
      "Pixel Rule: Both width and height MUST be between 350 px and 1000 px (550 × 550 px default).",
      "Face Coverage: Face must occupy 3/4th (75%) of the photograph area with clear eyes and plain background."
    ],
    keywords: [
      "upsc photo resize with name and date",
      "upsc photo maker",
      "upsc cse photo with name and date online",
      "upsc photo par name aur date kaise likhe"
    ],
    presets: [
      {
        id: "upsc-name-date-550",
        label: "UPSC Photo + Name & Date (550×550 px, 25–250KB)",
        tab: "photo",
        widthPx: 550,
        heightPx: 550,
        widthCm: "4.6 cm",
        heightCm: "4.6 cm",
        minKB: 25,
        maxKB: 250,
        dpi: 300,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "550×550 px square inside 350–1000px bounds with bold Name & DOP white plaque."
      },
      {
        id: "upsc-sign-500-sq",
        label: "UPSC Square Signature (500×500 px, 25–250KB)",
        tab: "signature",
        widthPx: 500,
        heightPx: 500,
        widthCm: "4.2 cm",
        heightCm: "4.2 cm",
        minKB: 25,
        maxKB: 250,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "500×500 px square satisfies UPSC's strict 350–1000px height & width validator."
      }
    ],
    rejectionReasons: [
      "Missing Candidate Name or Date of Photograph on the bottom strip.",
      "Date of Photograph older than 10 days before the start of application.",
      "Width or height below 350 pixels."
    ],
    howToSteps: [
      {
        name: "Upload Your Recent Passport Photo",
        text: "Select a plain-background photo taken within the last 10 days."
      },
      {
        name: "Type Full Name & Click 'Today' for Date",
        text: "Enter your exact name as per 10th certificate; a clean white plaque is rendered at the bottom."
      },
      {
        name: "Download 550×550 px (300 DPI) JPG",
        text: "Export your verified 25–250KB UPSC photograph ready for upsconline.nic.in."
      }
    ],
    faqs: [
      {
        question: "UPSC photo par Name aur Date kaise likhe mobile se?",
        answer:
          "Apni photo upload karein, 'Candidate Full Name' aur 'Date of Photo' box me apna naam aur date daalein (ya 'Today' button dabayein). ExamDoc exact 550×550 px (20–300 KB) UPSC compliant photo bana deta hai."
      },
      {
        question: "Should the UPSC Name & Date strip be on a white background?",
        answer:
          "Yes, crisp bold black text printed on a solid white bottom strip ensures maximum readability for both UPSC OCR verification and Admit Card printing."
      }
    ],
    relatedSlugs: [
      "upsc-photo-75-percent-face-maker",
      "upsc-signature-resize",
      "upsc-photo-resizer-350x350-to-1000x1000-name-date",
      "aadhaar-card-front-back-merge-pdf-under-100kb-300kb",
      "id-card-front-back-scanner-pdf"
    ],
    updatedYear: "2026"
  },

  // 28. UPSC Photo Resize 75% (3/4) Face Coverage Maker
  {
    slug: "upsc-photo-75-percent-face-maker",
    shortName: "UPSC 75% (3/4) Face Photo",
    title: "UPSC Photo Resize 75% (3/4) Face Coverage Online Free (2026)",
    metaTitle: "UPSC Photo Resize 75% (3/4) Face Online Free",
    metaDescription:
      "Align your UPSC photo to exact 3/4th (75%) face coverage with our live oval guide overlay + Name & Date stamp. Exact 350x350–1000x1000 px, 20–300KB.",
    h1: "UPSC Photo Resize — 75% (3/4th) Face Coverage Guide & Name/Date",
    subtitle:
      "Uses our interactive head-and-shoulders alignment overlay so your face fills exactly 3/4th (75%) of the UPSC photo frame above the Name & Date strip.",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialPortal: "https://upsconline.nic.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 550,
    heightPx: 550,
    widthCm: "4.6 cm",
    heightCm: "4.6 cm",
    minKB: 25,
    maxKB: 250,
    dpi: 300,
    requiresNameDop: true,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "3/4th (75%) Face Rule: Your face must occupy roughly 75% of the photo area — not a distant waist-up shot.",
      "Dimensions: 550 × 550 px (strictly between 350 × 350 px and 1000 × 1000 px), 20 KB to 300 KB.",
      "Both ears and shoulders visible, neutral expression, zero flash reflection on spectacles."
    ],
    keywords: [
      "upsc photo resize 75% face",
      "upsc photo resize 3 4 face",
      "upsc 3/4th face coverage photo tool",
      "single human face covering 75 80 percent"
    ],
    presets: [
      {
        id: "upsc-75-face-550",
        label: "UPSC 75% (3/4) Face Photo (550×550 px, 25–250KB)",
        tab: "photo",
        widthPx: 550,
        heightPx: 550,
        widthCm: "4.6 cm",
        heightCm: "4.6 cm",
        minKB: 25,
        maxKB: 250,
        dpi: 300,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Align crown and chin inside the green oval for exact 3/4th (75%) UPSC face coverage."
      }
    ],
    rejectionReasons: [
      "Face too small (<50% of photo area) with excessive empty wall space above head.",
      "Zooming too tight so top of hair or ears are cut off."
    ],
    howToSteps: [
      {
        name: "Upload Photo & Open Crop/Zoom Sliders",
        text: "Zoom until the top of your head and chin match the green oval markers (3/4th face coverage)."
      },
      {
        name: "Verify Name & Date & Download",
        text: "The alignment guide automatically disappears on export — download your clean 550×550 px JPG."
      }
    ],
    faqs: [
      {
        question: "What does 3/4th (75%) face coverage mean in UPSC CSE / NDA / CDS?",
        answer:
          "UPSC specifies that the candidate's face should occupy 3/4th (75%) of the photograph space, meaning it should be a clear close-up of the head and top of shoulders rather than a zoomed-out chest/waist portrait."
      }
    ],
    relatedSlugs: [
      "upsc-photo-with-name-date-maker",
      "upsc-signature-resize",
      "upsc-photo-resizer-350x350-to-1000x1000-name-date",
      "neet-ug-photo-resizer-80-percent-face-name-date",
      "passport-size-photo-maker"
    ],
    updatedYear: "2026"
  },

  // 29. UPSC Signature Resize (350x350 to 1000x1000 px)
  {
    slug: "upsc-signature-resize",
    shortName: "UPSC Signature (350–1000px)",
    title: "UPSC Signature Resize Online (350x350 to 1000x1000 px, 20–300KB)",
    metaTitle: "UPSC Signature Resize 350x350–1000px (20–300KB)",
    metaDescription:
      "Fix upsconline.nic.in signature pixel errors! Resize UPSC CSE, IAS, NDA, CDS signature to 500x500 px (350–1000 px rule), 20–300KB on pure white paper.",
    h1: "UPSC Signature Resize Online (350×350 to 1000×1000 px, 20–300KB)",
    subtitle:
      "Centers your running-hand signature on a pure white 500×500 px canvas (passing UPSC's strict >=350px height & width rule) and removes mobile camera shadows.",
    conductingBody: "Union Public Service Commission (UPSC)",
    officialPortal: "https://upsconline.nic.in",
    category: "Central Govt",
    defaultTab: "signature",
    widthPx: 500,
    heightPx: 500,
    widthCm: "4.2 cm",
    heightCm: "4.2 cm",
    minKB: 25,
    maxKB: 250,
    dpi: 300,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Strict UPSC Validator Rule: BOTH width AND height must be between 350 pixels and 1000 pixels (500 × 500 px default passes 100% of UPSC portals).",
      "File Size: Strictly between 20 KB and 300 KB in JPG format.",
      "Sign on pure white paper with black ink (or dark blue ink); gray shadows are automatically bleached to #FFFFFF."
    ],
    keywords: [
      "upsc signature resize",
      "upsc signature size",
      "upsc signature 350x350 pixels converter",
      "upsc signature white background 350x350"
    ],
    presets: [
      {
        id: "upsc-sign-500px",
        label: "UPSC Strict Square Signature (500×500 px, 25–250KB)",
        tab: "signature",
        widthPx: 500,
        heightPx: 500,
        widthCm: "4.2 cm",
        heightCm: "4.2 cm",
        minKB: 25,
        maxKB: 250,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "500×500 px guarantees both width and height sit safely inside 350–1000 px."
      },
      {
        id: "upsc-sign-600x400",
        label: "UPSC Wide Signature (600×400 px, 25–250KB)",
        tab: "signature",
        widthPx: 600,
        heightPx: 400,
        widthCm: "5.0 cm",
        heightCm: "3.4 cm",
        minKB: 25,
        maxKB: 250,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Wide 600×400 px option that also satisfies >=350 px on both axes."
      }
    ],
    rejectionReasons: [
      "Uploading a 400×150 px rectangular signature (blocked because height 150px < 350px).",
      "Clean white signature compressing below 20KB (ExamDoc pads cleanly to ~45–80KB)."
    ],
    howToSteps: [
      {
        name: "Upload Your Handwritten Signature",
        text: "Upload your signature photo; ExamDoc centers it cleanly on a pure white 500×500 px canvas."
      },
      {
        name: "Download 300 DPI Verified JPG",
        text: "Guaranteed between 25KB and 250KB with zero height/width portal errors."
      }
    ],
    faqs: [
      {
        question: "Why does upsconline.nic.in reject my signature saying height must be between 350 and 1000 pixels?",
        answer:
          "Because UPSC validates both X and Y dimensions against [350px, 1000px]. Using our 500×500 px or 600×400 px preset preserves your signature's natural proportions on white padding so it passes instantly."
      }
    ],
    relatedSlugs: [
      "upsc-photo-with-name-date-maker",
      "upsc-photo-75-percent-face-maker",
      "upsc-photo-resizer-350x350-to-1000x1000-name-date",
      "ssc-cgl-signature-resize",
      "ibps-sbi-handwritten-declaration-resizer-800x400-50kb-100kb"
    ],
    updatedYear: "2026"
  },

  // 30. Doc Scanner for PC & Laptop (Online / Free Installable PWA)
  {
    slug: "doc-scanner-for-pc-laptop",
    shortName: "Doc Scanner for PC & Laptop",
    title: "Doc Scanner for PC & Laptop Online Free (No Download / 1-Click PWA)",
    metaTitle: "Doc Scanner for PC & Laptop Online Free",
    metaDescription:
      "Use ExamDoc Scanner on Windows PC, Mac, or Laptop with zero bloated software install. Auto-crop, remove shadows, scan webcam/photos to crisp PDF (<100KB).",
    h1: "Doc Scanner for PC & Laptop — Free Online & 1-Click Browser App",
    subtitle:
      "Skip 100MB Windows installers and watermarked APKs. Scan documents via laptop webcam or uploaded phone photos with auto 4-corner crop, Magic Color, and exact-KB PDF export.",
    conductingBody: "Windows 10/11 PC, Mac, Chromebook & Android/iOS Browsers",
    officialPortal: "https://www.examdoc.in",
    category: "PDF & Marksheet",
    defaultTab: "scanner",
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
    guidelines: [
      "Zero Heavy Installer: Runs natively inside Chrome, Edge, Brave, or Safari on any Windows PC or Laptop.",
      "Installable Web App (PWA): Click 'Install' in Chrome/Edge address bar to pin ExamDoc Doc Scanner directly to your Windows Desktop or Start Menu.",
      "Supports multi-page PDF scanning (1–10 pages), ID Card Front+Back on 1 A4 page, and webcam capture."
    ],
    keywords: [
      "doc scanner for pc",
      "doc scanner online for pc",
      "doc scanner laptop",
      "doc scanner free download",
      "webcam document scanner online for laptop"
    ],
    presets: [
      {
        id: "pc-scanner-100kb",
        label: "PC Doc Scanner — Under 100 KB PDF",
        tab: "scanner",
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
        notes: "Ultra-sharp scanned A4 PDF under 100KB for government portals."
      },
      {
        id: "pc-scanner-300kb",
        label: "PC Multi-Page Scanner — Under 300 KB PDF",
        tab: "scanner",
        widthPx: 1400,
        heightPx: 1980,
        widthCm: "21.0 cm",
        heightCm: "29.7 cm",
        minKB: 150,
        maxKB: 285,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "PDF",
        notes: "Scan up to 10 pages on PC/Laptop into a single compressed PDF."
      }
    ],
    rejectionReasons: [
      "Downloading risky cracked PC scanner .exe files or ad-filled Android APKs.",
      "Uploading private Aadhaar, PAN, or marksheets to cloud servers."
    ],
    howToSteps: [
      {
        name: "Drag & Drop Photos or Click WebCam",
        text: "Upload images transferred from your phone via WhatsApp/USB, or click WebCam to snap directly on your laptop."
      },
      {
        name: "Auto-Crop 4 Corners & Apply Magic Color",
        text: "Drag the 4 corner handles to straighten tilted paper and wipe away shadows."
      },
      {
        name: "Export Watermark-Free PDF or 200-DPI JPG",
        text: "Choose <100KB, <200KB, <300KB, or High Quality and download instantly."
      }
    ],
    faqs: [
      {
        question: "How do I install ExamDoc Doc Scanner on my Windows PC or Laptop?",
        answer:
          "Open this page in Google Chrome or Microsoft Edge and click the small Install icon in the right side of the address bar (or Menu → Install ExamDoc). It launches like a native desktop app with 0MB bloat."
      },
      {
        question: "Can I use ExamDoc Doc Scanner offline on my laptop?",
        answer:
          "Because every edge-detection, perspective warp, and PDF packing algorithm runs 100% in your browser's local Web Worker, your documents never need an internet upload to process."
      }
    ],
    relatedSlugs: [
      "online-document-scanner-auto-crop-pdf",
      "scan-marksheet-to-pdf-under-100kb",
      "id-card-front-back-scanner-pdf",
      "marksheet-pdf-size-reducer-under-100kb-200kb",
      "aadhaar-card-front-back-merge-pdf-under-100kb-300kb"
    ],
    updatedYear: "2026"
  },

  // 31. Passport Size Photo Maker Online Free (India)
  {
    slug: "passport-size-photo-maker",
    shortName: "Passport Photo Maker",
    title: "Passport Size Photo Maker Online Free India (3.5x4.5cm & 2x2 Inch)",
    metaTitle: "Passport Size Photo Maker Online Free (India)",
    metaDescription:
      "Create Indian 3.5x4.5cm, 2x2 inch & Visa passport size photos online free. Clean white background boost, Name & Date strip & instant 4x6 printable sheet.",
    h1: "Passport Size Photo Maker Online Free (3.5×4.5 cm & 2×2 Inch India)",
    subtitle:
      "Make studio-quality Indian passport size photographs directly in your browser with automatic plain wall brightening, 80% face framing, and 1-click 4×6 print sheet export.",
    conductingBody: "Indian Passport Seva, Visa, Govt Forms & Studio Printing",
    officialPortal: "https://www.examdoc.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 413,
    heightPx: 531,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 100,
    dpi: 300,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Standard Indian Passport Photo: 3.5 cm × 4.5 cm (413 × 531 px at 300 DPI) — accepted by SSC, Banking, Colleges & Driving Licence.",
      "Indian Passport Seva / US Visa 2×2 Inch: 51 mm × 51 mm (600 × 600 px at 300 DPI).",
      "Switch to the '4×6 Print' tab after cropping to place 8 copies on a 4×6 inch sheet for ₹10 shop printing."
    ],
    keywords: [
      "passport size photo maker",
      "best free online passport photo maker",
      "passport size photo maker online india free",
      "3.5 x 4.5 cm passport photo maker online",
      "passport size photo kaise banaye mobile se"
    ],
    presets: [
      {
        id: "india-passport-35x45",
        label: "Indian Standard 3.5×4.5 cm (413×531 px, 300 DPI)",
        tab: "photo",
        widthPx: 413,
        heightPx: 531,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 25,
        maxKB: 120,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Crisp 300 DPI Indian passport photo for online forms and studio prints."
      },
      {
        id: "india-visa-2x2",
        label: "Passport Seva / Visa 2×2 Inch (600×600 px, 300 DPI)",
        tab: "photo",
        widthPx: 600,
        heightPx: 600,
        widthCm: "5.1 cm",
        heightCm: "5.1 cm",
        minKB: 35,
        maxKB: 180,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Exact 2×2 inch (51×51mm) square format at 300 DPI."
      },
      {
        id: "passport-4x6-print",
        label: "8 Photos on 4×6 Inch Sheet (300 DPI)",
        tab: "printsheet",
        widthPx: 1800,
        heightPx: 1200,
        widthCm: "15.2 cm",
        heightCm: "10.2 cm",
        minKB: 180,
        maxKB: 650,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "8 passport photos arranged on a 4×6 inch sheet with scissor cut lines."
      }
    ],
    rejectionReasons: [
      "Selfie angle or tilted shoulders.",
      "Dim gray wall shadows or flash reflection on glasses."
    ],
    howToSteps: [
      {
        name: "Upload Your Photo Against a Light Wall",
        text: "Select your portrait photo and align your face inside the green oval."
      },
      {
        name: "Brighten Background & Download 300 DPI JPG",
        text: "Use Auto-Brighten Plain Wall for a clean studio white background."
      },
      {
        name: "Create 8-Photo 4×6 Sheet in 1 Click",
        text: "Tap '4×6 Print Sheet' to save an 8-copy printable lab sheet."
      }
    ],
    faqs: [
      {
        question: "Mobile se passport size photo kaise banaye free me?",
        answer:
          "Apni normal mobile photo ExamDoc par upload karein, '3.5×4.5 cm' preset chunein aur Download karein. Agar shop se print karwana hai to '4×6 Print' tab se 8 photo ki sheet ₹10 me print karwa sakte hain."
      }
    ],
    relatedSlugs: [
      "passport-size-photo-maker-4x6",
      "passport-photo-chatgpt-prompt",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "neet-ug-photo-resizer-80-percent-face-name-date",
      "image-kb-reducer-20kb-50kb"
    ],
    updatedYear: "2026"
  },

  // 32. Passport Size Photo Maker 4x6 Printable Sheet
  {
    slug: "passport-size-photo-maker-4x6",
    shortName: "Passport Photo 4×6 Sheet",
    title: "Passport Size Photo Maker 4x6 Sheet Free (8 or 12 Photos, 300 DPI)",
    metaTitle: "Passport Size Photo Maker 4x6 Sheet Free",
    metaDescription:
      "Generate 8 or 12 printable Indian passport size photos on one 4x6 inch (1800x1200 px, 300 DPI) sheet with scissor cut lines online free. Print for ₹10!",
    h1: "Passport Size Photo Maker — 4×6 Inch Printable Sheet (8 Photos, 300 DPI)",
    subtitle:
      "Saves ₹90 at photo studios! Arrange 8 passport photos (4×2) or 12 stamp photos (4×3) onto a true 300 DPI 4×6 inch sheet with crisp borders and cut marks.",
    conductingBody: "Local Photo Labs, Cyber Cafes & Inkjet Home Printing",
    officialPortal: "https://www.examdoc.in",
    category: "Central Govt",
    defaultTab: "printsheet",
    widthPx: 1800,
    heightPx: 1200,
    widthCm: "15.24 cm (6 in)",
    heightCm: "10.16 cm (4 in)",
    minKB: 180,
    maxKB: 650,
    dpi: 300,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Canvas Resolution: True 1800 × 1200 px (6×4 inch landscape) or 1200 × 1800 px (4×6 inch portrait) at 300 DPI.",
      "Layouts: 8 Passport Photos (4×2 or 2×4) or 12 Stamp/Mini Photos (4×3).",
      "Optional dashed scissor cut lines & 2px black studio border around each photo."
    ],
    keywords: [
      "passport size photo maker 4x6",
      "8 passport size photo on 4x6 sheet maker",
      "passport size photo 4x6 paper print online free",
      "4x6 photo sheet maker 300 dpi"
    ],
    presets: [
      {
        id: "sheet-4x6-8photo",
        label: "4×6 Sheet — 8 Passport Photos (1800×1200 px, 300 DPI)",
        tab: "printsheet",
        widthPx: 1800,
        heightPx: 1200,
        widthCm: "15.2 cm",
        heightCm: "10.2 cm",
        minKB: 180,
        maxKB: 650,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Standard 4×6 glossy paper print sheet at exact 300 DPI."
      },
      {
        id: "sheet-edit-single",
        label: "Edit Single Photo / Add Name & DOP First",
        tab: "photo",
        widthPx: 413,
        heightPx: 531,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 25,
        maxKB: 120,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Upload and crop your single passport photo in Tab 1 first."
      }
    ],
    rejectionReasons: [
      "Printing 72-DPI blurry web screenshots instead of true 300 DPI 1800×1200 px sheets.",
      "Zero margins causing the lab printer to slice off outer photo edges."
    ],
    howToSteps: [
      {
        name: "Upload & Crop Your Single Photo in Photo Maker",
        text: "Switch to 'Photo Maker' to upload your photo (and optionally add Name & Date)."
      },
      {
        name: "Select 8-Photo or 12-Photo 4×6 Layout",
        text: "Return to '4×6 Print', toggle Scissor Cut Lines, and download the 300 DPI JPG."
      },
      {
        name: "Print on 4×6 Glossy Paper for ₹10",
        text: "Share the downloaded 4×6 sheet to any local photo lab or cyber cafe."
      }
    ],
    faqs: [
      {
        question: "How many passport photos fit on a 4×6 inch sheet?",
        answer:
          "Exactly 8 standard Indian passport size photos (3.5 × 4.5 cm) fit comfortably on one 4×6 inch (10×15 cm) glossy sheet with cut margins, or 12 mini/stamp-size photos."
      }
    ],
    relatedSlugs: [
      "passport-size-photo-maker",
      "passport-photo-chatgpt-prompt",
      "neet-postcard-size-photo-4x6-inch-resizer",
      "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
      "ssc-cgl-photo-resizer-20kb-to-50kb"
    ],
    updatedYear: "2026"
  },

  // 33. Passport Size Photo Maker Prompt for ChatGPT & Gemini AI (High-Converting Funnel!)
  {
    slug: "passport-photo-chatgpt-prompt",
    shortName: "Passport Photo AI Prompts",
    title: "Passport Size Photo Maker Prompt for ChatGPT & Gemini AI (+ Free Tool)",
    metaTitle: "Passport Size Photo Maker Prompt for ChatGPT",
    metaDescription:
      "Copy-paste the 6 best ChatGPT & Gemini AI prompts for Indian passport size photos (white background, formal blazer) — then crop to exact 20–50KB & 4x6 sheet!",
    h1: "Passport Size Photo Maker Prompts for ChatGPT & Gemini AI (+ Exact KB Resizer)",
    subtitle:
      "Copy our tested AI prompts below to dress up your photo in formal attire with a clean background — then drop the AI output right into ExamDoc above for exact 3.5×4.5 cm, 20–50KB & 4×6 print export!",
    conductingBody: "ChatGPT (GPT-4o), Google Gemini & ExamDoc Exact-KB Engine",
    officialPortal: "https://www.examdoc.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 413,
    heightPx: 531,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 50,
    dpi: 300,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Important Govt Exam Warning: AI generators often output 1024×1024 PNGs (1.5 MB) which SSC, UPSC, IBPS & NEET immediately reject. Always run your AI photo through ExamDoc above to convert it to exact 20–50 KB, 200/300 DPI baseline JPG.",
      "Preserve Real Facial Identity: Always instruct ChatGPT/Gemini to 'keep facial features, skin tone, and ears 100% identical to the uploaded reference photo' so biometric verification never fails."
    ],
    keywords: [
      "passport size photo maker prompt for chatgpt",
      "passport photo prompt for gemini ai",
      "ai passport photo maker free",
      "ai passport size photo maker"
    ],
    presets: [
      {
        id: "ai-passport-crop-35x45",
        label: "Crop AI Photo to 3.5×4.5 cm (20–50KB, 300 DPI)",
        tab: "photo",
        widthPx: 413,
        heightPx: 531,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Converts 1.5MB AI PNGs into exact 20–50KB, 300 DPI baseline JPG."
      },
      {
        id: "ai-passport-4x6",
        label: "Arrange AI Photo on 4×6 Print Sheet (8 Copies)",
        tab: "printsheet",
        widthPx: 1800,
        heightPx: 1200,
        widthCm: "15.2 cm",
        heightCm: "10.2 cm",
        minKB: 180,
        maxKB: 650,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Turns your AI photo into a printable 4×6 glossy sheet."
      }
    ],
    promptTemplates: [
      {
        title: "1. Official Indian Govt Exam Photo (White Background + Formal Shirt)",
        useCase: "Best for SSC, UPSC, IBPS, NEET, RRB & PAN Card",
        prompt:
          "Convert this uploaded photo into a realistic Indian passport-size photograph (3.5 x 4.5 cm vertical ratio). Keep my exact facial structure, eyes, nose, skin tone, and both ears 100% unchanged and natural. Replace the background with a clean solid pure white studio background (#FFFFFF). Dress me in a neat light-blue formal collared shirt with a dark navy blazer, straight shoulders facing forward, soft even studio lighting with zero harsh shadows, no glasses glare, sharp DSLR portrait quality."
      },
      {
        title: "2. Female Candidate Formal Passport Photo (White Background)",
        useCase: "Best for Banking, UPSC, NEET & College Applications",
        prompt:
          "Transform the attached portrait into a clean studio passport-size photograph in 3.5 x 4.5 cm portrait proportion. Preserve my exact face, hairstyle, natural skin texture, and visible ears without any beauty smoothing. Change the background to solid pure white (#FFFFFF) with soft balanced front lighting. Dress me in a neat formal pastel kurta or collared shirt with a dark navy formal jacket, neutral polite expression, looking straight at the camera."
      },
      {
        title: "3. Sky-Blue Studio Background (Classic Indian Passport / Visa Style)",
        useCase: "Best for State PSC, Local Forms & Studio Prints",
        prompt:
          "Turn this reference image into an authentic Indian photo-studio passport portrait (3.5 x 4.5 cm). Keep my face 100% identical to the original photo with natural details. Replace the background with a smooth solid light sky-blue studio backdrop (#DCEEFF). Dress me in a crisp white formal shirt and dark tie, straight head posture, centered eyes, even shadow-free lighting."
      },
      {
        title: "4. NEET / UPSC 80% Close-Up Face Framing Prompt",
        useCase: "Strict 75%–80% Face Coverage with Ears Visible",
        prompt:
          "Edit this uploaded photo into an NTA NEET / UPSC compliant close-up passport photograph on a solid pure white background (#FFFFFF). Frame my head and upper shoulders so my face covers 75% to 80% of the vertical frame with both ears clearly visible and zero spectacles glare. Keep my exact real identity, hair, and natural expression unchanged."
      },
      {
        title: "5. Clean Up Dim Indoor Selfie Without Changing Clothes",
        useCase: "Natural Studio Lighting Fix Only",
        prompt:
          "Keep my exact face, identity, and current clothes from the uploaded photo unchanged. Simply straighten my head posture to face forward, remove room clutter and replace the background with a clean pure white studio wall (#FFFFFF), fix uneven yellow indoor lighting into soft white daylight, and enhance crisp focus."
      },
      {
        title: "6. US / Schengen Visa 2×2 Inch Square Studio Photo",
        useCase: "2×2 Inch (51×51 mm) Visa & Passport Seva",
        prompt:
          "Create a 1:1 square (2x2 inch) official passport/visa photograph from my reference photo. Keep my exact natural facial features untouched with neutral closed-mouth expression and eyes open looking straight ahead. Use a solid pure white (#FFFFFF) background with zero background shadows behind the head or ears."
      }
    ],
    rejectionReasons: [
      "Uploading raw 2MB ChatGPT PNG directly to SSC/UPSC/IBPS portals (instant size/format rejection).",
      "Over-edited AI face that does not match your Aadhaar photo during exam-day biometric verification."
    ],
    howToSteps: [
      {
        name: "Copy Any Tested Prompt Below into ChatGPT or Gemini",
        text: "Upload your clear front-facing selfie alongside the prompt to generate a clean studio photo."
      },
      {
        name: "Upload the AI Photo into ExamDoc Above",
        text: "ExamDoc converts the heavy AI PNG into an exact 3.5×4.5 cm, 20–50KB, 200/300 DPI baseline JPG (or adds your Name & Date)."
      },
      {
        name: "Download Single Photo or 8-Copy 4×6 Print Sheet",
        text: "Switch to '4×6 Print' for an 8-photo glossy shop sheet."
      }
    ],
    faqs: [
      {
        question: "Can I use a ChatGPT or Gemini AI-cleaned passport photo for Indian govt exams?",
        answer:
          "You should ONLY use AI to fix the background and formal attire while keeping your actual facial features 100% unchanged. After generating the image, always resize it in ExamDoc to exact 20–50KB and 200/300 DPI baseline JPG."
      }
    ],
    relatedSlugs: [
      "passport-size-photo-maker",
      "passport-size-photo-maker-4x6",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "upsc-photo-with-name-date-maker",
      "neet-ug-photo-resizer-80-percent-face-name-date"
    ],
    updatedYear: "2026"
  },

  // 34. UPPSC OTR & UPSSSC PET Photo & Signature Resize
  {
    slug: "uppsc-upsssc-photo-signature-resize",
    shortName: "UPPSC / UPSSSC Photo & Sign",
    title: "UPPSC OTR & UPSSSC PET Photo (3.5x4.5cm) & Signature Resizer",
    metaTitle: "UPPSC OTR & UPSSSC PET Photo & Sign Resize",
    metaDescription:
      "Resize UPPSC PCS OTR, RO/ARO & UPSSSC PET photo (3.5x4.5cm, 20–50KB) & signature (3.5x1.5cm, 10–30KB) at 200 DPI online free. 100% browser private.",
    h1: "UPPSC OTR & UPSSSC PET Photo & Signature Resizer (200 DPI)",
    subtitle:
      "Configured for uppsc.up.nic.in OTR and upsssc.gov.in PET, Lekhpal & VDO applications. Exact 200 DPI JPGs guaranteed inside portal KB limits.",
    conductingBody: "UPPSC & UPSSSC (Uttar Pradesh)",
    officialPortal: "https://uppsc.up.nic.in",
    category: "State PSC & Police",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 50,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "UPPSC OTR / UPSSSC PET Photo: 3.5 cm × 4.5 cm (275 × 354 px at 200 DPI), 20 KB to 50 KB.",
      "UPPSC / UPSSSC Signature: 3.5 cm × 1.5 cm (275 × 118 px at 200 DPI), 10 KB to 30 KB on pure white paper."
    ],
    keywords: [
      "uppsc otr photo and signature resize",
      "upsssc pet photo and signature resize",
      "uppsc pcs photo size 20kb to 50kb"
    ],
    presets: [
      {
        id: "uppsc-photo",
        label: "UPPSC / UPSSSC Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "3.5×4.5 cm at 200 DPI, 20–50KB."
      },
      {
        id: "uppsc-sign",
        label: "UPPSC / UPSSSC Signature (275×118 px, 10–30KB)",
        tab: "signature",
        widthPx: 275,
        heightPx: 118,
        widthCm: "3.5 cm",
        heightCm: "1.5 cm",
        minKB: 10,
        maxKB: 28,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Pure white background signature, 10–30KB."
      }
    ],
    rejectionReasons: [
      "Gray notebook shadow behind signature on UPSSSC PET form.",
      "Photo size exceeding 50KB."
    ],
    howToSteps: [
      {
        name: "Upload Photo & Download 20–50KB JPG",
        text: "Resize your portrait to exact 3.5×4.5 cm at 200 DPI."
      },
      {
        name: "Switch to Sign & Thumb Tab",
        text: "Whiten your signature and download under 30KB."
      }
    ],
    faqs: [
      {
        question: "UPPSC OTR aur UPSSSC PET me photo aur signature kitne KB ka hona chahiye?",
        answer:
          "UPPSC OTR aur UPSSSC PET me photo 20 KB se 50 KB (3.5×4.5 cm) aur signature 10 KB se 30 KB (3.5×1.5 cm) JPG format me upload hota hai."
      }
    ],
    relatedSlugs: [
      "up-police-photo-signature-resize",
      "bpsc-bihar-police-photo-resize",
      "mppsc-rpsc-photo-signature-resize",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "marksheet-pdf-size-reducer-under-100kb-200kb"
    ],
    updatedYear: "2026"
  },

  // 35. UP Police Constable & SI Photo & Signature Resize
  {
    slug: "up-police-photo-signature-resize",
    shortName: "UP Police Photo & Sign",
    title: "UP Police Constable & SI Photo (20–50KB) & Signature (5–20KB) Resizer",
    metaTitle: "UP Police Constable Photo & Sign Resize (20–50KB)",
    metaDescription:
      "Resize UPPRPB UP Police Constable & SI photo (3.5x4.5cm, 20–50KB) & signature (3.5x1.5cm, 5–20KB) online free. Pure white background & 200 DPI.",
    h1: "UP Police Constable & SI Photo (20–50KB) & Signature (5–20KB) Resizer",
    subtitle:
      "Exact specifications for uppbpb.gov.in UP Police Constable, Sub-Inspector (SI) & Computer Operator applications.",
    conductingBody: "UPPRPB (Uttar Pradesh Police Recruitment Board)",
    officialPortal: "https://uppbpb.gov.in",
    category: "State PSC & Police",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 50,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "UP Police Photo: 3.5 cm × 4.5 cm (275 × 354 px), strictly 20 KB to 50 KB on plain white or light gray background.",
      "UP Police Signature: 3.5 cm × 1.5 cm (275 × 118 px), strictly 5 KB to 20 KB with black ink on white paper."
    ],
    keywords: [
      "up police constable photo and signature size",
      "up police photo resize 20kb to 50kb",
      "up police signature 5kb to 20kb converter"
    ],
    presets: [
      {
        id: "up-police-photo",
        label: "UP Police Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Plain white/light background, both ears visible, 20–50KB."
      },
      {
        id: "up-police-sign",
        label: "UP Police Signature (275×118 px, 5–20KB)",
        tab: "signature",
        widthPx: 275,
        heightPx: 118,
        widthCm: "3.5 cm",
        heightCm: "1.5 cm",
        minKB: 6,
        maxKB: 19,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Black ink on pure white paper, strictly 5–20KB."
      }
    ],
    rejectionReasons: [
      "Dark glasses or cap worn in UP Police photograph.",
      "Signature exceeding 20KB."
    ],
    howToSteps: [
      {
        name: "Resize Photo to 20–50KB",
        text: "Upload photo and brighten background to crisp white."
      },
      {
        name: "Clean Signature Under 20KB",
        text: "Switch to Sign & Thumb tab, choose Pure Black Ink, and download."
      }
    ],
    faqs: [
      {
        question: "UP Police Constable form ke liye signature ka ink color kaunsa hona chahiye?",
        answer:
          "UPPRPB notification ke anusaar white paper par black pen ink se signature karna chahiye (5 KB se 20 KB). ExamDoc me 'Black Ink' toggle se blue/dim sign ko bhi crisp black banaya ja sakta hai."
      }
    ],
    relatedSlugs: [
      "uppsc-upsssc-photo-signature-resize",
      "bpsc-bihar-police-photo-resize",
      "wbp-police-photo-signature-resize",
      "ssc-gd-photo-signature-resize",
      "marksheet-pdf-size-reducer-under-100kb-200kb"
    ],
    updatedYear: "2026"
  },

  // 36. BPSC & Bihar Police Photo & Signature Resize
  {
    slug: "bpsc-bihar-police-photo-resize",
    shortName: "BPSC / Bihar Police",
    title: "BPSC TRE, CCE & Bihar Police Photo (25KB) & Signature (15KB) Resizer",
    metaTitle: "BPSC & Bihar Police Photo & Sign Resize Online",
    metaDescription:
      "Resize BPSC CCE/TRE, BSSC & Bihar Police Constable photo (under 25KB / 20–50KB) and Hindi/English signature (under 15KB, 220x100 px) online free.",
    h1: "BPSC, BSSC & Bihar Police Photo (25KB) & Signature (15KB) Resizer",
    subtitle:
      "Built for bpsc.bih.nic.in, bssc.bihar.gov.in & csbc.bih.nic.in. Handles Bihar's tight 25KB photo and 15KB Hindi/English signature caps without blurring.",
    conductingBody: "BPSC, BSSC & CSBC Bihar Police",
    officialPortal: "https://onlinebpsc.bihar.gov.in",
    category: "State PSC & Police",
    defaultTab: "photo",
    widthPx: 250,
    heightPx: 250,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 12,
    maxKB: 24,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "BPSC / CSBC Photo: 250 × 250 px (or 3.5 × 4.5 cm), strictly under 25 KB (12–24 KB sweet spot).",
      "BPSC / CSBC Hindi & English Signatures: 220 × 100 px, strictly under 15 KB (6–14 KB) on pure white paper."
    ],
    keywords: [
      "bpsc photo and signature resize online",
      "bihar police constable photo signature resize",
      "bssc photo and signature resize",
      "bpsc signature under 15kb 220x100"
    ],
    presets: [
      {
        id: "bpsc-photo-25kb",
        label: "BPSC / Bihar Police Photo (250×250 px, <25KB)",
        tab: "photo",
        widthPx: 250,
        heightPx: 250,
        widthCm: "3.2 cm",
        heightCm: "3.2 cm",
        minKB: 12,
        maxKB: 24,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Strictly under 25KB (12–24KB) for BPSC, BSSC & CSBC Bihar Police."
      },
      {
        id: "bpsc-sign-15kb",
        label: "BPSC / Bihar Police Sign (220×100 px, <15KB)",
        tab: "signature",
        widthPx: 220,
        heightPx: 100,
        widthCm: "3.0 cm",
        heightCm: "1.4 cm",
        minKB: 6,
        maxKB: 14,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Exact 220×100 px, strictly under 15KB for both English and Hindi signatures."
      }
    ],
    rejectionReasons: [
      "Photo weighing 28KB rejected by BPSC/CSBC's strict 25KB cap.",
      "Hindi or English signature exceeding 15KB."
    ],
    howToSteps: [
      {
        name: "Compress Photo Strictly Under 25KB",
        text: "Upload photo; ExamDoc's binary search packs maximum clarity at 18–23KB."
      },
      {
        name: "Prepare Both Hindi & English Signatures Under 15KB",
        text: "Switch to Sign & Thumb tab to whiten and export each signature at 220×100 px (<15KB)."
      }
    ],
    faqs: [
      {
        question: "BPSC aur Bihar Police me Hindi aur English dono signature ka size kitna hota hai?",
        answer:
          "BPSC, BSSC aur Bihar Police me Hindi aur English dono signature 220 × 100 pixels aur 15 KB se kam (pure white background) JPG format me upload karne hote hain."
      }
    ],
    relatedSlugs: [
      "uppsc-upsssc-photo-signature-resize",
      "up-police-photo-signature-resize",
      "wbpsc-wbcs-wb-police-photo-signature-resizer",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "marksheet-pdf-size-reducer-under-100kb-200kb"
    ],
    updatedYear: "2026"
  },

  // 37. WB Police Constable & SI Photo & Signature Resize
  {
    slug: "wbp-police-photo-signature-resize",
    shortName: "WB Police Photo & Sign",
    title: "WB Police (WBP) Constable & SI Photo (10–50KB) & Signature (10–30KB)",
    metaTitle: "WBP Police Constable Photo & Sign Resize",
    metaDescription:
      "Resize West Bengal Police (WBP & Kolkata Police) Constable/SI photo (10–50KB, 3.5x4.5cm) & signature (10–30KB) online free at 200 DPI.",
    h1: "WB Police (WBP & Kolkata Police) Photo (10–50KB) & Signature (10–30KB)",
    subtitle:
      "Tailored for prb.wb.gov.in West Bengal Police Constable, Lady Constable, SI & Kolkata Police recruitment forms.",
    conductingBody: "West Bengal Police Recruitment Board (WBPRB)",
    officialPortal: "https://prb.wb.gov.in",
    category: "State PSC & Police",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 12,
    maxKB: 48,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "WBP Photo: 3.5 cm × 4.5 cm (275 × 354 px at 200 DPI), strictly 10 KB to 50 KB against a clean white background.",
      "WBP Signature: 315 × 157 px (full running signature), strictly 10 KB to 30 KB on pure white paper."
    ],
    keywords: [
      "wbp constable photo signature resize",
      "wb police form photo 10kb to 50kb converter",
      "kolkata police photo and signature resizer"
    ],
    presets: [
      {
        id: "wbp-photo-10-50",
        label: "WBP / KP Photo (275×354 px, 10–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 12,
        maxKB: 48,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Pure white background WBP/KP photo, 10–50KB."
      },
      {
        id: "wbp-sign-10-30",
        label: "WBP / KP Signature (315×157 px, 10–30KB)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "4.0 cm",
        heightCm: "2.0 cm",
        minKB: 12,
        maxKB: 28,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Crisp white paper signature, 10–30KB at 200 DPI."
      }
    ],
    rejectionReasons: [
      "Colored or outdoor background on WBP Constable photo.",
      "Signature under 10KB or cropped tightly with dark shadow."
    ],
    howToSteps: [
      {
        name: "Upload WBP Photo",
        text: "Auto-brighten background to white and download 12–48KB JPG."
      },
      {
        name: "Clean Signature (10–30KB)",
        text: "Use Sign & Thumb tab to export a guaranteed 12–28KB 200 DPI signature."
      }
    ],
    faqs: [
      {
        question: "What is the exact photo and signature size for WB Police & Kolkata Police Constable?",
        answer:
          "WBPRB requires a white-background passport photograph between 10 KB and 50 KB and a full running-hand signature between 10 KB and 30 KB in JPG format."
      }
    ],
    relatedSlugs: [
      "wbpsc-wbcs-wb-police-photo-signature-resizer",
      "ssc-gd-photo-signature-resize",
      "up-police-photo-signature-resize",
      "rrb-ntpc-group-d-photo-resizer-30kb-to-70kb",
      "marksheet-pdf-size-reducer-under-100kb-200kb"
    ],
    updatedYear: "2026"
  },

  // 38. MPPSC, MP Vyapam & RPSC SSO Photo & Signature Resize
  {
    slug: "mppsc-rpsc-photo-signature-resize",
    shortName: "MPPSC / RPSC SSO",
    title: "MPPSC, MPESB & RPSC SSO Photo (20–100KB) & Signature Resizer",
    metaTitle: "MPPSC & RPSC SSO Photo & Signature Resize",
    metaDescription:
      "Resize RPSC SSO Rajasthan (50–100KB photo, 20–50KB signature) & MPPSC / MPESB (20–100KB photo with Name & Date) online free at 200 DPI.",
    h1: "MPPSC, MPESB & RPSC SSO Photo & Signature Resizer (200 DPI)",
    subtitle:
      "One-click presets for Rajasthan SSO OTR (sso.rajasthan.gov.in) and Madhya Pradesh MPPSC / MPESB (esb.mp.gov.in) forms.",
    conductingBody: "RPSC (Rajasthan SSO) & MPPSC / MPESB (MP)",
    officialPortal: "https://sso.rajasthan.gov.in",
    category: "State PSC & Police",
    defaultTab: "photo",
    widthPx: 350,
    heightPx: 450,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 52,
    maxKB: 95,
    dpi: 200,
    requiresNameDop: true,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "RPSC / Rajasthan SSO Photo: 3.5 cm × 4.5 cm (350 × 450 px), strictly 50 KB to 100 KB.",
      "RPSC / Rajasthan SSO Signature: 20 KB to 50 KB in black or blue ink on white paper.",
      "MPPSC / MPESB Photo: 20 KB to 100 KB with Candidate Name & Date of Photo plaque."
    ],
    keywords: [
      "rpsc sso photo and signature resize",
      "mppsc photo signature resize",
      "mp vyapam photo with name and date",
      "rajasthan sso photo 50kb to 100kb"
    ],
    presets: [
      {
        id: "rpsc-sso-photo",
        label: "RPSC SSO Photo (350×450 px, 50–100KB)",
        tab: "photo",
        widthPx: 350,
        heightPx: 450,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 52,
        maxKB: 95,
        dpi: 200,
        requiresNameDop: true,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Strictly 50KB to 100KB for RPSC / RSMSSB Rajasthan SSO OTR."
      },
      {
        id: "rpsc-sso-sign",
        label: "RPSC SSO Signature (315×157 px, 20–50KB)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "4.0 cm",
        heightCm: "2.0 cm",
        minKB: 22,
        maxKB: 48,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Guaranteed 20–50KB pure white background signature."
      }
    ],
    rejectionReasons: [
      "Photo under 50KB rejected by Rajasthan SSO OTR portal.",
      "Signature under 20KB rejected by RPSC/RSMSSB."
    ],
    howToSteps: [
      {
        name: "Resize Photo to 50–100KB",
        text: "Upload photo and optionally toggle Name & Date for MPESB/RPSC."
      },
      {
        name: "Boost Signature into 20–50KB",
        text: "Switch to Sign & Thumb tab for a guaranteed 22–48KB JPG."
      }
    ],
    faqs: [
      {
        question: "Rajasthan SSO OTR photo 50 KB se 100 KB kaise banaye?",
        answer:
          "Normal photo 25–35 KB ki hoti hai jise SSO portal reject kar deta hai. ExamDoc ka RPSC SSO preset file size ko exact 52–95 KB ke beech set karta hai."
      }
    ],
    relatedSlugs: [
      "uppsc-upsssc-photo-signature-resize",
      "bpsc-bihar-police-photo-resize",
      "wbpsc-wbcs-wb-police-photo-signature-resizer",
      "increase-image-kb-online",
      "ssc-cgl-photo-resizer-20kb-to-50kb"
    ],
    updatedYear: "2026"
  },

  // 39. Parivahan Driving Licence (Sarathi) Photo & Signature Resize
  {
    slug: "parivahan-dl-photo-signature-resize",
    shortName: "Parivahan DL Photo & Sign",
    title: "Sarathi Parivahan Driving Licence Photo & Signature Resize (10–20KB)",
    metaTitle: "Parivahan DL Photo & Signature Resize (10–20KB)",
    metaDescription:
      "Resize Sarathi Parivahan Driving Licence (LL/DL) photo (35x45mm, 10–20KB) & signature (10–20KB) at 200 DPI online free. Passes parivahan.gov.in instantly.",
    h1: "Sarathi Parivahan Driving Licence Photo & Signature Resizer (10–20KB)",
    subtitle:
      "Solves Sarathi Parivahan's tight 10KB–20KB photo and signature upload errors for Learner's Licence (LL), Driving Licence (DL) & Renewal.",
    conductingBody: "Ministry of Road Transport & Highways (Sarathi Parivahan)",
    officialPortal: "https://sarathi.parivahan.gov.in",
    category: "Identity & PAN",
    defaultTab: "photo",
    widthPx: 200,
    heightPx: 250,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 10,
    maxKB: 19,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Sarathi Parivahan Photo: 35 mm × 45 mm (200 × 250 px / 420 × 525 px), strictly 10 KB to 20 KB.",
      "Sarathi Parivahan Signature: 256 × 64 px (or 280 × 120 px), strictly 10 KB to 20 KB on pure white background."
    ],
    keywords: [
      "driving licence parivahan photo signature resize",
      "sarathi parivahan photo 10kb to 20kb",
      "sarathi parivahan signature size 10kb to 20kb"
    ],
    presets: [
      {
        id: "parivahan-dl-photo",
        label: "Parivahan DL Photo (200×250 px, 10–20KB)",
        tab: "photo",
        widthPx: 200,
        heightPx: 250,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 10,
        maxKB: 19,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Strictly under 20KB (10–19KB) for sarathi.parivahan.gov.in."
      },
      {
        id: "parivahan-dl-sign",
        label: "Parivahan DL Signature (280×120 px, 10–20KB)",
        tab: "signature",
        widthPx: 280,
        heightPx: 120,
        widthCm: "3.5 cm",
        heightCm: "1.5 cm",
        minKB: 10,
        maxKB: 19,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Pure white signature strictly 10–19KB."
      }
    ],
    rejectionReasons: [
      "Photo weighing 22KB rejected by Sarathi Parivahan's strict 20KB cap.",
      "Signature below 10KB or uploaded with shadows."
    ],
    howToSteps: [
      {
        name: "Compress DL Photo to 10–19KB",
        text: "Upload photo; ExamDoc delivers sharp face detail under 20KB."
      },
      {
        name: "Export DL Signature (10–19KB)",
        text: "Switch to Sign & Thumb tab for a pure white signature guaranteed inside 10–20KB."
      }
    ],
    faqs: [
      {
        question: "Sarathi Parivahan par photo aur signature upload nahi ho raha, kitna KB chahiye?",
        answer:
          "Sarathi Parivahan par Driving Licence ke liye photo aur signature dono 10 KB se 20 KB ke beech aur 200 DPI JPG format me hone chahiye."
      }
    ],
    relatedSlugs: [
      "nsdl-uti-pan-card-photo-213x213-300-dpi-resizer",
      "aadhaar-card-front-back-merge-pdf-under-100kb-300kb",
      "id-card-front-back-scanner-pdf",
      "image-kb-reducer-20kb-50kb",
      "passport-size-photo-maker"
    ],
    updatedYear: "2026"
  },

  // 40. Safe Image KB Booster (Increase Photo/Signature KB Online)
  {
    slug: "increase-image-kb-online",
    shortName: "Image KB Booster (20–50KB)",
    title: "Increase Image Size in KB Online Free (KB Booster to 20KB, 30KB, 50KB)",
    metaTitle: "Increase Image Size in KB Online Free (KB Booster)",
    metaDescription:
      "Increase small photo or signature size from 5KB to 15KB, 30KB, 50KB, or 100KB without stretching pixels or losing quality. Perfect for SSC, RRB & IBPS.",
    h1: "Increase Image Size in KB Online Free — Safe Govt Exam KB Booster",
    subtitle:
      "Fixes 'File size is too small' portal errors! Keeps your exact pixel dimensions and crisp quality while safely boosting lightweight JPGs to 15KB, 30KB, 50KB, or 80KB.",
    conductingBody: "All Indian Recruitment Portals (RRB, SSC, IBPS, UPSC, State PSC)",
    officialPortal: "https://www.examdoc.in",
    category: "Central Govt",
    defaultTab: "signature",
    widthPx: 394,
    heightPx: 157,
    widthCm: "5.0 cm",
    heightCm: "2.0 cm",
    minKB: 32,
    maxKB: 68,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: false,
    format: "JPG",
    guidelines: [
      "Zero Pixel Distortion: Unlike cheap online stretchers, ExamDoc keeps your exact required pixel dimensions (e.g., 140×60 IBPS or 394×157 RRB) untouched.",
      "100% Standards-Compliant: Injects valid JPEG metadata segments before the EOF marker so every government server accepts the boosted file."
    ],
    keywords: [
      "increase image size in kb online",
      "photo kb badhane wala website",
      "increase signature size to 30kb",
      "increase photo size from 10kb to 20kb"
    ],
    presets: [
      {
        id: "boost-10-20kb",
        label: "Boost Signature to 10–20 KB (SSC / IBPS)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "4.0 cm",
        heightCm: "2.0 cm",
        minKB: 12,
        maxKB: 19,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Boosts 4KB–8KB signatures cleanly to ~15KB."
      },
      {
        id: "boost-30-70kb",
        label: "Boost Signature to 30–70 KB (Railway RRB)",
        tab: "signature",
        widthPx: 394,
        heightPx: 157,
        widthCm: "5.0 cm",
        heightCm: "2.0 cm",
        minKB: 35,
        maxKB: 65,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Boosts 8KB–20KB signatures cleanly to ~48KB for RRB."
      },
      {
        id: "boost-photo-20-50kb",
        label: "Boost Photo to 20–50 KB (SSC / IBPS / Police)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 25,
        maxKB: 48,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Boosts lightweight photos safely above 20KB."
      }
    ],
    rejectionReasons: [
      "Trying to increase KB by stretching dimensions to 2000×2000 px (causes portal dimension rejection).",
      "Corrupting the JPEG file by appending random bytes after the end-of-image marker."
    ],
    howToSteps: [
      {
        name: "Select Your Target KB Range (10–20KB, 30–70KB, or 50–100KB)",
        text: "Or open 'Adjust Crop, Zoom & Custom Size' to type any custom Min KB and Max KB."
      },
      {
        name: "Upload & Download Boosted JPG",
        text: "ExamDoc automatically outputs a valid 200/300 DPI JPEG right inside your exact KB window."
      }
    ],
    faqs: [
      {
        question: "Photo ya signature ka KB size kaise badhaye bina quality kharab kiye?",
        answer:
          "Apni image upload karein aur apna target KB preset chunein (jaise 10–20 KB ya 30–70 KB). ExamDoc aapke exact pixels ko preserve rakhte hue file size safely badha deta hai."
      }
    ],
    relatedSlugs: [
      "rrb-ntpc-signature-resize",
      "rrb-group-d-signature-resize",
      "ibps-sbi-photo-resizer-200x230-20kb-50kb",
      "image-kb-reducer-20kb-50kb",
      "ssc-cgl-signature-resize"
    ],
    updatedYear: "2026"
  },

  // 41. Photo Resize 20KB to 50KB Online Free (Sarkari Result Utility)
  {
    slug: "image-kb-reducer-20kb-50kb",
    shortName: "Photo Resize 20–50KB",
    title: "Photo Resize 20KB to 50KB Online Free — MB to KB Converter (200 DPI)",
    metaTitle: "Photo Resize 20KB to 50KB Online Free (200 DPI)",
    metaDescription:
      "Compress any 5MB mobile photo to exact 20KB–50KB (200/300 DPI JPG) in 1 click. Free Sarkari Result style image MB to KB converter — 100% browser private.",
    h1: "Photo Resize 20KB to 50KB Online Free — Instant MB to KB Converter",
    subtitle:
      "Turns heavy 4MB–12MB smartphone photos and WhatsApp WebP files into sharp 20KB–50KB baseline JPEGs accepted by every Indian Sarkari Result exam portal.",
    conductingBody: "All Sarkari Result, Central & State Recruitment Forms",
    officialPortal: "https://www.examdoc.in",
    category: "Central Govt",
    defaultTab: "photo",
    widthPx: 275,
    heightPx: 354,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 20,
    maxKB: 50,
    dpi: 200,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "Exact Binary Search Compression: Lands inside 20 KB – 50 KB at the highest possible visual sharpness.",
      "Converts WhatsApp WebP, PNG, and HEIC directly into universal baseline JPG with 200 or 300 DPI."
    ],
    keywords: [
      "photo resize 20kb to 50kb online free",
      "image mb to kb converter online free",
      "photo size kam kaise kare mobile se",
      "sarkari result photo resizer 20kb to 50kb"
    ],
    presets: [
      {
        id: "generic-photo-20-50",
        label: "Standard Govt Photo (275×354 px, 20–50KB)",
        tab: "photo",
        widthPx: 275,
        heightPx: 354,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 20,
        maxKB: 50,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Universal 3.5×4.5 cm photo compressed to 20–50KB at 200 DPI."
      },
      {
        id: "generic-sign-10-20",
        label: "Standard Govt Signature (315×157 px, 10–20KB)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "4.0 cm",
        heightCm: "2.0 cm",
        minKB: 10,
        maxKB: 20,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Universal white-paper signature, 10–20KB."
      }
    ],
    rejectionReasons: [
      "Blurry low-quality compression from generic sites that shrink dimensions below 100px.",
      "WhatsApp .webp files renamed to .jpg."
    ],
    howToSteps: [
      {
        name: "Upload Any MB Photo from Mobile or PC",
        text: "Select your JPG, PNG, or WhatsApp image."
      },
      {
        name: "Download Crisp 20–50KB JPG",
        text: "Verify the exact KB badge in the live preview and download immediately."
      }
    ],
    faqs: [
      {
        question: "Mobile se photo ka size MB se 20–50 KB kaise kam kare?",
        answer:
          "Apni photo ExamDoc par upload karein; automatic binary compression aapki 5 MB photo ko crystal-clear 25–45 KB JPG me badal deta hai."
      }
    ],
    relatedSlugs: [
      "increase-image-kb-online",
      "ssc-cgl-photo-resizer-20kb-to-50kb",
      "passport-size-photo-maker",
      "marksheet-pdf-size-reducer-under-100kb-200kb",
      "parivahan-dl-photo-signature-resize"
    ],
    updatedYear: "2026"
  },

  // 42. CUET, GATE, UGC NET & CTET Photo & Signature Resize
  {
    slug: "cuet-gate-ctet-photo-signature-resize",
    shortName: "CUET / GATE / CTET / NET",
    title: "CUET UG/PG, GATE, UGC NET & CTET Photo & Signature Resizer (2026)",
    metaTitle: "CUET, GATE, UGC NET & CTET Photo & Sign Resize",
    metaDescription:
      "Resize NTA CUET, UGC NET (10–200KB photo, 4–30KB sign), CBSE CTET (10–100KB photo, 3–30KB sign) & GATE (5–200KB) online free at 300 DPI.",
    h1: "CUET, GATE, UGC NET & CTET Photo & Signature Resizer (2026)",
    subtitle:
      "Pre-configured for cuet.nta.nic.in, ugcnet.nta.ac.in, ctet.nic.in & GOAPS GATE portals with 80% face framing and pure white signatures.",
    conductingBody: "NTA (CUET / UGC NET), CBSE (CTET) & IITs (GATE)",
    officialPortal: "https://exams.nta.ac.in",
    category: "Medical & Engineering",
    defaultTab: "photo",
    widthPx: 413,
    heightPx: 531,
    widthCm: "3.5 cm",
    heightCm: "4.5 cm",
    minKB: 15,
    maxKB: 95,
    dpi: 300,
    requiresNameDop: false,
    requiresFaceOval: true,
    format: "JPG",
    guidelines: [
      "CUET / UGC NET Photo: 10 KB to 200 KB (3.5 × 4.5 cm, 80% face coverage); Signature: 4 KB to 30 KB.",
      "CBSE CTET Photo: 10 KB to 100 KB (3.5 × 4.5 cm); Signature: 3 KB to 30 KB (3.5 × 1.5 cm).",
      "GATE GOAPS Photo: 480 × 640 px (3.5 × 4.5 cm), 5 KB to 200 KB; Signature: 160 × 560 px, 5 KB to 150 KB."
    ],
    keywords: [
      "cuet ug photo resize 10kb to 200kb",
      "gate photo and signature resizer 2026",
      "ugc net photo and signature resize online",
      "ctet photo and signature resize 10kb to 100kb"
    ],
    presets: [
      {
        id: "ctet-cuet-photo",
        label: "CUET / CTET / NET Photo (413×531 px, 15–95KB)",
        tab: "photo",
        widthPx: 413,
        heightPx: 531,
        widthCm: "3.5 cm",
        heightCm: "4.5 cm",
        minKB: 15,
        maxKB: 95,
        dpi: 300,
        requiresNameDop: false,
        requiresFaceOval: true,
        format: "JPG",
        notes: "Works cleanly across CUET (10–200KB), CTET (10–100KB), UGC NET & GATE."
      },
      {
        id: "ctet-cuet-sign",
        label: "CUET / CTET / NET Signature (315×157 px, 6–28KB)",
        tab: "signature",
        widthPx: 315,
        heightPx: 157,
        widthCm: "3.5 cm",
        heightCm: "1.5 cm",
        minKB: 6,
        maxKB: 28,
        dpi: 200,
        requiresNameDop: false,
        requiresFaceOval: false,
        format: "JPG",
        notes: "Pure white paper running-hand signature inside 4–30KB."
      }
    ],
    rejectionReasons: [
      "Face coverage below 80% or mask/sunglasses worn on NTA portals.",
      "Signature exceeding 30KB on CTET or CUET."
    ],
    howToSteps: [
      {
        name: "Resize Photo with 80% Face Guide",
        text: "Align your head inside the green oval on a white background."
      },
      {
        name: "Export Signature Under 30KB",
        text: "Use Sign & Thumb tab to whiten paper and download your 6–28KB JPG."
      }
    ],
    faqs: [
      {
        question: "What is the CBSE CTET photo and signature size in KB?",
        answer:
          "CBSE CTET requires a 3.5 × 4.5 cm photograph between 10 KB and 100 KB and a 3.5 × 1.5 cm signature between 3 KB and 30 KB in JPG format."
      }
    ],
    relatedSlugs: [
      "neet-ug-photo-resizer-80-percent-face-name-date",
      "jee-main-cuet-india-post-gds-photo-signature-resizer",
      "upsc-photo-with-name-date-maker",
      "marksheet-pdf-size-reducer-under-100kb-200kb",
      "passport-size-photo-maker"
    ],
    updatedYear: "2026"
  }
];
