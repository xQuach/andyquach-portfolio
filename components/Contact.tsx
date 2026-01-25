export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-cream">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-darkBrown">
          Get in Touch
        </h2>

        <p className="text-lg md:text-xl text-warmGray mb-6 leading-relaxed max-w-3xl mx-auto">
          Open to opportunities in commercial leadership at high-growth FinTech and
          crypto/stablecoin leadership roles at banks and payments companies.
        </p>

        <p className="text-lg text-warmGray mb-12">
          Relocating to Singapore in 2026 (PEP approved).
        </p>

        {/* Contact Links */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a
            href="mailto:andy@andyquach.com"
            className="px-8 py-3 bg-terracotta text-cream rounded-lg font-medium hover:bg-terracotta/90 transition-colors shadow-md"
          >
            andy@andyquach.com
          </a>
          <a
            href="https://www.linkedin.com/in/andyquach"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-terracotta text-terracotta rounded-lg font-medium hover:bg-terracotta/5 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="http://www.andyquach.com/photography"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-warmGray text-warmGray rounded-lg font-medium hover:bg-warmGray/5 transition-colors"
          >
            Photography Portfolio
          </a>
        </div>

        {/* Footer */}
        <div className="pt-12 border-t border-warmGray/20">
          <p className="text-warmGray/60 text-sm">
            © {new Date().getFullYear()} Andy Quach. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
