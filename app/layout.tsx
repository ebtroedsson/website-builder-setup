import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "FactorNexa — Get Paid in 24 Hours, Not 60 Days",
  description:
    "FactorNexa turns your unpaid invoices into same-day working capital. No debt, no credit check on you, no monthly minimums. Apply in 5 minutes and get funded within 24 hours.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased text-ink">{children}</body>
    </html>
  );
}
