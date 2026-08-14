'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types';

interface MenuItemPreviewProps {
  item: MenuItem;
  index: number;
}

export function MenuItemPreview({ item, index }: MenuItemPreviewProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpandedMobile, setIsExpandedMobile] = useState(false);

  const formattedIndex = index < 9 ? `0${index + 1}` : `${index + 1}`;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpandedMobile(!isExpandedMobile)}
      data-cursor="EXPLORE"
      className="group border-b border-savora-brown/15 py-6 sm:py-8 transition-colors duration-300 hover:border-savora-gold cursor-pointer relative"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
        {/* Index + Dish Name */}
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-sans text-xs sm:text-sm text-savora-gold font-medium tracking-widest">
            {formattedIndex}
          </span>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-savora-brown group-hover:text-savora-gold transition-colors">
              {item.name}
              {item.isSignature && (
                <span className="ml-3 inline-block text-[9px] font-sans tracking-widest text-savora-gold uppercase border border-savora-gold/40 px-2 py-0.5 rounded-xs align-middle">
                  SIGNATURE
                </span>
              )}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-savora-brown/70 mt-1 max-w-xl">
              {item.description}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-serif text-xl sm:text-2xl font-light text-savora-brown group-hover:text-savora-gold transition-colors">
            {item.price}
          </span>
        </div>
      </div>

      {/* Desktop Hover Image Preview (Floating Thumbnail) */}
      {isHovered && item.image && (
        <div className="hidden lg:block absolute right-32 -top-12 z-30 pointer-events-none w-48 h-32 rounded-sm overflow-hidden shadow-2xl border border-savora-gold/30 animate-fade-in">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="192px"
            className="object-cover"
          />
        </div>
      )}

      {/* Mobile Tap Expanded Image */}
      {isExpandedMobile && item.image && (
        <div className="lg:hidden mt-4 w-full h-44 relative rounded-sm overflow-hidden border border-savora-gold/20 shadow-md">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}
    </div>
  );
}
