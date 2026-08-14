'use client';

import Image from 'next/image';
import { Reveal } from '../motion/Reveal';

export function ChefStory() {
  return (
    <section className="w-full bg-savora-brown text-savora-ivory py-24 md:py-32 px-6 sm:px-10 md:px-16 overflow-hidden relative">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photography Left */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <Reveal direction="up" delay={0.1}>
              <div
                data-cursor="VIEW"
                className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-sm shadow-2xl border border-savora-gold/20 group"
              >
                <Image
                  src="/images/chefs-table.png"
                  alt="Precision and Craft in SAVORA Kitchen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-savora-brown/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
            </Reveal>
          </div>

          {/* Text Content Right */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <Reveal direction="up">
              <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-4">
                THE KITCHEN
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory mb-8">
                Crafted With Intention.
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="space-y-6 text-sm sm:text-base font-sans text-savora-beige/85 leading-relaxed mb-8">
                <p>
                  Our kitchen works at the intersection of tradition and contemporary technique.
                </p>
                <p>
                  Local ingredients are treated with precision, familiar flavors are refined rather
                  than erased, and every plate is designed to reveal something unexpected.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <div className="p-6 bg-savora-olive/60 border-l-2 border-savora-gold rounded-r-sm">
                <p className="font-serif text-xl sm:text-2xl text-savora-gold italic">
                  &ldquo;Technique serves flavor. Flavor carries memory.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
