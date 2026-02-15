import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Direct Title Loans | Fast Cash Using Your Car Title",
    template: "%s | Direct Title Loans",
  },
  description:
    "Get fast cash with Direct Title Loans. Use your car title as collateral and keep driving. Same-day approval available in California, Texas, and Washington.",
  keywords: [
    "title loans",
    "car title loans",
    "auto title loans",
    "fast cash",
    "same day loans",
    "California title loans",
    "Texas title loans",
    "Washington title loans",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Direct Title Loans",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
