import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andy Quach | UK COO @ Kraken | Commercial & Product Leader",
  description: "Commercial operator with 8+ years scaling FinTech and crypto businesses, specializing in P&L growth, 0→1 product development, and regulated operations.",
  keywords: ["Andy Quach", "Kraken", "FinTech", "Commercial Strategy", "Product Leader", "Crypto", "COO"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
