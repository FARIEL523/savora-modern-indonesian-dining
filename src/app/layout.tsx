import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { CustomCursor } from '@/components/motion/CustomCursor';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'SAVORA — Modern Indonesian Dining',
  description:
    'A modern Indonesian dining experience where culinary heritage, contemporary technique, and refined hospitality meet.',
  openGraph: {
    title: 'SAVORA — Modern Indonesian Dining',
    description:
      'Indonesia, reimagined. Discover SAVORA, a contemporary Indonesian dining experience rooted in heritage.',
    url: 'https://savora-dining.com',
    siteName: 'SAVORA',
    images: [
      {
        url: '/images/hero.png',
        width: 1200,
        height: 630,
        alt: 'SAVORA Modern Indonesian Dining',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAVORA — Modern Indonesian Dining',
    description:
      'A modern Indonesian dining experience where culinary heritage, contemporary technique, and refined hospitality meet.',
    images: ['/images/hero.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'SAVORA',
    image: 'https://savora-dining.com/images/hero.png',
    '@id': 'https://savora-dining.com',
    url: 'https://savora-dining.com',
    telephone: '+62210000000',
    priceRange: 'Rp 100K - 300K',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jakarta',
      addressCountry: 'ID',
    },
    servesCuisine: 'Modern Indonesian Fine Dining',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '18:00',
        closes: '23:00',
      },
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-savora-brown text-savora-ivory antialiased selection:bg-savora-gold selection:text-savora-brown">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
