"use client";

import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    company: "Kraken Digital Asset Exchange",
    role: "UK Chief Operating Officer & Head of Commercial Strategy",
    period: "Mar 2024 – Present",
    location: "London, UK",
    current: true,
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
    current: false,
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
    current: false,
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
    <section id="experience" className="section-padding relative" aria-labelledby="experience-heading">
      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatedSection>
          <h2 id="experience-heading" className="text-4xl md:text-5xl font-bold mb-4 text-center tracking-tight">
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-accent mx-auto rounded-full mb-20" />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline vertical line */}
          <div className="timeline-line hidden md:block" />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <AnimatedSection key={index} delay={index * 150}>
                <div className="relative md:pl-14">
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-[14px] top-8">
                    <div className={`timeline-dot ${exp.current ? "shadow-glow" : ""}`} />
                  </div>

                  <article className="glass-card glass-card-hover p-8">
                    {/* Header */}
                    <header className="mb-6">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-3 py-0.5 text-xs font-semibold rounded-full bg-accent/20 text-accent-light border border-accent/30">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
                        <p className="font-medium text-slate-300">{exp.company}</p>
                        <span className="text-white/20" aria-hidden="true">|</span>
                        <p><time>{exp.period}</time></p>
                        <span className="text-white/20" aria-hidden="true">|</span>
                        <p>{exp.location}</p>
                      </div>
                    </header>

                    {/* Achievements */}
                    <ul className="space-y-3" role="list" aria-label={`Achievements at ${exp.company}`}>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start text-slate-300 group">
                          <span className="mt-2 mr-3 w-1.5 h-1.5 rounded-full bg-cyan shrink-0 group-hover:shadow-glow-cyan transition-shadow" aria-hidden="true" />
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
