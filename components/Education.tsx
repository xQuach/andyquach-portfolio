"use client";

import AnimatedSection from "./AnimatedSection";

export default function Education() {
  return (
    <section id="education" className="section-padding relative" aria-labelledby="education-heading">
      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection>
          <h2 id="education-heading" className="text-4xl md:text-5xl font-bold mb-4 text-center tracking-tight">
            <span className="gradient-text">Education & More</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-accent mx-auto rounded-full mb-16" />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Education */}
          <AnimatedSection delay={100}>
            <article className="glass-card glass-card-hover p-8 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10 text-accent-light">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">
                  University of Cambridge
                </h3>
              </div>
              <p className="text-lg text-slate-300 mb-2">
                BA Economics, First Class Honours
              </p>
              <p className="text-slate-400">
                <time>2014 – 2017</time> &middot; King&apos;s College Scholar (top 10%)
              </p>
            </article>
          </AnimatedSection>

          {/* Volunteering */}
          <AnimatedSection delay={200}>
            <article className="glass-card glass-card-hover p-8 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan/10 text-cyan-light">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Volunteering
                </h3>
              </div>
              <p className="text-slate-300 mb-2">
                <strong className="text-white font-semibold">Governor, Bishop Vesey&apos;s Grammar School</strong>
              </p>
              <p className="text-slate-400">
                Supporting strategic planning for top 1% UK state school
              </p>
            </article>
          </AnimatedSection>

          {/* Interests - spans full width */}
          <AnimatedSection delay={300} className="md:col-span-2">
            <article className="glass-card glass-card-hover p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10 text-accent-light">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Interests
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {["Endurance Sport (Hyrox/Running)", "Travel", "Languages (Vietnamese)"].map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:border-accent/30 hover:bg-accent/5 transition-all duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </article>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
