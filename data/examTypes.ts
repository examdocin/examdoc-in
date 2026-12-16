export type ToolTabId =
  | "photo"
  | "signature"
  | "pdf"
  | "scanner"
  | "webcam"
  | "printsheet";

export interface DocumentPreset {
  id: string;
  label: string;
  tab: ToolTabId;
  widthPx: number;
  heightPx: number;
  widthCm: string;
  heightCm: string;
  minKB: number;
  maxKB: number;
  dpi: 200 | 300 | 600;
  requiresNameDop: boolean;
  requiresFaceOval: boolean;
  format: "JPG" | "PDF";
  notes: string;
}

export interface ExamFAQ {
  question: string;
  answer: string;
}

export interface ExamHowToStep {
  name: string;
  text: string;
}

export interface ExamPromptTemplate {
  title: string;
  useCase: string;
  prompt: string;
}

export interface ExamGuideSection {
  heading: string;
  paragraphs: string[];
}

export interface ExamPreset {
  slug: string;
  shortName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  conductingBody: string;
  officialPortal: string;
  category:
    | "Central Govt"
    | "Banking & Insurance"
    | "Medical & Engineering"
    | "Identity & PAN"
    | "Railways & Post"
    | "State PSC & Police"
    | "PDF & Marksheet";
  defaultTab: ToolTabId;
  widthPx: number;
  heightPx: number;
  widthCm: string;
  heightCm: string;
  minKB: number;
  maxKB: number;
  dpi: 200 | 300 | 600;
  requiresNameDop: boolean;
  requiresFaceOval: boolean;
  format: "JPG" | "PDF";
  guidelines: string[];
  keywords: string[];
  presets: DocumentPreset[];
  declarationText?: string;
  rejectionReasons: string[];
  howToSteps: ExamHowToStep[];
  faqs: ExamFAQ[];
  deepGuideSections?: ExamGuideSection[];
  promptTemplates?: ExamPromptTemplate[];
  relatedSlugs?: string[];
  updatedYear: string;
}

export type ExamSpec = ExamPreset;

export interface ExamToolMeta {
  slug: string;
  shortName: string;
  title: string;
  conductingBody: string;
  category: ExamPreset["category"];
  defaultTab: ToolTabId;
  widthPx: number;
  heightPx: number;
  minKB: number;
  maxKB: number;
  dpi: 200 | 300 | 600;
  format: "JPG" | "PDF";
  presets: DocumentPreset[];
  keywords: string[];
}
