"use client";

import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section id="about" className="section-padding relative" aria-labelledby="about-heading">
      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection>
          <h2 id="about-heading" className="text-4xl md:text-5xl font-bold mb-4 text-center tracking-tight">
            <span className="gradient-text">About</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-accent mx-auto rounded-full mb-16" />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="glass-card p-8 md:p-10 space-y-6 text-lg leading-relaxed text-slate-300">
            <p>
              I&apos;m a commercial and product leader with deep experience building FinTech and crypto businesses.
            </p>

            <p>
              Currently <strong className="text-white font-semibold">UK Chief Operating Officer at Kraken</strong>, where I lead commercial strategy, regulatory licensing, and product operations. Recent work includes:
            </p>

            <ul className="space-y-3 ml-2" role="list">
              {[
                "Drove double-digit revenue growth and significant market share expansion in competitive UK market",
                "Built and launched Krak (crypto neo-bank) across 160+ markets",
                "Led stablecoin localization programme across 5+ currencies",
                "Leading UK crypto licensing preparation (Sept 2026 gateway)",
              ].map((item, i) => (
                <li key={i} className="flex items-start group">
                  <span className="mt-2 mr-3 w-1.5 h-1.5 rounded-full bg-accent shrink-0 group-hover:shadow-glow transition-shadow" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p>
              Before Kraken, I scaled <strong className="text-white font-semibold">YouLend</strong> (embedded lending) to 100%+ YoY growth and closed partnerships with Amazon, Stripe, and Booking.com. Started my career at <strong className="text-white font-semibold">Oliver Wyman</strong> leading commercial strategy for FinTech, payments, and insurance businesses.
            </p>

            <div className="pt-6 border-t border-white/[0.06]">
              <p>
                <strong className="text-white font-semibold">Background:</strong>{" "}
                <span className="text-slate-400">First Class Economics, University of Cambridge (King&apos;s College Scholar, top 10%)</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
