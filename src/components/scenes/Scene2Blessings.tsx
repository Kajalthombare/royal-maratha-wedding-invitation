'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PortraitStageFrame } from '@/components/PortraitStageFrame';

export function Scene2Blessings() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const scrollToHero = () => {
    const hero = document.getElementById('scene-hero');
    if (hero) {
      hero.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <PortraitStageFrame
      id="scene-blessings"
      ariaLabelledBy="blessings-heading"
      backdropColor="#1C0D0A"
      backdropImage={weddingConfig.scenes.blessings.ganpatiImage}
      backdropOpacityClass="opacity-45"
      footerAction={
        <button
          type="button"
          onClick={scrollToHero}
          className="inline-flex cursor-pointer flex-col items-center gap-1 text-[11px] font-engraved tracking-[0.22em] uppercase text-[var(--color-champagne)]/90 transition hover:text-[var(--color-gold-light)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
        >
          <span>{lang === 'mr' ? 'पुढे पहा • सानिका आणि अथर्व' : 'Continue to Couple Reveal'}</span>
          <ChevronDown className="h-4 w-4 text-[var(--color-gold-light)]" aria-hidden="true" />
        </button>
      }
    >
      {/* Subtle uniform camera movement around the Royal Maratha Wada Sanctuary (never warps deity features) */}
      <div className="animate-wada-camera h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={weddingConfig.scenes.blessings.ganpatiImage}
          alt={t(weddingConfig.scenes.blessings.ganpatiAlt)}
          width={576}
          height={1024}
          className="h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Warm Skylight Sunbeam & Brass Samai Flame Radiance (pure atmospheric light over authentic lamps) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[22%] top-[3%] h-[22%] w-[56%] mix-blend-screen opacity-45 blur-xl"
        style={{
          background:
            'radial-gradient(ellipse at top center, rgba(255, 226, 165, 0.55) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-diya-shimmer pointer-events-none absolute left-[4.9%] top-[62.2%] aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen blur-md"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 152, 0.85) 0%, rgba(213, 184, 131, 0.35) 50%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-diya-shimmer pointer-events-none absolute left-[91.5%] top-[62%] aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen blur-md"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 152, 0.85) 0%, rgba(213, 184, 131, 0.35) 50%, transparent 75%)',
        }}
      />

      {/* 1. Invocation placed cleanly on the dark carved wooden beam above the toran arch */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-[12%] top-[15.2%] z-10 flex justify-center py-[2cqw] text-center"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(20, 8, 5, 0.72) 0%, rgba(20, 8, 5, 0.34) 55%, transparent 80%)',
        }}
      >
        <h2
          id="blessings-heading"
          className="font-marathi text-[4.4cqw] font-semibold tracking-wider text-[#FBF2DC] drop-shadow-[0_2px_10px_rgba(12,4,2,0.96)]"
        >
          {weddingConfig.scenes.blessings.invocation}
        </h2>
      </motion.div>

      {/* 2. Vakratunda Shloka placed cleanly on the lower sandstone courtyard floor below lotus bowls */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-[7%] pb-[3.6cqw] pt-[11cqw] text-center"
        style={{
          background:
            'linear-gradient(to top, rgba(18, 7, 5, 0.92) 0%, rgba(18, 7, 5, 0.74) 52%, transparent 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="mb-[2cqw] flex items-center justify-center gap-[2cqw]"
        >
          <span className="h-px w-[12cqw] bg-[#D5B883]/60" />
          <span className="h-[1cqw] w-[1cqw] rotate-45 bg-[#D5B883]/85" />
          <span className="h-px w-[12cqw] bg-[#D5B883]/60" />
        </div>

        <blockquote className="space-y-[0.65cqw] font-marathi text-[3.55cqw] font-medium leading-[1.6] text-[#FAF5E9] drop-shadow-[0_2px_8px_rgba(10,3,2,0.95)]">
          <p>{weddingConfig.scenes.blessings.shlokaLines[0]}</p>
          <p>{weddingConfig.scenes.blessings.shlokaLines[1]}</p>
        </blockquote>
      </motion.div>
    </PortraitStageFrame>
  );
}
