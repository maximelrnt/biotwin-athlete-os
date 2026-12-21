import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { PersonalizationProvider } from '../modules/personalization/application/PersonalizationContext';
import { getSiteUrl } from '../modules/showcase/domain/siteUrls';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'BioTwin Athlete OS v3', template: '%s · BioTwin OS' },
  description: 'Jumeau numérique physiologique 3D, analytics d’endurance pro et fusion multi-sources.',
  openGraph: {
    title: 'BioTwin Athlete OS v3',
    description: 'Rassemble tes capteurs d’endurance dans un jumeau physiologique 3D multi-couches.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BioTwin Athlete OS v3',
    description: '8 modules OS, 5 thèmes live, Jumeau 3D et moteur Banister/ACWR.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontClasses = `${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`;
  return (
    <html lang="fr" data-theme="GLASS" className={fontClasses}>
      <body className="min-h-screen antialiased transition-colors duration-300">
        <PersonalizationProvider>{children}</PersonalizationProvider>
      </body>
    </html>
  );
}
