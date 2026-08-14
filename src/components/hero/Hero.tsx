'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Image scale animation
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08 },
          { scale: 1.0, duration: 2.2, ease: 'power2.out' }
        );
      }

      // Text reveal animation
      if (textRef.current) {
        const elements = textRef.current.children;
        gsap.fromTo(
          elements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.18,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-svh flex items-center justify-center overflow-hidden bg-savora-brown text-savora-ivory pt-24 pb-16"
    >
      {/* Background Image with Dark Vignette Overlay */}
      <div ref={imageRef} className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="SAVORA Modern Indonesian Fine Dining Atmosphere"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-savora-brown via-savora-brown/40 to-savora-brown/70" />
      </div>

      {/* Hero Content Overlay */}
      <div
        ref={textRef}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center my-auto"
      >
        <span className="text-[11px] sm:text-xs font-sans tracking-[0.35em] text-savora-gold uppercase mb-4 sm:mb-6">
          MODERN INDONESIAN DINING
        </span>

        <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl font-light tracking-[0.25em] text-savora-ivory uppercase mb-4 sm:mb-6">
          SAVORA
        </h1>

        <p className="font-serif text-2xl sm:text-4xl md:text-5xl font-light italic text-savora-beige/90 mb-4 sm:mb-6">
          Indonesia, Reimagined.
        </p>

        <p className="max-w-xl text-xs sm:text-sm font-sans tracking-widest text-savora-ivory/80 uppercase mb-8 sm:mb-12 leading-relaxed">
          A contemporary expression of Indonesia&apos;s rich culinary heritage.
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <a
            href="#reservation"
            data-cursor="RESERVE"
            className="w-full sm:w-auto px-8 py-4 text-xs font-sans tracking-[0.2em] font-medium uppercase bg-savora-gold text-savora-brown hover:bg-savora-beige transition-colors rounded-sm text-center shadow-lg"
          >
            RESERVE A TABLE
          </a>
          <a
            href="#menu"
            data-cursor="EXPLORE"
            className="w-full sm:w-auto px-8 py-4 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-ivory border border-savora-ivory/30 hover:border-savora-gold hover:text-savora-gold transition-colors rounded-sm text-center"
          >
            DISCOVER THE TABLE
          </a>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-sans tracking-[0.25em] text-savora-gold uppercase">
          SCROLL
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-savora-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}
