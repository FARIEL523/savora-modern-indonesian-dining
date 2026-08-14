'use client';

import { useState } from 'react';
import { menuCategories, menuItems } from '@/data/menuData';
import { MenuItemPreview } from './MenuItemPreview';
import { Reveal } from '../motion/Reveal';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof menuCategories)[number]>('Starters');

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="w-full bg-savora-ivory text-savora-brown py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-savora-brown/15 pb-12">
          <div>
            <Reveal direction="up">
              <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-4">
                THE MENU
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-brown">
                A Journey Through Indonesia.
              </h2>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.2} className="max-w-md">
            <p className="font-sans text-xs sm:text-sm text-savora-brown/70 leading-relaxed uppercase tracking-wider">
              A seasonal collection inspired by Indonesia&apos;s diverse landscapes, ingredients, and
              culinary traditions.
            </p>
          </Reveal>
        </div>

        {/* Category Tabs */}
        <Reveal direction="up" delay={0.2}>
          <div className="flex items-center gap-6 sm:gap-10 border-b border-savora-brown/15 mb-12 overflow-x-auto pb-4 scrollbar-none">
            {menuCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-serif text-xl sm:text-2xl font-light transition-all duration-300 relative whitespace-nowrap ${
                  activeCategory === category
                    ? 'text-savora-gold font-normal'
                    : 'text-savora-brown/50 hover:text-savora-brown'
                }`}
              >
                {category}
                {activeCategory === category && (
                  <div className="absolute -bottom-4 left-0 right-0 h-[2px] bg-savora-gold" />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Menu Items Editorial List */}
        <div className="min-h-[400px]">
          {filteredItems.map((item, idx) => (
            <Reveal key={item.id} direction="up" delay={idx * 0.05}>
              <MenuItemPreview item={item} index={idx} />
            </Reveal>
          ))}
        </div>

        {/* Footnote */}
        <Reveal direction="up" delay={0.3} className="mt-16 text-center">
          <p className="text-[11px] font-sans tracking-widest text-savora-brown/60 uppercase">
            All prices are in thousands of Indonesian Rupiah (IDR) and subject to government tax & service.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
