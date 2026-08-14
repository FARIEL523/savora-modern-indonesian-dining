'use client';

import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'MENU', href: '#menu' },
    { label: 'STORY', href: '#story' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'RESERVATION', href: '#reservation' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-savora-brown/90 backdrop-blur-md py-4 border-b border-savora-gold/15 shadow-2xl'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-serif text-2xl md:text-3xl tracking-[0.25em] font-light text-savora-ivory uppercase hover:text-savora-gold transition-colors"
          >
            SAVORA
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-sans tracking-[0.2em] font-medium text-savora-ivory/80 hover:text-savora-gold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-savora-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action CTA (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#reservation"
              data-cursor="RESERVE"
              className="px-6 py-2.5 text-xs font-sans tracking-[0.18em] font-medium text-savora-gold border border-savora-gold/50 hover:border-savora-gold hover:bg-savora-gold hover:text-savora-brown transition-all duration-300 rounded-sm"
            >
              RESERVE A TABLE
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-4">
            <a
              href="#reservation"
              className="px-3.5 py-1.5 text-[10px] font-sans tracking-[0.15em] font-medium text-savora-gold border border-savora-gold/40 rounded-sm"
            >
              RESERVE
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 text-savora-ivory hover:text-savora-gold transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
