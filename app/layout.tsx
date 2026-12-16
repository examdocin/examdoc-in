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
  appleWebApp: {
    capable: true,
    title: "ExamDoc",
    statusBarStyle: "default"
  },
  title: {
    default: "ExamDoc — Free PDF Resizer, Doc Scan, SSC Photo & Sign Resizer",
    template: "%s | ExamDoc"
  },
  description:
    "Free 100% private PDF resizer (<100KB), merge & split PDF, online doc scanner, SSC photo resizer (20–50KB) & signature resizer (10–20KB) in your browser.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ExamDoc"
  },
  twitter: {
    card: "summary_large_image"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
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
