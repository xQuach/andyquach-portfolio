import type { Metadata } from "next";
import "./globals.css";
import Masthead from "@/components/Masthead";
import Colophon from "@/components/Colophon";
import ChartTooltip from "@/components/ChartTooltip";
import { site } from "@/content/site";

const description = site.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Andy Quach",
    template: "%s · Andy Quach",
  },
  description,
  keywords: ["Andy Quach", "Airwallex", "financial markets", "FX", "financial platform", "stablecoins", "payments", "crypto", "Kraken", "YouLend", "Singapore"],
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
  dateModified: site.updated,
  mainEntity: {
    "@type": "Person",
    name: "Andy Quach",
    url: "https://andyquach.com",
    image: "https://andyquach.com/andy.jpg",
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.company.name, url: site.company.url },
    description,
    sameAs: [site.links.linkedin, site.links.x],
    alumniOf: [
      { "@type": "Organization", name: "Kraken", url: "https://www.kraken.com" },
      { "@type": "Organization", name: "YouLend", url: "https://www.youlend.com" },
      { "@type": "Organization", name: "Oliver Wyman", url: "https://www.oliverwyman.com" },
    ],
    knowsAbout: [
      "Financial markets",
      "FX",
      "Stablecoins",
      "Crypto",
      "Payments",
      "Embedded finance",
      "Cross-border payments",
      "Go-to-market strategy",
      "Market entry",
      "Pricing strategy",
    ],
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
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
