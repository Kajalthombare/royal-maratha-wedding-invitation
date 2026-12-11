'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { copyInvitationLink, shareInvitation } from '@/lib/share';
import { PaithaniDivider, RoyalMonogram } from '@/components/Ornaments';

export function Scene10Closing({ onReplayEnvelope }: { onReplayEnvelope: () => void }) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCopy = async () => {
    const ok = await copyInvitationLink();
    if (ok) {
      setFeedback(lang === 'mr' ? 'लिंक कॉपी केली!' : 'Invitation link copied!');
      window.setTimeout(() => setFeedback(null), 2600);
    }
  };

  const handleShare = async () => {
    const result = await shareInvitation({
      title: `${weddingConfig.couple.bride.firstName.en} & ${weddingConfig.couple.groom.firstName.en} — ${weddingConfig.demo.brandName}`,
      text: `${weddingConfig.scenes.hero.tagline.en} (${weddingConfig.wedding.dateDisplay.en})`,
    });
    if (result === 'copied' || result === 'shared') {
      setFeedback(
        lang === 'mr'
          ? 'निमंत्रण शेअर झाले!'
          : result === 'shared'
            ? 'Invitation shared!'
            : 'Invitation link copied!',
      );
      window.setTimeout(() => setFeedback(null), 2600);
    }
  };

  return (
    <footer
      id="scene-closing"
      className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden bg-[var(--color-burgundy-deep)] text-[var(--color-ivory)]"
    >
      {/* Full-bleed Golden Sunset Courtyard Photograph */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={weddingConfig.scenes.closing.image}
          alt={t(weddingConfig.scenes.closing.imageAlt)}
          loading="lazy"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(36,5,13,0.72) 0%, rgba(44,7,17,0.58) 45%, rgba(28,4,10,0.92) 100%)',
          }}
        />
      </div>

      {/* Main Closing Blessing Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:py-24">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center"
        >
          {/* Animated Interlocking S & A Monogram */}
          <RoyalMonogram
            initials={weddingConfig.monogram.initials}
            size={122}
            tone="ivory"
            animate
          />

          {/* Exact Closing Marathi Blessing */}
          <div className="mt-8 space-y-1 font-marathi-calligraphy text-2xl leading-relaxed text-[var(--color-ivory)] drop-shadow sm:text-4xl">
            <p>{weddingConfig.scenes.closing.marathiBlessing[0]}</p>
            <p>{weddingConfig.scenes.closing.marathiBlessing[1]}</p>
          </div>

          {lang === 'en' && (
            <p className="mt-3 max-w-lg font-display text-lg italic text-[var(--color-champagne)] sm:text-xl">
              {weddingConfig.scenes.closing.englishBlessing}
            </p>
          )}

          <PaithaniDivider tone="ivory" className="my-7" />

          <p className="font-display text-lg italic text-[var(--color-gold-light)] sm:text-xl">
            {t(weddingConfig.scenes.closing.withLove)}
          </p>
          <p className="mt-1 font-engraved text-2xl tracking-[0.14em] uppercase text-[var(--color-ivory)] sm:text-3xl">
            {weddingConfig.couple.bride.firstName.en} &amp; {weddingConfig.couple.groom.firstName.en}
          </p>
          <p className="mt-2 font-display text-lg tracking-wide text-[var(--color-champagne)]">
            {t(weddingConfig.couple.familiesSignOff)}
          </p>

          {/* Share, Copy & Replay Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              data-testid="closing-share-button"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-gold-light)]/70 bg-[var(--color-burgundy)]/85 px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ivory)] backdrop-blur-sm transition hover:bg-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <Share2 className="h-3.5 w-3.5 text-[var(--color-gold-light)]" aria-hidden="true" />
              <span>{lang === 'mr' ? 'निमंत्रण शेअर करा' : 'Share Invitation'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              data-testid="closing-copy-button"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ivory)]/40 bg-black/25 px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ivory)] backdrop-blur-sm transition hover:border-[var(--color-gold)] hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <Copy className="h-3.5 w-3.5 text-[var(--color-gold-light)]" aria-hidden="true" />
              <span>{lang === 'mr' ? 'लिंक कॉपी करा' : 'Copy Link'}</span>
            </button>

            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ivory)]/35 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-champagne)] transition hover:border-[var(--color-gold)] hover:text-[var(--color-ivory)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'mr' ? 'लिफाफा पुन्हा पहा' : 'Replay Envelope'}</span>
            </button>
          </div>

          <div role="status" aria-live="polite" className="mt-3 min-h-[20px]">
            {feedback && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-gold-light)]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {feedback}
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Discreet Luxury Branding & Demo Disclaimer */}
      <div className="relative z-10 border-t border-[var(--color-gold)]/25 bg-[rgba(18,3,7,0.72)] px-4 py-6 text-center backdrop-blur-sm">
        <p className="font-engraved text-xs tracking-[0.26em] uppercase text-[var(--color-gold-light)]">
          {weddingConfig.demo.brandName}
        </p>
        <p className="mt-1 text-[11px] tracking-[0.18em] uppercase text-[var(--color-champagne)]/80">
          Crafted by {weddingConfig.demo.studioName}
        </p>
        {weddingConfig.demo.isDemo && (
          <p className="mx-auto mt-3 max-w-2xl text-[11px] leading-relaxed text-[var(--color-champagne)]/65">
            {t(weddingConfig.demo.disclaimer)}
          </p>
        )}
      </div>
    </footer>
  );
}
