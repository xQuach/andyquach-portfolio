"use client";

import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    company: "Kraken Digital Asset Exchange",
    role: "UK Chief Operating Officer & Head of Commercial Strategy",
    period: "Mar 2024 – Present",
    location: "London, UK",
    achievements: [
      "P&L ownership ($200M+ revenue) with $20M+ uplift through pricing & product optimization",
      "Built and launched Krak neo-bank across 160+ markets, scaling to 150k users in 6 months",
      "Led stablecoin localization programme covering 5+ currencies with auto-conversion, yield, and trading pairs",
      "Leading UK crypto licensing preparation and operational infrastructure implementation",
    ],
  },
  {
    company: "YouLend",
    role: "Head of Commercial // General Manager, Europe",
    period: "Dec 2021 – Feb 2024",
    location: "London, UK",
    achievements: [
      "100%+ YoY revenue growth and 60% EBITDA increase through partner expansion and unit economics improvement",
      "Closed tier-1 partnerships: Amazon, Stripe, Booking.com (100% RFP win rate, grew to 40%+ of revenue)",
      "Built cross-functional Growth team establishing operating cadence with Product & Credit Risk",
      "Developed performance framework surfacing £10M+ in pricing and operational improvements",
    ],
  },
  {
    company: "Oliver Wyman",
    role: "Manager",
    period: "Oct 2017 – Nov 2021",
    location: "London, UK",
    achievements: [
      "Led commercial turnaround for PE-backed insurer (£20M impact, built 8-person team)",
      "Increased EBITDA margins by 15% for global car rental platform through new revenue strategy",
      "Developed commercial strategy for PE-owned FinTech platform (£50M opportunities identified)",
      "Led 10+ commercial due diligences for PE and strategic investors in FinTech/payments",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-cream" aria-labelledby="experience-heading">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <h2 id="experience-heading" className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center text-darkBrown">
            Experience
          </h2>
        </AnimatedSection>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <article
                className="bg-white rounded-lg p-8 shadow-sm border border-warmGray/10 hover:shadow-lg hover:border-terracotta/20 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Header */}
                <header className="mb-6">
                  <h3 className="text-2xl font-serif font-bold text-darkBrown mb-2">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-warmGray">
                    <p className="font-medium">{exp.company}</p>
                    <span className="text-warmGray/40" aria-hidden="true">|</span>
                    <p><time>{exp.period}</time></p>
                    <span className="text-warmGray/40" aria-hidden="true">|</span>
                    <p>{exp.location}</p>
                  </div>
                </header>

                {/* Achievements */}
                <ul className="space-y-3" role="list" aria-label={`Achievements at ${exp.company}`}>
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start text-warmGray">
                      <span className="text-terracotta mr-3 mt-1" aria-hidden="true">•</span>
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
