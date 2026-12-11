'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock, ExternalLink, Info, MapPin } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { MehrabArchFrame, PaithaniDivider } from '@/components/Ornaments';

export function Scene8Venue() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const { venue, wedding } = weddingConfig;
  const hasVerifiedMap = Boolean(venue.verifiedAddress && venue.googleMapsUrl);

  return (
    <section
      id="scene-venue"
      aria-labelledby="venue-heading"
      className="relative overflow-hidden border-t border-[var(--color-gold)]/35 bg-[#EFE4CD] px-4 py-20 text-[var(--color-ink)] sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Architectural Arch Reveal */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mx-auto max-w-xl">
              <MehrabArchFrame className="aspect-[16/11] w-full shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={venue.image}
                  alt={t(venue.imageAlt)}
                  loading="lazy"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </MehrabArchFrame>
            </div>
          </motion.div>

          {/* Venue & Ceremony Schedule Details */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
            className="space-y-5 text-center lg:col-span-5 lg:text-left"
          >
            <p className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-burgundy)] sm:text-xs">
              {lang === 'mr' ? 'विवाह स्थळ' : 'The Royal Setting'}
            </p>

            <h2
              id="venue-heading"
              className="fluid-section-title font-display font-medium text-[var(--color-burgundy)]"
            >
              {t(venue.name)}
            </h2>

            <p className="inline-flex items-center justify-center gap-1.5 font-engraved text-xs tracking-[0.16em] uppercase text-[var(--color-ink)]/80 lg:justify-start">
              <MapPin className="h-4 w-4 text-[var(--color-burgundy)]" aria-hidden="true" />
              <span>{t(venue.city)}</span>
            </p>

            <PaithaniDivider tone="burgundy" className="justify-center lg:justify-start" />

            <p className="font-display text-lg leading-relaxed text-[var(--color-ink)]/85 sm:text-xl">
              {t(venue.description)}
            </p>

            {/* Wedding Date & Time Box */}
            <div className="rounded-2xl border border-[var(--color-gold)]/65 bg-[var(--color-ivory)]/88 p-5 text-left shadow-sm">
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-burgundy)]" aria-hidden="true" />
                <div>
                  <p className="font-engraved text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-gold)]">
                    {lang === 'mr' ? 'मुख्य विवाह सोहळा' : 'Wedding Ceremony'}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-[var(--color-burgundy)]">
                    {t(wedding.dateDisplay)}
                  </p>
                  <p className="text-sm font-medium text-[var(--color-ink)]/85">
                    {t(wedding.ceremonyWindowDisplay)} • {t(wedding.muhuratDisplay)}
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Maps Link OR Honest Demo Unavailability Notice */}
            {hasVerifiedMap ? (
              <div className="space-y-3 pt-1">
                <p className="text-sm text-[var(--color-ink)]/85">{venue.verifiedAddress}</p>
                <a
                  href={venue.googleMapsUrl ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--color-burgundy)] bg-[var(--color-burgundy)] px-6 py-2 text-xs font-medium tracking-[0.18em] uppercase text-[var(--color-ivory)] transition hover:bg-[var(--color-burgundy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  <span>{lang === 'mr' ? 'Google नकाशावर पहा' : 'Get Directions on Google Maps'}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div
                data-testid="venue-demo-directions-notice"
                role="note"
                className="flex items-start gap-3 rounded-xl border border-[var(--color-burgundy)]/30 bg-[var(--color-ivory)]/75 p-4 text-left text-xs leading-relaxed text-[var(--color-ink)]/85"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-burgundy)]" aria-hidden="true" />
                <p>{t(venue.demoUnavailableNotice)}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
