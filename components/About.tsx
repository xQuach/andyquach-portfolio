"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white" aria-labelledby="about-heading">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 id="about-heading" className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center text-darkBrown">
            About
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="space-y-6 text-lg leading-relaxed text-warmGray">
            <p>
              I'm a commercial and product leader with deep experience building FinTech and crypto businesses.
            </p>

            <p>
              Currently <strong className="text-darkBrown">UK Chief Operating Officer at Kraken</strong>, where I lead commercial strategy, regulatory licensing, and product operations. Recent work includes:
            </p>

            <ul className="space-y-3 ml-6" role="list">
              <li className="flex items-start">
                <span className="text-terracotta mr-3 mt-1" aria-hidden="true">•</span>
                <span>Drove double-digit revenue growth and significant market share expansion in competitive UK market</span>
              </li>
              <li className="flex items-start">
                <span className="text-terracotta mr-3 mt-1" aria-hidden="true">•</span>
                <span>Built and launched Krak (crypto neo-bank) across 160+ markets</span>
              </li>
              <li className="flex items-start">
                <span className="text-terracotta mr-3 mt-1" aria-hidden="true">•</span>
                <span>Led stablecoin localization programme across 5+ currencies</span>
              </li>
              <li className="flex items-start">
                <span className="text-terracotta mr-3 mt-1" aria-hidden="true">•</span>
                <span>Leading UK crypto licensing preparation (Sept 2026 gateway)</span>
              </li>
            </ul>

            <p>
              Before Kraken, I scaled <strong className="text-darkBrown">YouLend</strong> (embedded lending) to 100%+ YoY growth and closed partnerships with Amazon, Stripe, and Booking.com. Started my career at <strong className="text-darkBrown">Oliver Wyman</strong> leading commercial strategy for FinTech, payments, and insurance businesses.
            </p>

            <p className="pt-4 border-t border-warmGray/20">
              <strong className="text-darkBrown">Background:</strong> First Class Economics, University of Cambridge (King's College Scholar, top 10%)
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
