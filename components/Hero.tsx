"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-20 pt-28"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image */}
        <div
          className={`mb-8 transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-terracotta/20 shadow-lg">
            <Image
              src="/headshot.png"
              alt="Professional headshot of Andy Quach"
              width={160}
              height={160}
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Name */}
        <h1
          id="hero-heading"
          className={`text-5xl md:text-6xl font-serif font-bold mb-6 text-darkBrown transition-all duration-700 delay-100 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Andy Quach
        </h1>

        {/* Title */}
        <h2
          className={`text-2xl md:text-3xl font-serif text-warmGray mb-8 transition-all duration-700 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          UK Chief Operating Officer @ Kraken
        </h2>

        <p
          className={`text-xl md:text-2xl text-warmGray mb-4 transition-all duration-700 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Commercial & Product Leader | FinTech & Crypto
        </p>

        {/* Tagline */}
        <p
          className={`text-lg md:text-xl text-warmGray/80 max-w-3xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-[400ms] ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Commercial operator with 8+ years scaling FinTech and crypto businesses,
          specializing in P&L growth, 0→1 product development, and regulated operations.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-wrap gap-4 justify-center transition-all duration-700 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          role="group"
          aria-label="Quick actions"
        >
          <a
            href="#contact"
            className="px-8 py-3 bg-terracotta text-cream rounded-lg font-medium hover:bg-terracotta/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 shadow-md"
          >
            Get in Touch
          </a>
          <a
            href="https://www.linkedin.com/in/andyquach"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-terracotta text-terracotta rounded-lg font-medium hover:bg-terracotta hover:text-cream hover:-translate-y-0.5 transition-all duration-300"
            aria-label="Visit LinkedIn profile (opens in new tab)"
          >
            LinkedIn
          </a>
          <a
            href="mailto:andy@andyquach.com"
            className="px-8 py-3 border-2 border-warmGray text-warmGray rounded-lg font-medium hover:bg-warmGray hover:text-cream hover:-translate-y-0.5 transition-all duration-300"
            aria-label="Send email"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
