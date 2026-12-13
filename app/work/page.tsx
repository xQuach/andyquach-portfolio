import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import Story from "@/components/Story";
import PressCard from "@/components/PressCard";
import Figure from "@/components/Figure";
import Figs from "@/components/Figs";
import GbpShareChart from "@/components/charts/GbpShareChart";
import FundedAccountsChart from "@/components/charts/FundedAccountsChart";
import YouLendRevenueChart from "@/components/charts/YouLendRevenueChart";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A few things I've built: Krak, Kraken UK, and scaling YouLend across Europe — with the press and public data behind each.",
  alternates: { canonical: "/work" },
};

const BOOKING = "https://cal.com/andy-quach/30min";

export default function WorkPage() {
  return (
    <>
      <div className="shell page-head">
        <h1>Work</h1>
        <p>A few things I built before joining Airwallex, and what it actually took to get them to hold up.</p>
        <div className="actions" style={{ marginTop: "1.5rem" }}>
          <a className="pill" href={site.links.cv} download="Andy Quach CV.pdf">
            Download CV
          </a>
        </div>
      </div>

      <div className="shell">
        <div className="projects">
          <Story
            name="Krak"
            org="Kraken · 2024–2026"
            lede="A peer-to-peer payments app built inside a crypto exchange, launched into more than 160 countries and past 150,000 users in its first six months."
          >
            <h3>The bet</h3>
            <p>
              Exchanges make money when people trade. Krak was a bet that they should also make money when people
              simply move money, and that a crypto exchange was better placed to do cross-border payments cheaply than
              the banks and remittance firms already doing it badly.
            </p>

            <h3>What it took</h3>
            <p>
              The hard part was never the app. It was deciding which markets to treat as real on day one, what the
              funding and payout paths looked like in each, and which compliance obligations had to be solved before
              launch rather than after. I owned the operational side of that launch and the commercial case underneath
              it.
            </p>

            <h3>What followed</h3>
            <p>
              Krak became the spine of a broader consumer push. A Mastercard debit card followed for UK and European
              customers, then a metal version, moving the product from transfers into everyday spending. Over the same
              period Kraken’s funded accounts grew 49% year on year to 5.2 million, and platform assets 89% to $59.3bn.
            </p>

            <Figure caption="Kraken funded accounts at period end. Source: Kraken quarterly and full-year reporting. Group-wide, not Krak alone.">
              <FundedAccountsChart />
            </Figure>

            <PressCard
              href="https://cryptonews.com/news/kraken-launches-peer-to-peer-crypto-payments-app/"
              outlet="Cryptonews"
              logo="/press/cryptonews.svg"
              headline="Kraken Launches Peer-to-Peer Crypto Payments App"
            />
            <PressCard
              href="https://www.fstech.co.uk/fst/Kraken_Launches_Crypto_Debit_Card_For_UK_and_European_Customers.php"
              outlet="FStech"
              logo="/press/fstech.png"
              headline="Kraken launches crypto debit card for UK and European customers"
            />

            <Figs items={["160+ countries", "150k users in 6 months", "300+ assets"]} />
          </Story>

          <Story
            name="Building Kraken UK"
            org="Kraken · 2024–2026"
            lede="Doubling UK revenue, winning an FCA e-money licence, and roughly doubling Kraken’s share of sterling Bitcoin volume against Coinbase."
          >
            <h3>The market</h3>
            <p>
              FCA research puts crypto ownership at over seven million UK adults, around 12% of the adult population,
              with both awareness and average holdings rising. The UK is not an emerging market for this any more. It is
              a competitive one, and the constraint is regulatory permission rather than demand.
            </p>

            <h3>What we built</h3>
            <ul>
              <li>
                Authorisation as an Electronic Money Institution by the FCA in March 2025, allowing Kraken to issue
                e-money and settle deposits and withdrawals faster.
              </li>
              <li>Sterling payment rails that clear properly with British banks, rather than being tolerated by them.</li>
              <li>
                A UK offering spanning more than 300 crypto assets, with pricing and onboarding rebuilt around UK
                customers.
              </li>
            </ul>

            <h3>Where it landed</h3>
            <p>
              On public exchange data, Kraken’s share of GBP-denominated Bitcoin volume measured against Coinbase moved
              from roughly 13% in late 2024 to roughly 19% in mid-2026. Sterling is a market Kraken has been in since
              listing the first major BTC/GBP pair in 2014, so the share was hard-won rather than new.
            </p>

            <Figure caption="Kraken share of GBP-denominated Bitcoin volume, measured against Coinbase. Monthly, Aug 2024 to Jul 2026. Source: Bitcoinity. The break spans months where Coinbase volume was not reported.">
              <GbpShareChart />
            </Figure>

            <PressCard
              href="https://thefintechtimes.com/kraken-secures-emi-licence-from-fca-with-the-uk-on-the-brink-of-mass-crypto-adoption/"
              outlet="The Fintech Times"
              logo="/press/fintechtimes.jpg"
              headline="Kraken Secures EMI Licence From FCA, With the UK ‘on the Brink of Mass Crypto Adoption’"
            />

            <Figs items={["FCA EMI, Mar 2025", "GBP BTC share 13% → 19%", "$200M+ P&L", "$20M+ uplift"]} />
          </Story>

          <Story
            name="Scaling YouLend across Europe"
            org="YouLend · 2021–2024"
            lede="Winning Amazon, Stripe, and Booking.com, and building the European commercial engine behind a business that has now funded over 370,000 companies."
          >
            <h3>The problem</h3>
            <p>
              Small businesses on large platforms are creditworthy in ways banks cannot see. They have years of
              transaction history sitting with the platform, and no way to turn it into working capital. Embedded
              lending closes that gap, but only if the platform trusts you enough to put you in front of its merchants.
            </p>

            <h3>What we did</h3>
            <p>
              Platforms of that size do not buy a lending product, they buy an operating commitment. Winning them meant
              building the integration and servicing story first and the commercial terms second, then holding the
              operating cadence with Product and Credit Risk that kept volume flowing after signature. Amazon launched a
              Flexible Financing Line with YouLend for UK sellers, integrated directly into Seller Central.
            </p>
            <p>
              I ran Europe through that period, built the cross-functional Growth team and the performance framework
              that came with it, which surfaced more than £10M in commercial and operational improvement.
            </p>

            <h3>Where it landed</h3>
            <p>
              Revenue grew past 100% year on year during my time, and the partnerships I closed grew to more than 40% of
              company revenue on a 100% RFP win rate. YouLend has since been named to CNBC’s World’s Top Fintech
              Companies list two years running.
            </p>

            <Figure caption="YouLend Limited consolidated revenue, years ended 31 March. Source: audited group accounts filed at Companies House (no. 12576377). FY25 falls after my departure.">
              <YouLendRevenueChart />
            </Figure>

            <PressCard
              href="https://www.aboutamazon.co.uk/news/small-businesses/amazon-launches-flexible-financing-for-small-and-medium-sized-businesses"
              outlet="Amazon"
              logo="/press/amazon.svg"
              headline="Amazon launches flexible financing for small and medium-sized businesses"
            />
            <PressCard
              href="https://ffnews.com/newsarticle/funding/youlend-reaches-370000-businesses-funded-delivering-profitable-growth-built-to-last/"
              outlet="FF News"
              logo="/press/ffnews.webp"
              headline="YouLend Reaches 370,000 Businesses Funded, Delivering Profitable Growth Built to Last"
            />

            <Figs items={["100%+ YoY growth", "100% RFP win rate", "40%+ of revenue", "£10M+ surfaced"]} />
          </Story>
        </div>
      </div>

      <div className="shell band" style={{ paddingTop: "2.5rem" }}>
        <div className="actions">
          <Link className="pill" href="/">
            ← Back
          </Link>
          <a className="pill pill-solid" href={BOOKING} target="_blank" rel="noopener">
            Book a call
          </a>
        </div>
      </div>
    </>
  );
}
