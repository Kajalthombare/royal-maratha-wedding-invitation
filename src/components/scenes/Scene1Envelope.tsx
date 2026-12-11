'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { PaithaniDivider } from '@/components/Ornaments';

type EnvelopePhase = 'sealed' | 'unsealing' | 'flap-open' | 'card-rising' | 'exiting';

// Smooth luxury stationery flap clip-path (curved Maratha tongue)
const CURVED_FLAP_CLIP =
  'polygon(0% 0%, 100% 0%, 100% 34%, 84% 58%, 67% 80%, 56% 94%, 50% 99%, 44% 94%, 33% 80%, 16% 58%, 0% 34%)';

export function Scene1Envelope({
  onRevealStart,
  onOpenComplete,
}: {
  onRevealStart?: () => void;
  onOpenComplete: () => void;
}) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [reducedPreviewReady, setReducedPreviewReady] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const finishOpening = useCallback(() => {
    clearAllTimers();
    onRevealStart?.();
    setPhase('exiting');
    timersRef.current.push(window.setTimeout(() => onOpenComplete(), 520));
  }, [clearAllTimers, onOpenComplete, onRevealStart]);

  const handleWaxTap = () => {
    if (phase !== 'sealed') return;

    if (prefersReduced) {
      setReducedPreviewReady(true);
      setPhase('card-rising');
      return;
    }

    setPhase('unsealing');
    timersRef.current.push(window.setTimeout(() => setPhase('flap-open'), 360));
    timersRef.current.push(window.setTimeout(() => setPhase('card-rising'), 1080));
    timersRef.current.push(
      window.setTimeout(() => {
        onRevealStart?.();
        setPhase('exiting');
      }, 2950),
    );
    timersRef.current.push(window.setTimeout(() => onOpenComplete(), 3480));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'exiting') {
        clearAllTimers();
        onOpenComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clearAllTimers, onOpenComplete, phase]);

  const isOpening = phase !== 'sealed';
  const isFlapOpen = phase === 'flap-open' || phase === 'card-rising' || phase === 'exiting';
  const isCardRising = phase === 'card-rising' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <motion.section
      id="scene-envelope"
      aria-label={lang === 'mr' ? 'निमंत्रण पत्रिका लिफाफा' : 'Wedding Invitation Envelope'}
      initial={false}
      animate={{
        opacity: isExiting ? 0 : 1,
        y: isExiting && !prefersReduced ? -18 : 0,
      }}
      transition={{ duration: 0.52, ease: 'easeInOut' }}
      className="fixed inset-0 z-30 flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-8 pt-14 sm:px-8 sm:pb-10 sm:pt-16"
    >
      {/* Responsive Ivory Silk Backdrop: vertical flat-lay on mobile, 16:9 on desktop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={weddingConfig.scenes.envelope.backdropMobileImage}
          />
          <img
            src={weddingConfig.scenes.envelope.backdropImage}
            alt=""
            fetchPriority="high"
            width={1344}
            height={756}
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(250, 245, 233, 0.08) 0%, rgba(43, 23, 27, 0.22) 100%)',
          }}
        />
      </div>

      {/* Top Editorial Invitation Cue — fades cleanly as opening starts */}
      <header
        className="relative z-10 mt-4 flex flex-col items-center text-center transition-all duration-500 sm:mt-2"
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'translateY(-10px)' : 'translateY(0)',
        }}
      >
        <p className="font-engraved text-[10px] tracking-[0.32em] uppercase text-[var(--color-burgundy)] drop-shadow-[0_1px_6px_rgba(250,245,233,0.95)] sm:text-xs">
          {weddingConfig.demo.brandName}
        </p>
        <h1 className="mt-1.5 font-display text-[26px] italic tracking-wide text-[var(--color-ink)] drop-shadow-[0_1px_10px_rgba(250,245,233,0.95)] sm:text-4xl">
          {t(weddingConfig.scenes.envelope.awaitingText)}
        </h1>
      </header>

      {/* Centerpiece: Handcrafted Royal Velvet Envelope + Sliding Ivory Cotton Card */}
      <div className="relative z-20 my-2 flex w-full max-w-[336px] flex-col items-center justify-center sm:max-w-[460px] lg:max-w-[500px]">
        {prefersReduced && reducedPreviewReady ? (
          /* Reduced-motion calm static card reveal */
          <div className="cotton-paper-surface relative w-full rounded-xl border-2 border-[var(--color-gold)]/90 p-6 text-center shadow-2xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-lg border border-[var(--color-gold)]/45"
            />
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
          <div
            className="envelope-stage-3d relative w-full aspect-[4/2.65] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: isCardRising ? 'translateY(36%) scale(0.92)' : 'translateY(0%) scale(1)',
            }}
          >
            {/* Soft contact shadow on ivory raw silk surface */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-[4%] right-[4%] h-10 rounded-[50%] bg-[#22060e]/45 blur-xl transition-all duration-700"
              style={{
                opacity: isCardRising ? 0.55 : 0.85,
              }}
            />

            {/* Envelope Back Cavity (Luxury Velvet Shell) */}
            <div
              className="relative h-full w-full rounded-[6px] border border-[var(--color-gold)]/55 shadow-[0_26px_54px_-14px_rgba(32,6,14,0.68)]"
              style={{
                backgroundColor: weddingConfig.theme.burgundyDeep,
                backgroundImage: `linear-gradient(155deg, rgba(62,6,21,0.48) 0%, rgba(101,13,36,0.22) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                backgroundSize: 'cover',
              }}
            >
              {/* Champagne silk inner envelope mouth shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-2 h-8 rounded-t bg-gradient-to-b from-[#1e030a]/65 to-transparent"
              />

              {/* Sliding Ivory Cotton Letterpress Wedding Card (tucked invisible while sealed, glides crisp & high-contrast out of pocket!) */}
              <div
                data-testid="invitation-letter-card"
                onClick={phase === 'card-rising' ? finishOpening : undefined}
                role={phase === 'card-rising' ? 'button' : undefined}
                tabIndex={phase === 'card-rising' ? 0 : undefined}
                onKeyDown={
                  phase === 'card-rising'
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          finishOpening();
                        }
                      }
                    : undefined
                }
                aria-label={
                  phase === 'card-rising'
                    ? lang === 'mr'
                      ? 'निमंत्रणात प्रवेश करा'
                      : 'Enter wedding invitation'
                    : undefined
                }
                className="cotton-paper-surface absolute left-[4.5%] right-[4.5%] bottom-[10%] z-15 flex min-h-[268px] flex-col items-center justify-center rounded-[5px] border-2 border-[var(--color-gold)] px-5 py-5 text-center shadow-[0_26px_60px_rgba(28,4,10,0.48)] transition-all duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[330px] sm:px-8 sm:py-6"
                style={{
                  cursor: phase === 'card-rising' ? 'pointer' : 'default',
                  pointerEvents: isFlapOpen ? 'auto' : 'none',
                  opacity: isFlapOpen ? 1 : 0,
                  transform: isCardRising
                    ? 'translateY(-56%) scale(1.04)'
                    : isFlapOpen
                      ? 'translateY(-10%) scale(0.98)'
                      : 'translateY(8%) scale(0.96)',
                }}
              >
                {/* Double gold letterpress border + Maratha corner flourishes */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-[3px] border border-[var(--color-gold)]/55"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[2px] border border-[var(--color-gold)]/28"
                />
                <svg
                  viewBox="0 0 320 240"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M14 28V14H28M306 28V14H292M14 212V226H28M306 212V226H292"
                    fill="none"
                    stroke="rgba(185, 151, 91, 0.72)"
                    strokeWidth="1.3"
                  />
                </svg>

                <p className="relative z-10 font-marathi text-xs font-semibold tracking-wide text-[var(--color-burgundy)] sm:text-sm">
                  {weddingConfig.openingMarathiLines.invocation}
                </p>
                <div className="relative z-10 my-2 h-px w-20 bg-[var(--color-gold)]/75" aria-hidden="true" />

                <div className="relative z-10 space-y-0.5 font-marathi-calligraphy text-xs leading-relaxed text-[var(--color-ink)] sm:text-[15px]">
                  {weddingConfig.openingMarathiLines.stanza.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <p className="relative z-10 mt-2.5 font-marathi text-xl font-bold text-[var(--color-burgundy)] sm:mt-3 sm:text-[26px]">
                  {weddingConfig.openingMarathiLines.coupleLine}
                </p>

                <div className="relative z-10 mt-1.5 space-y-0.5 font-marathi text-xs font-medium text-[var(--color-ink)]/90 sm:text-sm">
                  {weddingConfig.openingMarathiLines.invitationLine.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <p className="relative z-10 mt-3 border-t border-[var(--color-gold)]/40 pt-2 font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[var(--color-gold)] sm:text-[10.5px]">
                  14 February 2027 • Rajwada Heritage Palace
                </p>
              </div>

              {/* Front Velvet Pocket Cover (clean gently scalloped top slit, NO harsh X lines) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[6px]"
                style={{
                  clipPath: 'polygon(0% 10%, 34% 12%, 50% 21%, 66% 12%, 100% 10%, 100% 100%, 0% 100%)',
                  backgroundImage: `linear-gradient(178deg, rgba(96,12,34,0.45) 0%, rgba(56,6,20,0.72) 60%, rgba(36,3,12,0.82) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                  backgroundSize: 'cover',
                  boxShadow: 'inset 0 1px 0 rgba(213, 184, 131, 0.35)',
                }}
              >
                <svg
                  viewBox="0 0 400 265"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M2 27L136 32L200 56L264 32L398 27"
                    fill="none"
                    stroke="rgba(213, 184, 131, 0.44)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="14"
                    y="46"
                    width="372"
                    height="205"
                    rx="3"
                    fill="none"
                    stroke="rgba(185, 151, 91, 0.32)"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M22 218V243H47M378 218V243H353"
                    fill="none"
                    stroke="rgba(213, 184, 131, 0.55)"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Top 3D Curved Luxury Velvet Flap */}
              <div
                onClick={phase === 'sealed' ? handleWaxTap : undefined}
                className="envelope-flap-3d absolute inset-x-0 top-0 h-[62%] transition-transform duration-[920ms] ease-[cubic-bezier(0.36,0.02,0.22,1)]"
                style={{
                  zIndex: isFlapOpen ? 5 : 25,
                  transform: isFlapOpen ? 'rotateX(174deg)' : 'rotateX(0deg)',
                  cursor: phase === 'sealed' ? 'pointer' : 'default',
                }}
              >
                {/* Outer curved burgundy velvet flap */}
                <div
                  className="envelope-face absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: CURVED_FLAP_CLIP,
                    backgroundImage: `linear-gradient(180deg, rgba(108,15,40,0.24) 0%, rgba(52,5,18,0.68) 100%), url(${weddingConfig.scenes.envelope.velvetTexture})`,
                    backgroundSize: 'cover',
                    filter: 'drop-shadow(0 12px 18px rgba(18,3,7,0.58))',
                  }}
                >
                  <svg
                    viewBox="0 0 400 165"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M4 2V55C20 88 124 148 200 160C276 148 380 88 396 55V2"
                      fill="none"
                      stroke="rgba(213, 184, 131, 0.62)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Inner champagne-gold Paithani silk lining visible when flap opens */}
                <div
                  className="envelope-face-back absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: CURVED_FLAP_CLIP,
                    background:
                      'linear-gradient(160deg, #EFE3C8 0%, #D9BC84 48%, #B9975B 100%)',
                  }}
                >
                  <div
                    className="h-full w-full opacity-22"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, #650D24 0px, #650D24 1px, transparent 1px, transparent 11px), repeating-linear-gradient(-45deg, #650D24 0px, #650D24 1px, transparent 1px, transparent 11px)',
                    }}
                  />
                </div>
              </div>

              {/* Sculptural Embossed Antique Gold S & A Wax Seal */}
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
                className="group absolute left-1/2 top-[60%] z-35 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] sm:h-24 sm:w-24"
                style={{
                  transform:
                    phase === 'sealed'
                      ? 'translate(-50%, -50%) scale(1)'
                      : 'translate(-50%, -62%) scale(0.84)',
                  opacity: phase === 'sealed' ? 1 : 0,
                  pointerEvents: phase === 'sealed' ? 'auto' : 'none',
                }}
              >
                <span
                  aria-hidden="true"
                  className="animate-samai-glow absolute -inset-3 rounded-full bg-[var(--color-gold)]/28 blur-lg transition-opacity duration-500 group-hover:bg-[var(--color-gold)]/48"
                />
                <svg
                  viewBox="0 0 120 120"
                  className="relative h-full w-full drop-shadow-[0_12px_20px_rgba(18,2,7,0.78)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="wax-gold-seal" cx="34%" cy="28%" r="76%">
                      <stop offset="0%" stopColor="#F6E2AE" />
                      <stop offset="42%" stopColor="#C9A55E" />
                      <stop offset="82%" stopColor="#8F6E32" />
                      <stop offset="100%" stopColor="#5D4217" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M60 6C69 6 76 11 84 10C92 10 99 18 103 26C109 32 114 40 112 50C115 59 113 69 109 77C107 87 100 97 91 102C83 109 73 114 62 113C52 116 42 112 34 106C25 103 16 95 14 85C7 77 5 67 8 57C6 47 9 37 15 29C19 20 27 13 37 11C44 7 52 6 60 6Z"
                    fill="url(#wax-gold-seal)"
                    stroke="#F0D8A2"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="39"
                    fill="none"
                    stroke="#5C3F14"
                    strokeWidth="1.7"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="36"
                    fill="none"
                    stroke="#F8E8C0"
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                </svg>
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-engraved text-base font-semibold tracking-wider text-[#3B2609] drop-shadow-[0_1px_0_rgba(255,244,214,0.7)] sm:text-lg">
                  {weddingConfig.monogram.label}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Editorial Caption & Subtle Skip Link (zero chunky SaaS pills) */}
      <footer
        className="relative z-10 flex flex-col items-center gap-3 text-center transition-all duration-500"
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'translateY(8px)' : 'translateY(0)',
        }}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-[var(--color-gold)]/75 sm:w-10" aria-hidden="true" />
          <p className="font-engraved text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--color-burgundy)] drop-shadow-[0_1px_6px_rgba(250,245,233,0.95)] sm:text-xs">
            {t(weddingConfig.scenes.envelope.tapPrompt)}
          </p>
          <span className="h-px w-6 bg-[var(--color-gold)]/75 sm:w-10" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={() => {
            clearAllTimers();
            onOpenComplete();
          }}
          data-testid="skip-envelope-button"
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 px-3 py-1 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--color-ink)]/75 underline decoration-[var(--color-gold)]/65 underline-offset-4 transition hover:text-[var(--color-burgundy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          <span>{t(weddingConfig.scenes.envelope.skipLabel)}</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </footer>
    </motion.section>
  );
}
