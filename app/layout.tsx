import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andy Quach | UK COO @ Kraken | Commercial & Product Leader",
  description: "Commercial operator with 8+ years scaling FinTech and crypto businesses, specializing in P&L growth, 0→1 product development, and regulated operations.",
  keywords: ["Andy Quach", "Kraken", "FinTech", "Commercial Strategy", "Product Leader", "Crypto", "COO"],
  authors: [{ name: "Andy Quach" }],
  openGraph: {
    title: "Andy Quach | UK COO @ Kraken",
    description: "Commercial operator with 8+ years scaling FinTech and crypto businesses, specializing in P&L growth, 0→1 product development, and regulated operations.",
    type: "website",
    locale: "en_GB",
    siteName: "Andy Quach Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andy Quach | UK COO @ Kraken",
    description: "Commercial operator with 8+ years scaling FinTech and crypto businesses.",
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
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-dark text-slate-100">{children}</body>
    </html>
  );
}
