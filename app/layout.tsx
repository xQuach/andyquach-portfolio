import type { Metadata } from "next";
import "./globals.css";
import Masthead from "@/components/Masthead";
import Colophon from "@/components/Colophon";
import ChartTooltip from "@/components/ChartTooltip";

const description =
  "Andy Quach is a commercial and product leader in crypto and payments. UK COO at Kraken, previously GM Europe at YouLend and Oliver Wyman.";

export const metadata: Metadata = {
  metadataBase: new URL("https://andyquach.com"),
  title: {
    default: "Andy Quach",
    template: "%s · Andy Quach",
  },
  description,
  keywords: ["Andy Quach", "Kraken", "YouLend", "crypto", "stablecoins", "payments", "commercial strategy"],
  authors: [{ name: "Andy Quach" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Andy Quach",
    description,
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Andy Quach",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andy Quach",
    description,
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: new Date().toISOString().slice(0, 10),
  mainEntity: {
    "@type": "Person",
    name: "Andy Quach",
    url: "https://andyquach.com",
    image: "https://andyquach.com/andy.jpg",
    jobTitle: "Commercial and Product Leader",
    description,
    sameAs: ["https://www.linkedin.com/in/awquach/", "https://x.com/AndyWQuach"],
    worksFor: { "@type": "Organization", name: "Kraken", url: "https://www.kraken.com" },
    alumniOf: [
      { "@type": "Organization", name: "YouLend", url: "https://www.youlend.com" },
      { "@type": "Organization", name: "Oliver Wyman", url: "https://www.oliverwyman.com" },
    ],
    knowsAbout: [
      "Crypto",
      "Stablecoins",
      "Payments",
      "Embedded finance",
      "Cross-border payments",
      "Go-to-market strategy",
      "Market entry",
      "Pricing strategy",
    ],
    address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Masthead />
        <main id="main">{children}</main>
        <Colophon />
        <ChartTooltip />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
