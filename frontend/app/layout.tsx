import type { Metadata } from "next";
import { Google_Sans, Google_Sans_Code } from "next/font/google";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const googleSansCode = Google_Sans_Code({
  variable: "--font-google-sans-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "CarbonTensor | Scalable AWD Methane Avoidance & Payout Layer",
  description:
    "Aggregating Nigerian rice cooperatives to verify AWD water cycles, package registry-ready MRV evidence, and disburse carbon dividends to smallholders.",
  keywords: [
    "CarbonTensor",
    "AWD",
    "Methane Avoidance",
    "Carbon MRV",
    "Rice Farming",
    "Nigeria",
    "Climate Finance",
  ],
  openGraph: {
    title: "CarbonTensor — AWD Methane Avoidance Layer",
    description:
      "Supply-side data and payout infrastructure for Nigerian rice cooperatives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${googleSansCode.variable} h-full antialiased scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-brand-muted selection:text-brand">
        {children}
      </body>
    </html>
  );
}
