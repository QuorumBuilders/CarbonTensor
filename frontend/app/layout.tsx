import type { Metadata } from "next";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500&family=Google+Sans+Code:wght@400;500&display=swap";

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
      className="h-full antialiased scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-brand-muted selection:text-brand">
        {children}
      </body>
    </html>
  );
}
