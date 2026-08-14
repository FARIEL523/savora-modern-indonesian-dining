'use client';

import { X } from 'lucide-react';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  const links = [
    { label: 'MENU', href: '#menu' },
    { label: 'STORY', href: '#story' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'RESERVATION', href: '#reservation' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-savora-brown flex flex-col justify-between p-8 text-savora-ivory animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-savora-gold/20 pb-6">
        <Link
          href="#"
          onClick={onClose}
          className="font-serif text-2xl tracking-[0.25em] font-light uppercase text-savora-ivory"
        >
          SAVORA
        </Link>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-savora-gold hover:text-savora-ivory transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Links */}
      <nav className="flex flex-col gap-8 my-auto">
        {links.map((link, idx) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="font-serif text-4xl font-light tracking-wider text-savora-ivory hover:text-savora-gold transition-colors flex items-center justify-between group"
          >
            <span>{link.label}</span>
            <span className="text-xs font-sans text-savora-gold/60 tracking-widest">
              0{idx + 1}
            </span>
          </a>
        ))}
      </nav>

      {/* Footer CTA */}
      <div className="pt-6 border-t border-savora-gold/20 flex flex-col gap-4">
        <a
          href="#reservation"
          onClick={onClose}
          className="w-full py-4 text-center font-sans text-xs tracking-[0.2em] font-medium uppercase bg-savora-gold text-savora-brown hover:bg-savora-beige transition-colors rounded-sm"
        >
          RESERVE A TABLE
        </a>
        <p className="text-[10px] font-sans tracking-widest text-center text-savora-beige/60 uppercase">
          Jakarta, Indonesia · 18:00 — 23:00
        </p>
      </div>
    </div>
  );
}
