'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PaithaniDivider } from '@/components/Ornaments';

type EnvelopePhase = 'sealed' | 'unsealing' | 'flap-open' | 'card-rising' | 'exiting';

export function Scene1Envelope({ onOpenComplete }: { onOpenComplete: () => void }) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [reducedPreviewReady, setReducedPreviewReady] = useState(false);

  const handleWaxTap = () => {
    if (phase !== 'sealed') return;

    if (prefersReduced) {
      setReducedPreviewReady(true);
      setPhase('card-rising');
      return;
    }

    setPhase('unsealing');
    window.setTimeout(() => setPhase('flap-open'), 380);
    window.setTimeout(() => setPhase('card-rising'), 1120);
    window.setTimeout(() => setPhase('exiting'), 2650);
    window.setTimeout(() => onOpenComplete(), 3250);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase === 'sealed') {
        onOpenComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenComplete, phase]);

  const isFlapOpen = phase === 'flap-open' || phase === 'card-rising' || phase === 'exiting';
  const isCardRising = phase === 'card-rising' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <motion.section
      id="scene-envelope"
      aria-label={lang === 'mr' ? 'निमंत्रण पत्रिका लिफाफा' : 'Wedding Invitation Envelope'}
      initial={false}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-16 sm:px-8 sm:pb-10 sm:pt-20"
    >
      {/* Photorealistic Ivory Silk Flat-Lay Backdrop with Rose Petals, Jasmine & Candlelight (LCP hero) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={weddingConfig.scenes.envelope.backdropImage}
          alt=""
          fetchPriority="high"
          width={1344}
          height={756}
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(250, 245, 233, 0.14) 0%, rgba(43, 23, 27, 0.24) 100%)',
          }}
        />
      </div>

      {/* Top Editorial Invitation Cue */}
      <header className="relative z-10 mt-2 flex flex-col items-center text-center">
        <p className="font-engraved text-[10px] tracking-[0.28em] uppercase text-[var(--color-burgundy)] sm:text-xs">
          {weddingConfig.demo.brandName}
        </p>
        <h1 className="mt-2 font-display text-2xl italic tracking-wide text-[var(--color-ink)] drop-shadow-[0_1px_8px_rgba(250,245,233,0.9)] sm:text-4xl">
          {t(weddingConfig.scenes.envelope.awaitingText)}
        </h1>
      </header>

      {/* Centerpiece: 3D Physical Burgundy Velvet Envelope + Sliding Ivory Cotton Card */}
      <div className="relative z-20 my-4 flex w-full max-w-[440px] flex-col items-center justify-center sm:max-w-[500px]">
        {prefersReduced && reducedPreviewReady ? (
          /* Reduced-motion calm static card reveal */
          <div className="cotton-paper-surface w-full rounded-xl border-2 border-[var(--color-gold)]/80 p-6 text-center shadow-2xl sm:p-8">
            <p className="font-marathi text-sm font-medium text-[var(--color-burgundy)]">
              {weddingConfig.openingMarathiLines.invocation}
            </p>
            <PaithaniDivider className="my-3" />
            <div className="space-y-1 font-marathi-calligraphy text-base leading-relaxed text-[var(--color-ink)] sm:text-lg">
              {weddingConfig.openingMarathiLines.stanza.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-4 font-marathi text-2xl font-semibold text-[var(--color-burgundy)] sm:text-3xl">
              {weddingConfig.openingMarathiLines.coupleLine}
            </p>
            <div className="mt-2 space-y-0.5 font-marathi text-sm text-[var(--color-ink)]/90">
              {weddingConfig.openingMarathiLines.invitationLine.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenComplete}
              data-testid="enter-invitation-reduced"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)] bg-[var(--color-burgundy)] px-6 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[var(--color-ivory)] shadow-md transition hover:bg-[var(--color-burgundy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              <span>{t(weddingConfig.scenes.envelope.reducedMotionEnter)}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="envelope-stage-3d relative w-full aspect-[4/2.72]">
            {/* Ambient physical cast shadow on the ivory silk table */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-[5%] right-[5%] h-10 rounded-[50%] bg-[#22060e]/45 blur-xl transition-transform duration-700"
              style={{
                transform: isCardRising ? 'scale(1.04) translateY(4px)' : 'scale(1)',
              }}
            />

            {/* Envelope Back Cavity (Velvet Shell) */}
            <div
              className="relative h-full w-full rounded-md border border-[var(--color-gold)]/45 shadow-[0_24px_48px_-14px_rgba(32,6,14,0.68)]"
              style={{
                backgroundColor: weddingConfig.theme.burgundyDeep,
                backgroundImage: `linear-gradient(155deg, rgba(62,6,21,0.55) 0%, rgba(101,13,36,0.28) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                backgroundSize: 'cover',
              }}
            >
              {/* Antique gold inner silk border lining */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-sm border border-[var(--color-gold)]/35"
              />

              {/* Sliding Ivory Cotton Letterpress Wedding Card */}
              <div
                data-testid="invitation-letter-card"
                className="cotton-paper-surface absolute left-[6%] right-[6%] top-[7%] bottom-[7%] flex flex-col items-center justify-center rounded-sm border border-[var(--color-gold)]/85 px-4 py-3 text-center shadow-[0_12px_30px_rgba(24,5,10,0.38)] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7"
                style={{
                  zIndex: isCardRising ? 30 : 10,
                  transform: isCardRising
                    ? 'translateY(-44%) scale(1.04)'
                    : isFlapOpen
                      ? 'translateY(-10%)'
                      : 'translateY(0%)',
                  opacity: isCardRising || isFlapOpen ? 1 : 0.96,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 border border-[var(--color-gold)]/45"
                />
                <p className="font-marathi text-[11px] font-medium tracking-wide text-[var(--color-burgundy)] sm:text-xs">
                  {weddingConfig.openingMarathiLines.invocation}
                </p>
                <div className="my-1.5 h-px w-16 bg-[var(--color-gold)]/60" aria-hidden="true" />
                <div className="space-y-0.5 font-marathi-calligraphy text-[11px] leading-snug text-[var(--color-ink)] sm:text-xs">
                  {weddingConfig.openingMarathiLines.stanza.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-2 font-marathi text-lg font-semibold text-[var(--color-burgundy)] sm:text-xl">
                  {weddingConfig.openingMarathiLines.coupleLine}
                </p>
                <div className="mt-1 space-y-0.5 font-marathi text-[10.5px] text-[var(--color-ink)]/85 sm:text-xs">
                  {weddingConfig.openingMarathiLines.invitationLine.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Left & Right Folded Velvet Pocket Flaps */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-md"
              >
                {/* Left fold triangle */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'polygon(0 0, 52% 54%, 0 100%)',
                    backgroundImage: `linear-gradient(125deg, rgba(101,13,36,0.35), rgba(38,4,13,0.72)), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                    backgroundSize: 'cover',
                  }}
                />
                {/* Right fold triangle */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'polygon(100% 0, 48% 54%, 100% 100%)',
                    backgroundImage: `linear-gradient(235deg, rgba(101,13,36,0.35), rgba(38,4,13,0.72)), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                    backgroundSize: 'cover',
                  }}
                />
                {/* Bottom overlapping velvet pocket triangle */}
                <div
                  className="absolute inset-0 drop-shadow-[0_-4px_10px_rgba(20,3,8,0.45)]"
                  style={{
                    clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
                    backgroundImage: `linear-gradient(180deg, rgba(118,17,44,0.3) 0%, rgba(56,6,20,0.68) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                    backgroundSize: 'cover',
                  }}
                />
                {/* Subtle Antique Gold Hairline Seam on Bottom Pocket */}
                <svg
                  viewBox="0 0 400 272"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M2 271L200 121L398 271"
                    fill="none"
                    stroke="rgba(185, 151, 91, 0.45)"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Top 3D Perspective Velvet Flap */}
              <div
                className="envelope-flap-3d pointer-events-none absolute inset-x-0 top-0 h-[59%] transition-transform duration-[920ms] ease-[cubic-bezier(0.36,0.02,0.22,1)]"
                style={{
                  zIndex: isFlapOpen ? 5 : 25,
                  transform: isFlapOpen ? 'rotateX(176deg)' : 'rotateX(0deg)',
                }}
              >
                {/* Outer burgundy velvet face */}
                <div
                  className="envelope-face absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    backgroundImage: `linear-gradient(180deg, rgba(101,13,36,0.24) 0%, rgba(44,4,15,0.68) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                    backgroundSize: 'cover',
                    filter: 'drop-shadow(0 8px 14px rgba(18,3,7,0.45))',
                  }}
                >
                  <svg
                    viewBox="0 0 400 160"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M4 2L200 156L396 2"
                      fill="none"
                      stroke="rgba(213, 184, 131, 0.58)"
                      strokeWidth="1.4"
                    />
                  </svg>
                </div>

                {/* Inner champagne-gold Paithani silk lining visible when flap opens */}
                <div
                  className="envelope-face-back absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    background:
                      'linear-gradient(160deg, #E8D8B8 0%, #D5B883 48%, #B9975B 100%)',
                  }}
                >
                  <div
                    className="h-full w-full opacity-25"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, #650D24 0px, #650D24 1px, transparent 1px, transparent 10px), repeating-linear-gradient(-45deg, #650D24 0px, #650D24 1px, transparent 1px, transparent 10px)',
                    }}
                  />
                </div>
              </div>

              {/* Interactive Embossed Antique Gold S & A Wax Seal */}
              <button
                type="button"
                onClick={handleWaxTap}
                disabled={phase !== 'sealed'}
                data-testid="wax-seal-button"
                aria-label={
                  lang === 'mr'
                    ? 'सानिका आणि अथर्व विवाह निमंत्रण उघडण्यासाठी स्पर्श करा'
                    : 'Tap the S and A wax seal to open wedding invitation'
                }
                className="group absolute left-1/2 top-[57%] z-40 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] sm:h-24 sm:w-24"
                style={{
                  transform:
                    phase === 'sealed'
                      ? 'translate(-50%, -50%) scale(1)'
                      : 'translate(-50%, -62%) scale(0.84)',
                  opacity: phase === 'sealed' ? 1 : 0,
                  pointerEvents: phase === 'sealed' ? 'auto' : 'none',
                }}
              >
                {/* Warm wax seal aura */}
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full bg-[var(--color-gold)]/25 blur-md transition-opacity duration-500 group-hover:bg-[var(--color-gold)]/45"
                />
                {/* Organic Scalloped Antique Gold Wax Disc */}
                <svg
                  viewBox="0 0 120 120"
                  className="relative h-full w-full drop-shadow-[0_10px_18px_rgba(22,4,9,0.72)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="wax-gold" cx="35%" cy="30%" r="75%">
                      <stop offset="0%" stopColor="#F0D8A3" />
                      <stop offset="45%" stopColor="#C4A05C" />
                      <stop offset="85%" stopColor="#8E6E34" />
                      <stop offset="100%" stopColor="#6B4F20" />
                    </radialGradient>
                  </defs>
                  {/* Organic uneven wax rim */}
                  <path
                    d="M60 6C69 6 76 11 84 10C92 10 99 18 103 26C109 32 114 40 112 50C115 59 113 69 109 77C107 87 100 97 91 102C83 109 73 114 62 113C52 116 42 112 34 106C25 103 16 95 14 85C7 77 5 67 8 57C6 47 9 37 15 29C19 20 27 13 37 11C44 7 52 6 60 6Z"
                    fill="url(#wax-gold)"
                    stroke="#EBD29B"
                    strokeWidth="1.2"
                  />
                  {/* Recessed inner stamp ring */}
                  <circle
                    cx="60"
                    cy="60"
                    r="39"
                    fill="none"
                    stroke="#634519"
                    strokeWidth="1.6"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="36"
                    fill="none"
                    stroke="#F4E2B6"
                    strokeWidth="0.9"
                    strokeOpacity="0.6"
                  />
                </svg>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-engraved text-base font-semibold tracking-wider text-[#3B2609] drop-shadow-[0_1px_0_rgba(255,244,214,0.65)] sm:text-lg">
                  {weddingConfig.monogram.label}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Prompt & Accessible Skip Control */}
      <footer className="relative z-10 flex flex-col items-center gap-4 text-center">
        {phase === 'sealed' && (
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-ivory)]/88 px-4 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-burgundy)] shadow-sm backdrop-blur-sm sm:text-[13px]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
            <span>{t(weddingConfig.scenes.envelope.tapPrompt)}</span>
          </p>
        )}

        <button
          type="button"
          onClick={onOpenComplete}
          data-testid="skip-envelope-button"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--color-burgundy)]/35 bg-[var(--color-ivory)]/80 px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-burgundy)] transition hover:border-[var(--color-burgundy)] hover:bg-[var(--color-ivory)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          <span>{t(weddingConfig.scenes.envelope.skipLabel)}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </footer>
    </motion.section>
  );
}
