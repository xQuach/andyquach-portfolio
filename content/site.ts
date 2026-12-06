/**
 * Every fact on the site lives here. Pages, the Person schema, the sitemap
 * and /llms.txt are all built from this file, so a job or city change is an
 * edit in one place.
 *
 * When you change anything below, bump `updated` to today's date. A weekly
 * GitHub check (scripts/check-freshness.mjs) fails once `updated` is more than
 * 120 days old, which is the prompt to look at the Now list again.
 */

export const site = {
  /** ISO date this file was last reviewed. Drives the Now stamp and sitemap. */
  updated: "2026-12-06",

  name: "Andy Quach",
  url: "https://andyquach.com",

  role: "Stablecoins product lead",
  company: { name: "Airwallex", url: "https://www.airwallex.com" },
  location: { city: "Singapore", country: "SG" },

  /** Small caps line under the name. */
  focus: "Stablecoins, payments and crypto",
  /** The one sentence under the name. */
  headline:
    "I lead the stablecoins product at Airwallex. Before that I ran the UK for Kraken and Europe for YouLend.",
  /** Meta description, social cards, schema and llms.txt. */
  description:
    "Andy Quach leads the stablecoins product at Airwallex in Singapore. Previously UK COO at Kraken, GM Europe at YouLend, and Oliver Wyman.",

  links: {
    booking: "https://cal.com/andy-quach/30min",
    linkedin: "https://www.linkedin.com/in/awquach/",
    x: "https://x.com/AndyWQuach",
    substack: "https://andyquach.substack.com",
  },

  /** Three short lines on what is true right now. Dated by `updated`. */
  now: [
    "Building stablecoin products at Airwallex.",
    "Settling into Singapore after moving from London in September 2026.",
    "Training for Hyrox, and running or cycling most mornings.",
  ],

  /** Cards in "Selected work" on the home page, newest first. */
  work: [
    {
      org: "Airwallex",
      years: "2026 – now",
      title: "Stablecoins",
      text: "Leading the stablecoins product in Singapore.",
      href: "https://www.airwallex.com",
    },
    {
      org: "Kraken",
      years: "2024 – 2026",
      title: "Krak and Kraken UK",
      text: "Ran the UK. Krak into 160+ markets, an FCA e-money licence, and GBP Bitcoin share up from 13% to 19%.",
      href: "/work",
    },
    {
      org: "YouLend",
      years: "Until 2024",
      title: "Scaling Europe",
      text: "Ran Europe. Won Amazon, Stripe and Booking.com, and grew revenue past 100% year on year.",
      href: "/work",
    },
  ],

  earlier: { org: "Oliver Wyman", url: "https://www.oliverwyman.com", text: "diligence and value creation for private equity" },

  personal: [
    {
      label: "Endurance",
      text: "Hyrox, running, and cycling. I train most mornings, and I’m more consistent about it than I am about almost anything else.",
    },
    {
      label: "Governance",
      text: "School governor on a full governing board, as link governor for special educational needs and university destinations.",
    },
    {
      label: "Community",
      text: "Chair of trustees at a London charity supporting the Vietnamese community.",
    },
  ],

  /** Plain-language facts for /llms.txt. Each one should trace to a public source. */
  facts: [
    "Leads the stablecoins product at Airwallex, based in Singapore (since 2026)",
    "Ran the UK for Kraken, owning the P&L and the payments strategy under it",
    "Launched Krak, a peer-to-peer payments app, into 160+ markets, reaching 150,000 users in six months",
    "Kraken's share of GBP-denominated Bitcoin volume against Coinbase rose from ~13% (late 2024) to ~19% (mid-2026), per Bitcoinity",
    "Kraken was authorised as an Electronic Money Institution by the FCA in March 2025",
    "Ran Europe for YouLend, growing revenue past 100% year on year and winning Amazon, Stripe and Booking.com",
    "YouLend group revenue: £67.6m (FY23), £119.0m (FY24), £171.5m (FY25), per audited accounts at Companies House (12576377)",
    "School governor at Bishop Vesey's Grammar School, link governor for SEND and university destinations",
    "Chair of trustees, Vietnamese Family Partnership (registered charity 1183593)",
  ],
};

export function formatMonthYear(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
