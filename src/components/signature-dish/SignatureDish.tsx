'use client';

import Image from 'next/image';
import { Reveal } from '../motion/Reveal';

export function SignatureDish() {
  return (
    <section className="w-full bg-savora-olive text-savora-ivory py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden relative">
      {/* Decorative Gold Accent Lines */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-savora-gold/30 to-transparent" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-savora-gold/30 to-transparent" />

      <div className="max-w-[1440px] mx-auto">
        {/* Eyebrow */}
        <Reveal direction="up">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase">
              SIGNATURE DISH
            </span>
            <div className="w-12 h-[1px] bg-savora-gold/40" />
            <span className="text-[10px] font-sans tracking-[0.2em] text-savora-beige/60 uppercase">
              A SAVORA SIGNATURE
            </span>
          </div>
        </Reveal>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Dish Photography - Occupies ~60% of width on Desktop */}
          <div className="lg:col-span-7 relative">
            <Reveal direction="up" delay={0.1}>
              <div
                data-cursor="VIEW"
                className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-sm group shadow-2xl border border-savora-gold/20"
              >
                <Image
                  src="/images/rendang-noir.png"
                  alt="Rendang Noir - Modern Indonesian Culinary Masterpiece"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-savora-olive/80 via-transparent to-transparent opacity-60" />

                {/* Badge on photo */}
                <div className="absolute top-6 left-6 bg-savora-brown/85 backdrop-blur-md px-4 py-2 border border-savora-gold/30 rounded-sm">
                  <span className="text-[10px] font-sans tracking-[0.2em] text-savora-gold uppercase">
                    CULINARY HIGHLIGHT
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Dish Details - Right Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <Reveal direction="up" delay={0.2}>
              <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory mb-4">
                Rendang Noir
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-serif text-3xl sm:text-4xl text-savora-gold font-light">
                  Rp 285K
                </span>
                <span className="text-xs font-sans tracking-widest text-savora-beige/70 uppercase">
                  IDR
                </span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.4}>
              <p className="font-sans text-sm sm:text-base text-savora-beige/90 leading-relaxed mb-8">
                Slow-cooked beef, smoked coconut, and andaliman, refined through a contemporary
                fine-dining approach.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.5}>
              <div className="pt-6 border-t border-savora-gold/20 flex items-center justify-between">
                <a
                  href="#menu"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-3 px-7 py-3.5 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-brown bg-savora-gold hover:bg-savora-beige transition-colors rounded-sm shadow-md"
                >
                  <span>EXPLORE THE MENU</span>
                  <span>→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
