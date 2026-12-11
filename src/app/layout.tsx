import type { Metadata, Viewport } from 'next';
import type { CSSProperties } from 'react';
import {
  Cormorant_Garamond,
  Cinzel,
  Noto_Serif_Devanagari,
  Tiro_Devanagari_Marathi,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { weddingConfig } from '@/config/wedding.config';
import { LanguageProvider } from '@/lib/i18n';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-engraved',
  display: 'swap',
});

const notoMarathi = Noto_Serif_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-marathi',
  display: 'swap',
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-marathi-calligraphy',
  display: 'swap',
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.RENDER_EXTERNAL_URL ||
      'http://localhost:3000',
  ),
  title: `${weddingConfig.couple.bride.firstName.en} & ${weddingConfig.couple.groom.firstName.en} — ${weddingConfig.demo.brandName}`,
  description: `An interactive Royal Maharashtrian wedding invitation for ${weddingConfig.couple.bride.fullName.en} and ${weddingConfig.couple.groom.fullName.en}. ${weddingConfig.wedding.dateDisplay.en} (Fictional Demo Showcase by ${weddingConfig.demo.studioName}).`,
  openGraph: {
    title: `${weddingConfig.couple.bride.firstName.en} & ${weddingConfig.couple.groom.firstName.en} — ${weddingConfig.demo.brandName}`,
    description: `${weddingConfig.wedding.dateDisplay.en} • ${weddingConfig.venue.name.en} (Demo Showcase by ${weddingConfig.demo.studioName})`,
    type: 'website',
    images: [
      {
        url: weddingConfig.scenes.hero.heroImage,
        width: 1344,
        height: 756,
        alt: weddingConfig.scenes.hero.heroAlt.en,
      },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: weddingConfig.theme.burgundy,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeVars = {
    '--color-burgundy': weddingConfig.theme.burgundy,
    '--color-burgundy-deep': weddingConfig.theme.burgundyDeep,
    '--color-gold': weddingConfig.theme.gold,
    '--color-gold-light': weddingConfig.theme.goldLight,
    '--color-ivory': weddingConfig.theme.ivory,
    '--color-champagne': weddingConfig.theme.champagne,
    '--color-emerald': weddingConfig.theme.emerald,
    '--color-ink': weddingConfig.theme.ink,
  } as CSSProperties;

  return (
    <html
      lang="en"
      style={themeVars}
      className={`${cormorant.variable} ${cinzel.variable} ${notoMarathi.variable} ${tiroMarathi.variable} ${jakartaSans.variable}`}
    >
      <body className="bg-[var(--color-ivory)] text-[var(--color-ink)] font-sans antialiased selection:bg-[var(--color-burgundy)] selection:text-[var(--color-ivory)]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
