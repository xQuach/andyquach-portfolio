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
    "Ran the Singapore Half Marathon in December, and training most mornings.",
  ],

  /** Hero portrait. A real photo, not stock. */
  portrait: { src: "/photos/sf-twin-peaks.jpg", alt: "Andy smiling above San Francisco at Twin Peaks", w: 1200, h: 1500 },

  /** Numbers strip under the hero. Each one must trace to a public source or to `facts`. */
  stats: [
    { value: "160+", label: "Markets Krak launched into" },
    { value: "150k", label: "Krak users in six months" },
    { value: "13→19%", label: "Kraken share of GBP Bitcoin volume vs Coinbase" },
    { value: "100%+", label: "YouLend revenue growth, year on year" },
  ],

  /**
   * Cards in "Selected work" on the home page, newest first. Each card links
   * out to coverage. Add LinkedIn posts to `links` as { label: "LinkedIn post", href }.
   */
  work: [
    {
      org: "Airwallex",
      years: "2026 – now",
      title: "Stablecoins",
      text: "Leading the stablecoins product in Singapore, as Airwallex builds stablecoin rails into its global accounts and payouts.",
      stat: { value: "Now", label: "Stablecoin rails for global accounts" },
      links: [
        {
          label: "Why Airwallex is building for stablecoins now",
          source: "Airwallex blog",
          href: "https://www.airwallex.com/global/blog/why-airwallex-customers-didnt-need-stablecoins-and-why-were-building-for-them-now",
        },
      ],
    },
    {
      org: "Kraken",
      years: "2024 – 2026",
      title: "Krak and Kraken UK",
      text: "COO for the UK. Launched Krak into 160+ markets, won an FCA e-money licence, and took GBP Bitcoin share from 13% to 19%.",
      stat: { value: "160+", label: "Markets Krak launched into" },
      links: [
        { label: "The full story", source: "andyquach.com", href: "/work" },
        {
          label: "Kraken launches peer-to-peer crypto payments app",
          source: "Cryptonews",
          href: "https://cryptonews.com/news/kraken-launches-peer-to-peer-crypto-payments-app/",
        },
        {
          label: "Kraken secures EMI licence from the FCA",
          source: "The Fintech Times",
          href: "https://thefintechtimes.com/kraken-secures-emi-licence-from-fca-with-the-uk-on-the-brink-of-mass-crypto-adoption/",
        },
      ],
    },
    {
      org: "YouLend",
      years: "Until 2024",
      title: "Scaling Europe",
      text: "GM Europe and Head of Commercial. Won Amazon, Stripe and Booking.com, and grew revenue past 100% year on year.",
      stat: { value: "100%+", label: "Revenue growth, year on year" },
      links: [
        { label: "The full story", source: "andyquach.com", href: "/work" },
        {
          label: "Amazon launches flexible financing with YouLend",
          source: "Amazon",
          href: "https://www.aboutamazon.co.uk/news/small-businesses/amazon-launches-flexible-financing-for-small-and-medium-sized-businesses",
        },
        {
          label: "YouLend and Plaid lift SME approval rates to 90%",
          source: "FF News",
          href: "https://ffnews.com/news/youlend-and-plaid-partnership-boosts-sme-financing-approval-rates-to-90-across-europe",
        },
      ],
    },
  ],

  earlier: { org: "Oliver Wyman", url: "https://www.oliverwyman.com", text: "diligence and value creation for private equity" },

  /** "In the news" strip on the home page, newest first. */
  press: [
    {
      outlet: "FX News Group",
      logo: null as string | null,
      date: "2026-07-29",
      headline: "Exclusive: Kraken UK COO Andy Quach departs",
      href: "https://fxnewsgroup.com/forex-news/executives/exclusive-kraken-uk-coo-andy-quach-departs/",
    },
    {
      outlet: "The Fintech Times",
      logo: "/press/fintechtimes.jpg",
      date: null,
      headline: "Kraken secures EMI licence from the FCA",
      href: "https://thefintechtimes.com/kraken-secures-emi-licence-from-fca-with-the-uk-on-the-brink-of-mass-crypto-adoption/",
    },
    {
      outlet: "FStech",
      logo: "/press/fstech.png",
      date: null as string | null,
      headline: "Kraken launches crypto debit card for UK and European customers",
      href: "https://www.fstech.co.uk/fst/Kraken_Launches_Crypto_Debit_Card_For_UK_and_European_Customers.php",
    },
    {
      outlet: "FF News",
      logo: "/press/ffnews.webp",
      date: "2023-11-16",
      headline: "YouLend and Plaid partnership boosts SME financing approval rates to 90%",
      href: "https://ffnews.com/news/youlend-and-plaid-partnership-boosts-sme-financing-approval-rates-to-90-across-europe",
    },
  ],

  /** Photos for the /personal page. Files live in public/photos. Aim for variety: one per event. */
  photos: [
    { src: "/photos/big-sur.jpg", alt: "Andy on a rock above the Big Sur coastline", caption: "Big Sur, California", w: 1600, h: 1067 },
    { src: "/photos/golden-gate.jpg", alt: "Andy on the Golden Gate Bridge with San Francisco behind", caption: "Golden Gate Bridge", w: 1600, h: 1067 },
    { src: "/photos/hyrox-london-finish.jpg", alt: "Andy in front of a 1:27:19 finish time at Hyrox London", caption: "Hyrox London, 1:27:19", w: 1066, h: 1600 },
  ],

  personal: [
    {
      label: "Endurance",
      text: "Hyrox, running, and cycling. I train most mornings, and I’m more consistent about it than I am about almost anything else.",
    },
    {
      label: "Racing",
      text: "Hyrox London in 1:27:19, and the Singapore Half Marathon in December 2026.",
    },
  ],

  /** Plain-language facts for /llms.txt. Each one should trace to a public source. */
  facts: [
    "Leads the stablecoins product at Airwallex, based in Singapore (since 2026)",
    "UK COO at Kraken until July 2026, after joining in 2024 as Head of Commercial Strategy UK",
    "Ran the UK for Kraken, owning the P&L and the payments strategy under it",
    "Launched Krak, a peer-to-peer payments app, into 160+ markets, reaching 150,000 users in six months",
    "Kraken's share of GBP-denominated Bitcoin volume against Coinbase rose from ~13% (late 2024) to ~19% (mid-2026), per Bitcoinity",
    "Kraken was authorised as an Electronic Money Institution by the FCA in March 2025",
    "Ran Europe for YouLend, growing revenue past 100% year on year and winning Amazon, Stripe and Booking.com",
    "YouLend group revenue: £67.6m (FY23), £119.0m (FY24), £171.5m (FY25), per audited accounts at Companies House (12576377)",
    "Finished Hyrox London in 1:27:19",
  ],
};

export function formatMonthYear(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
