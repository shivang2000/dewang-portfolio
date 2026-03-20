import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dewang Chheda | Finance Business Partner",
  description:
    "Finance Business Partner with 8+ years of experience in FP&A, audit & assurance, and business partnering. Currently at Tarz (Chalhoub Group).",
  keywords: [
    "Finance Business Partner",
    "FP&A",
    "Dewang Chheda",
    "Financial Analysis",
    "ERP Implementation",
    "Audit & Assurance",
  ],
  authors: [{ name: "Dewang Chheda" }],
  openGraph: {
    title: "Dewang Chheda | Finance Business Partner",
    description:
      "Strategic finance professional with expertise in FP&A, audit, and business partnering.",
    siteName: "Dewang Chheda Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
