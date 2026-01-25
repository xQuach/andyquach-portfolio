"use client";

import AnimatedSection from "./AnimatedSection";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-white" aria-labelledby="education-heading">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 id="education-heading" className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center text-darkBrown">
            Education & Volunteering
          </h2>
        </AnimatedSection>

        <div className="space-y-8">
          {/* Education */}
          <AnimatedSection delay={100}>
            <article className="bg-cream rounded-lg p-8 border border-warmGray/10 hover:shadow-md hover:border-terracotta/20 transition-all duration-300">
              <h3 className="text-2xl font-serif font-bold text-darkBrown mb-3">
                University of Cambridge
              </h3>
              <p className="text-lg text-warmGray mb-2">
                BA Economics, First Class Honours
              </p>
              <p className="text-warmGray/80">
                <time>2014 – 2017</time> | King's College Scholar (top 10%)
              </p>
            </article>
          </AnimatedSection>

          {/* Volunteering */}
          <AnimatedSection delay={200}>
            <article className="bg-cream rounded-lg p-8 border border-warmGray/10 hover:shadow-md hover:border-terracotta/20 transition-all duration-300">
              <h3 className="text-xl font-semibold text-darkBrown mb-3">
                Volunteering
              </h3>
              <p className="text-warmGray mb-2">
                <strong className="text-darkBrown">Governor, Bishop Vesey's Grammar School</strong>
              </p>
              <p className="text-warmGray/80">
                Supporting strategic planning for top 1% UK state school
              </p>
            </article>
          </AnimatedSection>

          {/* Interests */}
          <AnimatedSection delay={300}>
            <article className="bg-cream rounded-lg p-8 border border-warmGray/10 hover:shadow-md hover:border-terracotta/20 transition-all duration-300">
              <h3 className="text-xl font-semibold text-darkBrown mb-3">
                Interests
              </h3>
              <p className="text-warmGray">
                Endurance sport (Hyrox/running), travel, languages (Vietnamese)
              </p>
            </article>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
