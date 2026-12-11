'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PortraitStageFrame } from '@/components/PortraitStageFrame';

export function Scene1bMarathiInvitation() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const lineMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const scrollToBlessings = () => {
    const target = document.getElementById('scene-blessings');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <PortraitStageFrame
      id="scene-invitation"
      ariaLabelledBy="invitation-couple-heading"
      backdropColor="#3A0816"
      backdropImage={weddingConfig.scenes.invitation.paperImage}
      backdropOpacityClass="opacity-35"
      footerAction={
        <button
          type="button"
          onClick={scrollToBlessings}
          data-testid="invitation-scroll-cue"
          className="inline-flex cursor-pointer flex-col items-center gap-1 text-[11px] font-engraved tracking-[0.22em] uppercase text-[var(--color-champagne)]/90 transition hover:text-[var(--color-gold-light)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
        >
          <span>{t(weddingConfig.scenes.invitation.continuePrompt)}</span>
          <ChevronDown className="h-4 w-4 text-[var(--color-gold-light)]" aria-hidden="true" />
        </button>
      }
    >
      {/* Supplied Royal Invitation Parchment preserving the complete gold border, peacocks, lotuses & burgundy roses */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={weddingConfig.scenes.invitation.paperImage}
        alt={t(weddingConfig.scenes.invitation.paperAlt)}
        fetchPriority="high"
        width={576}
        height={1024}
        className="h-full w-full object-cover object-center select-none"
      />

      {/* Editable Marathi Wedding Calligraphy nested cleanly inside the open parchment center (no artificial card or border) */}
      <div className="absolute inset-x-[14.5%] top-[21.5%] bottom-[19.5%] z-10 flex flex-col items-center justify-center text-center">
        {/* 1. Sacred Shri Ganeshaya Namah */}
        <motion.p
          {...lineMotion(0.14)}
          className="font-marathi text-[3.55cqw] font-semibold tracking-wide text-[#650D24]"
        >
          {weddingConfig.openingMarathiLines.invocation}
        </motion.p>

        {/* Subtle Gold Diamond Ornamental Divider */}
        <motion.div
          {...lineMotion(0.24)}
          aria-hidden="true"
          className="my-[1.4cqw] flex items-center justify-center gap-[1.8cqw]"
        >
          <span className="h-px w-[9cqw] bg-[#B9975B]/75" />
          <span className="h-[1.2cqw] w-[1.2cqw] rotate-45 border border-[#B9975B] bg-[#B9975B]/30" />
          <span className="h-px w-[9cqw] bg-[#B9975B]/75" />
        </motion.div>

        {/* 2. Saprem Nimantran Subheading */}
        <motion.p
          {...lineMotion(0.32)}
          className="font-marathi text-[3.35cqw] font-medium tracking-[0.14em] text-[#8A6228]"
        >
          {weddingConfig.openingMarathiLines.subheading}
        </motion.p>

        {/* 3. Poetic Three-Line Marathi Verse */}
        <div className="mt-[2.2cqw] space-y-[0.5cqw] font-marathi-calligraphy text-[3.45cqw] leading-[1.52] text-[#3B1720]">
          {weddingConfig.openingMarathiLines.stanza.map((line, index) => (
            <motion.p key={line} {...lineMotion(0.42 + index * 0.12)}>
              {line}
            </motion.p>
          ))}
        </div>

        {/* Ornamental Gold Separator */}
        <motion.div
          {...lineMotion(0.78)}
          aria-hidden="true"
          className="my-[2.2cqw] flex items-center justify-center gap-[2cqw]"
        >
          <span className="h-px w-[12cqw] bg-[#B9975B]/70" />
          <span className="h-[1cqw] w-[1cqw] rounded-full bg-[#B9975B]" />
          <span className="h-px w-[12cqw] bg-[#B9975B]/70" />
        </motion.div>

        {/* 4. Dominant Artistic Couple Typography */}
        <div id="invitation-couple-heading" className="flex flex-col items-center">
          <motion.h1
            {...lineMotion(0.88)}
            className="font-marathi text-[8.8cqw] font-bold leading-[1.1] tracking-wide text-[#650D24] drop-shadow-[0_1px_0_rgba(255,248,232,0.8)]"
          >
            {weddingConfig.couple.bride.firstName.mr}
          </motion.h1>

          <motion.div
            {...lineMotion(1.0)}
            className="my-[0.9cqw] flex items-center justify-center gap-[2.4cqw]"
          >
            <span className="h-px w-[8cqw] bg-[#B9975B]/80" aria-hidden="true" />
            <span className="font-marathi-calligraphy text-[3.7cqw] font-medium text-[#8C6429]">
              {weddingConfig.openingMarathiLines.connectorWord}
            </span>
            <span className="h-px w-[8cqw] bg-[#B9975B]/80" aria-hidden="true" />
          </motion.div>

          <motion.p
            {...lineMotion(1.12)}
            className="font-marathi text-[8.8cqw] font-bold leading-[1.1] tracking-wide text-[#650D24] drop-shadow-[0_1px_0_rgba(255,248,232,0.8)]"
          >
            {weddingConfig.couple.groom.firstName.mr}
          </motion.p>
        </div>

        {/* Ornamental Gold Separator */}
        <motion.div
          {...lineMotion(1.24)}
          aria-hidden="true"
          className="my-[2.2cqw] flex items-center justify-center gap-[2cqw]"
        >
          <span className="h-px w-[14cqw] bg-[#B9975B]/70" />
          <span className="h-[1.2cqw] w-[1.2cqw] rotate-45 border border-[#B9975B] bg-[#B9975B]/30" />
          <span className="h-px w-[14cqw] bg-[#B9975B]/70" />
        </motion.div>

        {/* 5. Wedding Ceremony Invitation Lines */}
        <div className="space-y-[0.4cqw] font-marathi text-[3.5cqw] font-medium leading-[1.5] text-[#3B1720]">
          {weddingConfig.openingMarathiLines.invitationLine.map((line, index) => (
            <motion.p key={line} {...lineMotion(1.34 + index * 0.12)}>
              {line}
            </motion.p>
          ))}
        </div>

        {/* 6. Date & Muhurat Details connected to configuration */}
        <motion.div {...lineMotion(1.58)} className="mt-[2.4cqw] space-y-[0.75cqw]">
          <p className="font-marathi text-[3.7cqw] font-semibold text-[#650D24]">
            {weddingConfig.wedding.dateDisplay.mr}
          </p>
          <p className="font-marathi text-[3cqw] font-medium text-[#5A2D25]">
            {weddingConfig.wedding.muhuratInvitationLine}
          </p>
        </motion.div>
      </div>
    </PortraitStageFrame>
  );
}
