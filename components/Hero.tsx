"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const socialLinks = [
  {
    href: "mailto:andy@andyquach.com",
    label: "Email",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/andyquach",
    label: "LinkedIn",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    href: "https://x.com/AndyWQuach",
    label: "Twitter / X",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com/andywquach/",
    label: "Instagram",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
];

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 py-20 pt-28 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background ambient glows */}
      <div className="ambient-glow bg-accent top-1/4 -left-48" />
      <div className="ambient-glow bg-cyan top-1/3 -right-48" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Profile Image */}
        <div
          className={`mb-8 transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="relative w-40 h-40 mx-auto group">
            <div className="absolute -inset-1 bg-gradient-accent rounded-full opacity-50 group-hover:opacity-75 blur-sm transition-opacity duration-500" />
            <div className="relative w-40 h-40 rounded-full overflow-hidden ring-2 ring-white/10">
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
        </div>

        {/* Name */}
        <h1
          id="hero-heading"
          className={`text-5xl md:text-7xl font-bold mb-6 tracking-tight transition-all duration-700 delay-100 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="text-slate-100">Andy </span>
          <span className="gradient-text">Quach</span>
        </h1>

        {/* Title */}
        <h2
          className={`text-2xl md:text-3xl font-light text-slate-300 mb-8 transition-all duration-700 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          UK Chief Operating Officer @ Kraken
        </h2>

        {/* Tags */}
        <div
          className={`flex flex-wrap gap-3 justify-center mb-8 transition-all duration-700 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {["Commercial Strategy", "Product Leadership", "FinTech", "Crypto"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-sm font-medium rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Tagline */}
        <p
          className={`text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-[400ms] ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Commercial operator with 8+ years scaling FinTech and crypto businesses,
          specializing in P&L growth, 0→1 product development, and regulated operations.
        </p>

        {/* Social Links */}
        <div
          className={`flex flex-wrap gap-3 justify-center transition-all duration-700 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          role="group"
          aria-label="Social links"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="p-3 rounded-full border border-white/[0.08] text-slate-400 hover:text-white hover:border-accent/50 hover:bg-accent/10 hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
