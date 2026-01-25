"use client";

import AnimatedSection from "./AnimatedSection";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-cream" aria-labelledby="contact-heading">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedSection>
          <h2 id="contact-heading" className="text-4xl md:text-5xl font-serif font-bold mb-8 text-darkBrown">
            Get in Touch
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <p className="text-lg md:text-xl text-warmGray mb-6 leading-relaxed max-w-3xl mx-auto">
            Open to opportunities in commercial leadership at high-growth FinTech and
            crypto/stablecoin leadership roles at banks and payments companies.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150}>
          <p className="text-lg text-warmGray mb-12">
            Relocating to Singapore in 2026 (PEP approved).
          </p>
        </AnimatedSection>

        {/* Contact Links */}
        <AnimatedSection delay={200}>
          <div className="flex flex-wrap gap-4 justify-center mb-12" role="group" aria-label="Contact methods">
            <a
              href="mailto:andy@andyquach.com"
              className="px-8 py-3 bg-terracotta text-cream rounded-lg font-medium hover:bg-terracotta/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 shadow-md"
              aria-label="Send email to andy@andyquach.com"
            >
              andy@andyquach.com
            </a>
            <a
              href="https://www.linkedin.com/in/andyquach"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-terracotta text-terracotta rounded-lg font-medium hover:bg-terracotta hover:text-cream hover:-translate-y-0.5 transition-all duration-300"
              aria-label="Visit Andy Quach's LinkedIn profile (opens in new tab)"
            >
              LinkedIn
            </a>
            <a
              href="http://www.andyquach.com/photography"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-warmGray text-warmGray rounded-lg font-medium hover:bg-warmGray hover:text-cream hover:-translate-y-0.5 transition-all duration-300"
              aria-label="View photography portfolio (opens in new tab)"
            >
              Photography Portfolio
            </a>
          </div>
        </AnimatedSection>

        {/* Footer */}
        <AnimatedSection delay={250}>
          <footer className="pt-12 border-t border-warmGray/20">
            <p className="text-warmGray/60 text-sm">
              © {new Date().getFullYear()} Andy Quach. All rights reserved.
            </p>
          </footer>
        </AnimatedSection>
      </div>
    </section>
  );
}
