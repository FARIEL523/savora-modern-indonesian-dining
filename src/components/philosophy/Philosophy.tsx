'use client';

import Image from 'next/image';
import { Reveal } from '../motion/Reveal';

export function Philosophy() {
  return (
    <section className="w-full bg-savora-ivory text-savora-brown py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Eyebrow */}
        <Reveal direction="up">
          <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-6">
            OUR PHILOSOPHY
          </span>
        </Reveal>

        {/* Asymmetrical Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Editorial Heading - Left Column */}
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={0.1}>
              <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight text-savora-brown leading-[1.05] mb-8">
                Indonesia, <br />
                <span className="italic font-normal text-savora-gold">Reimagined.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="w-24 h-[1px] bg-savora-gold/40 mb-8" />
            </Reveal>

            <Reveal direction="up" delay={0.3}>
              <p className="font-serif text-xl sm:text-2xl text-savora-brown/90 leading-relaxed italic mb-8">
                &ldquo;Tradition is our foundation. Curiosity is our direction.&rdquo;
              </p>
            </Reveal>
          </div>

          {/* Supporting Copy + Offset Image - Right Column */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:mt-12">
            <Reveal direction="up" delay={0.2}>
              <div className="space-y-6 text-sm sm:text-base font-sans text-savora-brown/80 leading-relaxed">
                <p>
                  Indonesia is a landscape of extraordinary flavors, ingredients, and traditions.
                </p>
                <p>
                  At SAVORA, we explore that heritage through a contemporary lens — preserving the
                  soul of familiar flavors while giving them a new expression.
                </p>
                <p className="font-medium text-savora-brown">
                  Every dish begins with respect for where it comes from.
                </p>
              </div>
            </Reveal>

            {/* Offset Photography */}
            <Reveal direction="up" delay={0.4} className="mt-4">
              <div
                data-cursor="DISCOVER"
                className="relative w-full h-[320px] sm:h-[400px] overflow-hidden rounded-sm group shadow-xl"
              >
                <Image
                  src="/images/philosophy.png"
                  alt="Authentic Indonesian Ingredients & Spices"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-savora-brown/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-4 left-4 right-4 bg-savora-brown/80 backdrop-blur-sm p-4 border-l-2 border-savora-gold">
                  <span className="text-[10px] font-sans tracking-widest text-savora-gold uppercase block">
                    HERITAGE & CRAFT
                  </span>
                  <p className="text-xs font-serif text-savora-ivory italic mt-0.5">
                    Authentic regional spices, modern presentation.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
