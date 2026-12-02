import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2864E8"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.examdoc.in"),
  applicationName: "ExamDoc",
  title: {
    default: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner",
    template: "%s | ExamDoc"
  },
  description:
    "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload.",
  keywords: [
    "examdoc",
    "ssc signature resize 6cm x 2cm",
    "ssc photo maker 20kb to 50kb",
    "rrb signature resize 30kb to 70kb",
    "upsc photo resize 75% face with name and date",
    "doc scanner online for pc and mobile",
    "passport size photo maker 4x6",
    "marksheet pdf size reducer under 100kb",
    "aadhaar front back merge pdf under 100kb"
  ],
  alternates: {
    canonical: "https://www.examdoc.in/"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.examdoc.in/",
    siteName: "ExamDoc",
    title: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner",
    description:
      "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload."
  },
  twitter: {
    card: "summary_large_image",
    title: "ExamDoc — Free Govt Exam Photo, Signature & Doc Scanner",
    description:
      "Resize SSC, RRB, UPSC, IBPS, NEET & PAN photos, signatures & marksheet PDFs to exact KB & DPI in your browser. 100% free, private, zero upload."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} overflow-x-hidden`}>
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-[#F5F7FA] text-[#0F172A] overflow-x-hidden antialiased`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-RYET9N3JF1" />
    </html>
  );
}
