'use client';

import { useState } from 'react';
import Image from 'next/image';
import { experienceCategories } from '@/data/experienceData';
import { Reveal } from '../motion/Reveal';

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  const activeExp = experienceCategories[activeTab];

  return (
    <section id="experience" className="w-full bg-savora-brown text-savora-ivory py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 border-b border-savora-gold/15 pb-12">
          <div>
            <Reveal direction="up">
              <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-4">
                THE EXPERIENCE
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory">
                An Evening to Remember.
              </h2>
            </Reveal>
          </div>

          {/* Experience Selectors */}
          <Reveal direction="up" delay={0.2} className="flex gap-4">
            {experienceCategories.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(idx)}
                aria-label={`Select experience ${cat.title}`}
                className={`px-5 py-2.5 text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded-sm ${
                  activeTab === idx
                    ? 'bg-savora-gold text-savora-brown font-medium'
                    : 'text-savora-beige/60 border border-savora-gold/20 hover:border-savora-gold/50 hover:text-savora-ivory'
                }`}
              >
                {cat.number}
              </button>
            ))}
          </Reveal>
        </div>

        {/* Featured Interactive Experience Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Main Image Viewport */}
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={0.1}>
              <div
                data-cursor="DISCOVER"
                className="relative w-full aspect-[16/10] overflow-hidden rounded-sm shadow-2xl border border-savora-gold/20 group"
              >
                <Image
                  key={activeExp.id}
                  src={activeExp.image}
                  alt={activeExp.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-savora-brown/70 via-transparent to-transparent" />
                <div className="absolute top-6 right-6 bg-savora-brown/80 backdrop-blur-md px-4 py-1.5 border border-savora-gold/30 rounded-sm">
                  <span className="text-[10px] font-sans tracking-[0.2em] text-savora-gold uppercase">
                    {activeExp.number} / 03
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Description & Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <Reveal direction="up" delay={0.2}>
              <span className="font-sans text-xs text-savora-gold tracking-[0.25em] uppercase block mb-3">
                EXPERIENCE {activeExp.number}
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <h3 className="font-serif text-4xl sm:text-6xl font-light text-savora-ivory mb-6">
                {activeExp.title}
              </h3>
            </Reveal>

            <Reveal direction="up" delay={0.4}>
              <p className="font-sans text-sm sm:text-base text-savora-beige/80 leading-relaxed mb-8">
                {activeExp.description}
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.5}>
              <a
                href="#reservation"
                data-cursor="RESERVE"
                className="inline-flex items-center gap-3 px-8 py-4 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-brown bg-savora-gold hover:bg-savora-beige transition-colors rounded-sm shadow-md self-start"
              >
                <span>{activeExp.ctaText}</span>
                <span>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
