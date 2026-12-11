'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { MehrabArchFrame, PaithaniDivider } from '@/components/Ornaments';

export function Scene4MeetCouple() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const profiles = [
    {
      role: { en: 'The Bride', mr: 'वधू' },
      data: weddingConfig.couple.bride,
      objectPosition: 'object-[55%_15%]',
      delay: 0.05,
    },
    {
      role: { en: 'The Groom', mr: 'वर' },
      data: weddingConfig.couple.groom,
      objectPosition: 'object-[42%_15%]',
      delay: 0.2,
    },
  ];

  return (
    <section
      id="scene-couple"
      aria-labelledby="meet-couple-heading"
      className="cotton-paper-surface relative overflow-hidden border-t border-[var(--color-gold)]/30 px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-gold)] sm:text-xs">
            {lang === 'mr' ? 'वधू आणि वर परिचय' : 'Two Hearts, Two Heritage Families'}
          </p>
          <h2
            id="meet-couple-heading"
            className="fluid-section-title mt-2 font-display font-medium text-[var(--color-burgundy)]"
          >
            {lang === 'mr' ? 'वधू-वर परिचय' : 'Meet the Bride & Groom'}
          </h2>
          <PaithaniDivider className="mt-4" />
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {profiles.map(({ role, data, objectPosition, delay }) => (
            <motion.article
              key={role.en}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay, ease: 'easeOut' }}
              className="flex flex-col items-center text-center"
            >
              {/* Arch-Shaped Portrait Frame with Gold Botanical Flourish */}
              <div className="relative flex flex-col items-center">
                <MehrabArchFrame className="h-[360px] w-[270px] sm:h-[420px] sm:w-[315px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={data.portrait}
                    alt={t(data.portraitAlt)}
                    loading="lazy"
                    width={750}
                    height={1000}
                    className={`h-full w-full object-cover ${objectPosition} transition-transform duration-700 hover:scale-[1.03]`}
                  />
                </MehrabArchFrame>

                {/* Subtle Gold Botanical Crest Beneath Arch */}
                <span className="relative z-10 -mt-5 inline-flex items-center rounded-full border border-[var(--color-gold)] bg-[var(--color-ivory)] px-5 py-1.5 font-engraved text-[11px] tracking-[0.22em] uppercase text-[var(--color-burgundy)] shadow-sm">
                  {t(role)}
                </span>
              </div>

              {/* Names in Marathi & English */}
              <h3 className="mt-6 font-marathi text-2xl font-semibold text-[var(--color-burgundy)] sm:text-3xl">
                {data.fullName.mr}
              </h3>
              <p className="mt-1 font-display text-2xl font-medium tracking-wide text-[var(--color-ink)] sm:text-[28px]">
                {data.fullName.en}
              </p>

              {/* Parents Details */}
              <div className="mt-4 max-w-md space-y-1 border-t border-[var(--color-gold)]/35 pt-4">
                <p className="font-engraved text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-gold)]">
                  {t(data.parentsIntro)}
                </p>
                <p className="font-display text-base font-medium text-[var(--color-ink)]/90 sm:text-lg">
                  {t(data.parents)}
                </p>
              </div>

              <p className="mt-3 max-w-sm font-display text-base italic leading-relaxed text-[var(--color-ink)]/75">
                {t(data.blurb)}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
