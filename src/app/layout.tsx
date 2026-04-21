import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mehta & Associates | Chartered Accountants",
  description:
    "Mehta & Associates – A premier Chartered Accountancy firm offering audit, tax, GST, company law, and financial advisory services across India.",
  keywords: "CA firm, chartered accountant, audit, GST, income tax, company law, India",
  openGraph: {
    title: "Mehta & Associates | Chartered Accountants",
    description: "Trusted CA firm for audit, tax, GST, and compliance services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
