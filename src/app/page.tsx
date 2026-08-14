'use client';

import { useState } from 'react';
import { Preloader } from '@/components/hero/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { Hero } from '@/components/hero/Hero';
import { Philosophy } from '@/components/philosophy/Philosophy';
import { SignatureDish } from '@/components/signature-dish/SignatureDish';
import { MenuSection } from '@/components/menu/MenuSection';
import { Experience } from '@/components/experience/Experience';
import { Story } from '@/components/story/Story';
import { ChefStory } from '@/components/story/ChefStory';
import { Heritage } from '@/components/heritage/Heritage';
import { Reservation } from '@/components/reservation/Reservation';
import { Footer } from '@/components/footer/Footer';

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <main className="w-full relative min-h-screen bg-savora-brown text-savora-ivory selection:bg-savora-gold selection:text-savora-brown">
      <Preloader onComplete={() => setPreloaderDone(true)} />
      
      <div className={`transition-opacity duration-700 ${preloaderDone ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
        <Hero />
        <Philosophy />
        <SignatureDish />
        <MenuSection />
        <Experience />
        <Story />
        <ChefStory />
        <Heritage />
        <Reservation />
        <Footer />
      </div>
    </main>
  );
}
