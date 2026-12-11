'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { MehrabArchFrame, PaithaniDivider, SamaiLamp } from '@/components/Ornaments';

export function Scene2Blessings() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="scene-blessings"
      aria-labelledby="blessings-heading"
      className="cotton-paper-surface relative overflow-hidden border-b border-[var(--color-gold)]/30 px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      {/* Subtle drifting jasmine petal accents (purely decorative, opt-in via CSS media query) */}
      <div
        aria-hidden="true"
        className="animate-petal-float pointer-events-none absolute left-[8%] top-16 hidden h-4 w-4 rounded-full bg-[var(--color-ivory)] shadow-[0_0_12px_rgba(185,151,91,0.45)] sm:block"
      />
      <div
        aria-hidden="true"
        className="animate-petal-float pointer-events-none absolute right-[9%] bottom-20 hidden h-3 w-3 rounded-full bg-[var(--color-champagne)] shadow-[0_0_10px_rgba(185,151,91,0.45)] sm:block"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="font-engraved text-[11px] tracking-[0.28em] uppercase text-[var(--color-gold)] sm:text-xs"
        >
          {lang === 'mr' ? 'मंगल आरंभ • श्री गणेश वंदना' : 'Sacred Invocation'}
        </motion.p>

        <motion.h2
          id="blessings-heading"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="mt-3 font-marathi text-2xl font-semibold tracking-wide text-[var(--color-burgundy)] sm:text-3xl"
        >
          {weddingConfig.scenes.blessings.invocation}
        </motion.h2>

        {/* Ornate Royal Arch Framing Ganpati Artwork + Flanking Glowing Brass Samai Lamps */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mt-8 flex items-end justify-center gap-3 sm:mt-10 sm:gap-10"
        >
          <SamaiLamp className="mb-3 hidden shrink-0 sm:flex" />

          <MehrabArchFrame className="h-[310px] w-[235px] sm:h-[385px] sm:w-[290px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={weddingConfig.scenes.blessings.ganpatiImage}
              alt={t(weddingConfig.scenes.blessings.ganpatiAlt)}
              width={864}
              height={1152}
              className="h-full w-full object-cover object-center"
            />
          </MehrabArchFrame>

          <SamaiLamp className="mb-3 hidden shrink-0 sm:flex" />
        </motion.div>

        {/* Mobile flanking samai accents below arch for 320-430px symmetry */}
        <div className="mt-4 flex items-center justify-center gap-8 sm:hidden" aria-hidden="true">
          <SamaiLamp className="scale-75" />
          <SamaiLamp className="scale-75" />
        </div>

        {/* Vakratunda Shloka */}
        <motion.blockquote
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-8 max-w-2xl space-y-1 font-marathi text-lg font-medium leading-loose text-[var(--color-burgundy)] sm:mt-10 sm:text-2xl"
        >
          <p>{weddingConfig.scenes.blessings.shlokaLines[0]}</p>
          <p>{weddingConfig.scenes.blessings.shlokaLines[1]}</p>
        </motion.blockquote>

        <p className="mt-3 max-w-xl font-display text-base italic leading-relaxed text-[var(--color-ink)]/80 sm:text-lg">
          {t(weddingConfig.scenes.blessings.shlokaMeaning)}
        </p>

        <PaithaniDivider className="my-10 sm:my-12" />

        {/* Complete Marathi Opening Invitation Blessing */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="max-w-2xl rounded-2xl border border-[var(--color-gold)]/45 bg-[var(--color-ivory)]/80 px-5 py-8 shadow-[0_14px_40px_-18px_rgba(101,13,36,0.18)] sm:px-10 sm:py-10"
        >
          <div className="fluid-marathi-verse space-y-1 font-marathi-calligraphy text-[var(--color-ink)]">
            {weddingConfig.openingMarathiLines.stanza.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <p className="mt-5 font-marathi text-2xl font-semibold text-[var(--color-burgundy)] sm:text-4xl">
            {weddingConfig.openingMarathiLines.coupleLine}
          </p>

          <div className="mt-3 space-y-1 font-marathi text-base text-[var(--color-ink)]/90 sm:text-lg">
            {weddingConfig.openingMarathiLines.invitationLine.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
