import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const elevanceSans = localFont({
  src: [
    { path: "./fonts/ElevanceSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ElevanceSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ElevanceSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-elevance",
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "BITS Knowledge Base",
  description: "Platform guides, flows, standards and templates for the BITS Automation Portal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${elevanceSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
