'use client';

import { useState } from 'react';
import Image from 'next/image';
import { heritageRegions } from '@/data/heritageData';
import { Reveal } from '../motion/Reveal';

export function Heritage() {
  const [activeRegion, setActiveRegion] = useState(0);

  return (
    <section className="w-full bg-savora-brown text-savora-ivory py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden relative border-t border-savora-gold/15">
      {/* Background Image with Atmospheric Overlay */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <Image
          src="/images/heritage.png"
          alt="Indonesian Archipelago Heritage"
          fill
          sizes="100vw"
          className="object-cover object-center filter grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-savora-brown via-savora-brown/90 to-savora-brown" />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Reveal direction="up">
            <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-4">
              FROM THE ARCHIPELAGO
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory mb-6">
              Flavors Without Borders.
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="font-sans text-sm sm:text-base text-savora-beige/80 leading-relaxed uppercase tracking-wider">
              Indonesia&apos;s culinary identity is shaped by thousands of islands, countless
              ingredients, and generations of knowledge.
            </p>
          </Reveal>
        </div>

        {/* Region Selector Tabs (Desktop + Mobile) */}
        <Reveal direction="up" delay={0.3}>
          <div className="flex gap-4 sm:gap-8 border-b border-savora-gold/20 pb-4 mb-12 overflow-x-auto scrollbar-none">
            {heritageRegions.map((region, idx) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(idx)}
                className={`font-serif text-xl sm:text-3xl font-light tracking-wider transition-all duration-300 whitespace-nowrap pb-2 relative ${
                  activeRegion === idx
                    ? 'text-savora-gold font-normal'
                    : 'text-savora-ivory/40 hover:text-savora-ivory'
                }`}
              >
                <span>{region.region}</span>
                {activeRegion === idx && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-savora-gold" />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Active Region Immersive Display */}
        <div className="min-h-[260px] sm:min-h-[300px]">
          {heritageRegions.map((item, idx) => {
            if (idx !== activeRegion) return null;
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fade-in"
              >
                {/* Number & Tag */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-sans text-xs tracking-[0.25em] text-savora-gold uppercase font-medium">
                      0{idx + 1} / 05
                    </span>
                    <div className="w-8 h-[1px] bg-savora-gold/40" />
                    <span className="text-[10px] font-sans tracking-[0.2em] text-savora-beige/60 uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-4xl sm:text-6xl font-light text-savora-ivory uppercase tracking-widest">
                    {item.region}
                  </h3>
                </div>

                {/* Description & Narrative */}
                <div className="lg:col-span-8 border-l border-savora-gold/30 pl-6 sm:pl-10 py-4">
                  <p className="font-serif text-2xl sm:text-4xl text-savora-beige/95 font-light italic leading-relaxed mb-6">
                    &ldquo;{item.description}&rdquo;
                  </p>
                  <p className="text-xs font-sans tracking-widest text-savora-gold/80 uppercase">
                    HERITAGE ARCHIPELAGO INSPIRATION · SAVORA KITCHEN
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Horizontal Mobile Touch Swipe Indicator */}
        <div className="mt-12 pt-8 border-t border-savora-gold/15 flex items-center justify-between">
          <button
            onClick={() => setActiveRegion((prev) => (prev > 0 ? prev - 1 : heritageRegions.length - 1))}
            className="text-xs font-sans tracking-widest text-savora-gold hover:text-savora-ivory uppercase transition-colors"
          >
            ← PREVIOUS REGION
          </button>
          <span className="text-[10px] font-sans tracking-widest text-savora-beige/50 uppercase">
            EXPLORE ARCHIPELAGO
          </span>
          <button
            onClick={() => setActiveRegion((prev) => (prev < heritageRegions.length - 1 ? prev + 1 : 0))}
            className="text-xs font-sans tracking-widest text-savora-gold hover:text-savora-ivory uppercase transition-colors"
          >
            NEXT REGION →
          </button>
        </div>
      </div>
    </section>
  );
}
