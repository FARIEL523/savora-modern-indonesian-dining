'use client';

import { useEffect, useState } from 'react';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLoading(false);
      if (onComplete) onComplete();
      return;
    }

    const timer1 = setTimeout(() => {
      setFadeOut(true);
    }, 1400);

    const timer2 = setTimeout(() => {
      setLoading(false);
      if (onComplete) onComplete();
    }, 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  if (!loading) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-savora-brown text-savora-ivory transition-opacity duration-700 ease-out ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center px-4">
        <div className="overflow-hidden mb-3">
          <h1 className="font-serif text-4xl sm:text-6xl tracking-[0.3em] font-light text-savora-ivory uppercase animate-pulse">
            S A V O R A
          </h1>
        </div>
        <p className="text-[10px] sm:text-xs font-sans tracking-[0.25em] text-savora-gold uppercase mb-6">
          Modern Indonesian Dining
        </p>
        <div className="w-16 h-[1px] bg-savora-gold/40 mx-auto overflow-hidden">
          <div className="w-full h-full bg-savora-gold animate-slide-right" />
        </div>
        <p className="mt-4 text-[11px] font-sans tracking-widest text-savora-beige/60 uppercase">
          Preparing your table...
        </p>
      </div>
    </div>
  );
}
