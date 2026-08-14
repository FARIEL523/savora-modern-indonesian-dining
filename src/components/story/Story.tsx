'use client';

import Image from 'next/image';
import { Reveal } from '../motion/Reveal';

export function Story() {
  return (
    <section id="story" className="w-full bg-savora-ivory text-savora-brown py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden border-t border-savora-brown/10">
      <div className="max-w-[1440px] mx-auto">
        {/* Eyebrow */}
        <Reveal direction="up">
          <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-6">
            OUR STORY
          </span>
        </Reveal>

        {/* Magazine Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content - Left 6 Columns */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <Reveal direction="up" delay={0.1}>
              <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-brown leading-[1.1] mb-8">
                Rooted in Heritage. <br />
                <span className="italic font-normal text-savora-gold">Created for Today.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <blockquote className="font-serif text-xl sm:text-2xl text-savora-brown/90 italic border-l-2 border-savora-gold pl-6 py-2 mb-8 bg-savora-beige/20 rounded-r-sm">
                &ldquo;The future of Indonesian cuisine begins with knowing where it came from.&rdquo;
              </blockquote>
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <div className="space-y-6 text-sm sm:text-base font-sans text-savora-brown/80 leading-relaxed mb-8">
                <p>
                  SAVORA was born from a simple belief: Indonesian cuisine has endless stories still
                  waiting to be told.
                </p>
                <p>
                  From the spice routes of Sumatra to the coastal kitchens of Java and beyond, our
                  culinary identity is shaped by the ingredients, techniques, and traditions that
                  define the archipelago.
                </p>
                <p className="font-medium text-savora-brown italic">
                  We do not seek to recreate the past. We seek to understand it, respect it, and
                  carry it forward.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.4}>
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-sans tracking-[0.25em] text-savora-gold uppercase font-medium">
                  THE SAVORA JOURNEY
                </span>
                <div className="w-16 h-[1px] bg-savora-gold/40" />
              </div>
            </Reveal>
          </div>

          {/* Editorial Photography - Right 6 Columns */}
          <div className="lg:col-span-6 relative">
            <Reveal direction="up" delay={0.2}>
              <div
                data-cursor="DISCOVER"
                className="relative w-full aspect-[4/5] overflow-hidden rounded-sm shadow-2xl group border border-savora-gold/20"
              >
                <Image
                  src="/images/chef.png"
                  alt="SAVORA Kitchen Craftsmanship & Preparation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-savora-brown/15 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
