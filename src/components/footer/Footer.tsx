'use client';

import Link from 'next/link';

export function Footer() {
  const links = [
    { label: 'MENU', href: '#menu' },
    { label: 'STORY', href: '#story' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'RESERVATION', href: '#reservation' },
  ];

  return (
    <footer className="w-full bg-savora-brown text-savora-ivory py-16 md:py-24 px-6 sm:px-10 md:px-16 border-t border-savora-gold/15">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        {/* Main Footer Row */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
          {/* Brand Column */}
          <div className="max-w-xs">
            <Link
              href="#"
              className="font-serif text-3xl sm:text-4xl tracking-[0.25em] font-light text-savora-ivory uppercase hover:text-savora-gold transition-colors inline-block mb-3"
            >
              SAVORA
            </Link>
            <p className="text-xs font-sans tracking-[0.2em] text-savora-gold uppercase mb-4">
              Modern Indonesian Dining
            </p>
            <p className="text-xs font-sans text-savora-beige/60 leading-relaxed">
              Jakarta, Indonesia
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap gap-8 sm:gap-12 items-center">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-sans tracking-[0.2em] uppercase text-savora-ivory/80 hover:text-savora-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social & Contact */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase block">
              CONNECT
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-sans tracking-widest text-savora-beige/80 hover:text-savora-gold transition-colors"
            >
              Instagram ↗
            </a>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="pt-8 border-t border-savora-gold/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-sans tracking-widest text-savora-beige/50">
            © 2026 SAVORA. All rights reserved.
          </p>

          <p className="text-[10px] font-sans tracking-widest text-savora-gold/60 uppercase">
            INDONESIA, REIMAGINED.
          </p>
        </div>
      </div>
    </footer>
  );
}
