'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';

type EnvelopePhase = 'sealed' | 'playing' | 'holding' | 'transitioning';

interface CardKeyframe {
  t: number;
  topPct: number;
  scale: number;
  rotateXDeg: number;
  opacity: number;
}

/**
 * Pixel-tracked motion keyframes measured frame-by-frame from
 * public/assets/wedding/royal-envelope-opening.mp4 (720x1280, 8.04s).
 * Coordinates are percentages of the exact 9:16 video stage container.
 */
const CARD_TRACK_KEYFRAMES: CardKeyframe[] = [
  { t: 0.0, topPct: 45.5, scale: 0.955, rotateXDeg: 5, opacity: 0 },
  { t: 2.95, topPct: 44.8, scale: 0.958, rotateXDeg: 4.5, opacity: 0 },
  { t: 3.3, topPct: 43.8, scale: 0.962, rotateXDeg: 4.0, opacity: 0.86 },
  { t: 3.7, topPct: 42.6, scale: 0.966, rotateXDeg: 3.4, opacity: 0.93 },
  { t: 4.1, topPct: 40.8, scale: 0.972, rotateXDeg: 2.8, opacity: 0.95 },
  { t: 4.5, topPct: 38.4, scale: 0.978, rotateXDeg: 2.2, opacity: 0.95 },
  { t: 4.9, topPct: 35.4, scale: 0.985, rotateXDeg: 1.6, opacity: 0.95 },
  { t: 5.3, topPct: 31.8, scale: 0.992, rotateXDeg: 1.0, opacity: 0.96 },
  { t: 5.7, topPct: 28.0, scale: 0.997, rotateXDeg: 0.4, opacity: 0.96 },
  { t: 6.1, topPct: 25.4, scale: 1.0, rotateXDeg: 0, opacity: 0.96 },
  { t: 6.35, topPct: 24.8, scale: 1.0, rotateXDeg: 0, opacity: 0.96 },
  { t: 8.1, topPct: 24.8, scale: 1.0, rotateXDeg: 0, opacity: 0.96 },
];

// Measured burgundy velvet front-pocket V-lip polygon (stage coordinates) while card is inside pocket (t < 6.25s)
const VELVET_POCKET_CLIP =
  'polygon(0% 0%, 100% 0%, 100% 42%, 69.5% 45.6%, 60% 51.8%, 50% 52.8%, 40% 51.8%, 30.5% 45.6%, 0% 42%)';

const POCKET_CLEAR_TIME = 6.25;
const FINAL_HOLD_MS = 2400;

function sampleCardTrack(t: number): CardKeyframe {
  if (t <= CARD_TRACK_KEYFRAMES[0].t) return CARD_TRACK_KEYFRAMES[0];
  const last = CARD_TRACK_KEYFRAMES[CARD_TRACK_KEYFRAMES.length - 1];
  if (t >= last.t) return last;

  for (let i = 0; i < CARD_TRACK_KEYFRAMES.length - 1; i++) {
    const a = CARD_TRACK_KEYFRAMES[i];
    const b = CARD_TRACK_KEYFRAMES[i + 1];
    if (t >= a.t && t <= b.t) {
      const span = b.t - a.t || 1;
      const p = (t - a.t) / span;
      return {
        t,
        topPct: a.topPct + (b.topPct - a.topPct) * p,
        scale: a.scale + (b.scale - a.scale) * p,
        rotateXDeg: a.rotateXDeg + (b.rotateXDeg - a.rotateXDeg) * p,
        opacity: a.opacity + (b.opacity - a.opacity) * p,
      };
    }
  }
  return last;
}

export function Scene1Envelope({
  onPlaybackStart,
  onRevealStart,
  onOpenComplete,
}: {
  onPlaybackStart?: () => void;
  onRevealStart?: () => void;
  onOpenComplete: () => void;
}) {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [videoFrameReady, setVideoFrameReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const clipLayerRef = useRef<HTMLDivElement | null>(null);
  const cardOverlayRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const watchdogTimerRef = useRef<number | null>(null);
  const hasTriggeredRevealRef = useRef(false);
  const hasEnteredHoldRef = useRef(false);
  const videoFrameReadyRef = useRef(false);

  const stopTrackingLoop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const clearTimers = useCallback(() => {
    stopTrackingLoop();
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  }, [stopTrackingLoop]);

  const applyCardOverlayAtTime = useCallback((currentTime: number) => {
    const clipEl = clipLayerRef.current;
    const overlayEl = cardOverlayRef.current;
    if (!clipEl || !overlayEl) return;

    const kf = sampleCardTrack(currentTime);
    clipEl.style.clipPath = currentTime < POCKET_CLEAR_TIME ? VELVET_POCKET_CLIP : 'none';
    overlayEl.style.top = `${kf.topPct.toFixed(3)}%`;
    overlayEl.style.opacity = kf.opacity.toFixed(3);
    overlayEl.style.transform = `perspective(640px) scale(${kf.scale.toFixed(4)}) rotateX(${kf.rotateXDeg.toFixed(2)}deg)`;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
    }
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  // Synchronize printed Marathi card overlay frame-by-frame with video.currentTime
  useEffect(() => {
    if (phase === 'playing') {
      const tick = () => {
        const video = videoRef.current;
        if (video) {
          applyCardOverlayAtTime(video.currentTime);
        }
        rafRef.current = window.requestAnimationFrame(tick);
      };
      rafRef.current = window.requestAnimationFrame(tick);
      return () => stopTrackingLoop();
    }

    if (phase === 'holding') {
      stopTrackingLoop();
      applyCardOverlayAtTime(8.04);
    }

    return undefined;
  }, [applyCardOverlayAtTime, phase, stopTrackingLoop]);

  const triggerCrossfadeToInvitation = useCallback(
    (immediate = false) => {
      if (hasTriggeredRevealRef.current) return;
      hasTriggeredRevealRef.current = true;
      clearTimers();

      if (videoRef.current && !videoRef.current.paused) {
        try {
          videoRef.current.pause();
        } catch {
          // Ignore pause errors on torn-down media
        }
      }

      onRevealStart?.();

      if (immediate || prefersReduced) {
        onOpenComplete();
        return;
      }

      setPhase('transitioning');
      transitionTimerRef.current = window.setTimeout(() => {
        onOpenComplete();
      }, 850);
    },
    [clearTimers, onOpenComplete, onRevealStart, prefersReduced],
  );

  const beginFinalCardHold = useCallback(() => {
    if (hasEnteredHoldRef.current || hasTriggeredRevealRef.current) return;
    hasEnteredHoldRef.current = true;
    applyCardOverlayAtTime(8.04);
    setPhase('holding');

    holdTimerRef.current = window.setTimeout(() => {
      triggerCrossfadeToInvitation();
    }, FINAL_HOLD_MS);
  }, [applyCardOverlayAtTime, triggerCrossfadeToInvitation]);

  const handleSealTouch = async () => {
    if (phase !== 'sealed') return;

    if (prefersReduced) {
      triggerCrossfadeToInvitation(true);
      return;
    }

    onPlaybackStart?.();
    setPhase('playing');

    const video = videoRef.current;
    if (!video) {
      triggerCrossfadeToInvitation();
      return;
    }

    videoFrameReadyRef.current = false;
    hasEnteredHoldRef.current = false;
    setVideoFrameReady(false);
    applyCardOverlayAtTime(0);

    // Watchdog in case autoplay or video decoding stalls on a constrained device
    watchdogTimerRef.current = window.setTimeout(() => {
      if (!videoFrameReadyRef.current && !hasTriggeredRevealRef.current) {
        triggerCrossfadeToInvitation();
      }
    }, 2500);

    try {
      video.muted = true;
      video.currentTime = 0;
      await video.play();
    } catch {
      triggerCrossfadeToInvitation();
    }
  };

  const handleVideoPlaying = () => {
    if (phase !== 'playing') return;
    videoFrameReadyRef.current = true;
    setVideoFrameReady(true);
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  };

  const handleVideoTimeUpdate = () => {
    if (phase !== 'playing' || hasTriggeredRevealRef.current) return;
    const video = videoRef.current;
    if (!video) return;

    if (!videoFrameReadyRef.current && video.currentTime > 0.02) {
      videoFrameReadyRef.current = true;
      setVideoFrameReady(true);
    }

    applyCardOverlayAtTime(video.currentTime);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'transitioning') {
        triggerCrossfadeToInvitation(Boolean(prefersReduced));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, prefersReduced, triggerCrossfadeToInvitation]);

  const isSealed = phase === 'sealed';
  const isTransitioning = phase === 'transitioning';
  const showPrintedCardOverlay = !isSealed && videoFrameReady;

  return (
    <motion.section
      id="scene-envelope"
      aria-label={lang === 'mr' ? 'निमंत्रण पत्रिका लिफाफा' : 'Wedding Invitation Envelope'}
      initial={false}
      animate={{
        opacity: isTransitioning ? 0 : 1,
        scale: isTransitioning && !prefersReduced ? 1.035 : 1,
      }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-30 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#E8DFCE]"
    >
      {/* Mobile: seamless cream silk vertical blend matching raw silk edge lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, #ECE4D5 0%, #EAE1D1 45%, #DFD5C3 100%)',
        }}
      />

      {/* Desktop: matching ambient blurred silk/velvet surface extending across wide landscape edges */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={weddingConfig.scenes.envelope.closedImage}
          alt=""
          className="h-full w-full scale-110 object-cover object-center opacity-75 blur-2xl select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(250, 245, 233, 0.14) 22%, rgba(62, 6, 21, 0.34) 100%)',
          }}
        />
      </div>

      {/* Exact 9:16 Stage matching both supplied closed image & 8-second MP4 with zero pixel shift */}
      <div
        className="portrait-stage-container relative z-10 overflow-hidden bg-[#ECE3D3] md:border-x md:border-[var(--color-gold)]/30 md:shadow-[0_32px_90px_rgba(24,4,10,0.62)]"
        style={{
          width: 'min(100vw, calc(100dvh * 9 / 16))',
          height: 'min(100dvh, calc(100vw * 16 / 9))',
        }}
      >
        {/* 1. Photorealistic Closed Burgundy Velvet Envelope */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={weddingConfig.scenes.envelope.closedImage}
          alt={t(weddingConfig.scenes.envelope.closedAlt)}
          fetchPriority="high"
          width={576}
          height={1024}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        />

        {/* 2. Preloaded 8-Second Envelope Opening Video (identical 9:16 positioning) */}
        <video
          ref={videoRef}
          src={weddingConfig.scenes.envelope.openingVideo}
          poster={weddingConfig.scenes.envelope.closedImage}
          preload="auto"
          muted
          playsInline
          disablePictureInPicture
          aria-hidden="true"
          onPlaying={handleVideoPlaying}
          onTimeUpdate={handleVideoTimeUpdate}
          onEnded={beginFinalCardHold}
          onError={() => {
            if (phase === 'playing') {
              triggerCrossfadeToInvitation();
            }
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200"
          style={{
            opacity: videoFrameReady && !isSealed ? 1 : 0,
          }}
        />

        {/* 2b. Motion-Tracked Printed Marathi Wedding Text Overlay aligned strictly to the video card */}
        <div
          ref={clipLayerRef}
          data-testid="video-card-text-layer"
          aria-hidden={!showPrintedCardOverlay}
          className="pointer-events-none absolute inset-0 z-15"
          style={{
            visibility: showPrintedCardOverlay ? 'visible' : 'hidden',
            clipPath: VELVET_POCKET_CLIP,
          }}
        >
          <div
            ref={cardOverlayRef}
            data-testid="video-card-printed-text"
            className="absolute left-[34.5%] flex h-[22.8%] w-[30%] flex-col items-center justify-center text-center mix-blend-multiply select-none"
            style={{
              top: '43%',
              opacity: 0,
              transformOrigin: 'center top',
              willChange: 'top, transform, opacity',
            }}
          >
            {/* Invocation */}
            <p className="font-marathi text-[1.92cqw] font-semibold leading-tight tracking-wide text-[#5E0C21]">
              {weddingConfig.openingMarathiLines.invocation}
            </p>

            {/* Delicate Gold Diamond Separator */}
            <div aria-hidden="true" className="my-[0.65cqw] flex items-center justify-center gap-[0.9cqw]">
              <span className="h-px w-[4.2cqw] bg-[#9E7533]/75" />
              <span className="h-[0.6cqw] w-[0.6cqw] rotate-45 bg-[#9E7533]/85" />
              <span className="h-px w-[4.2cqw] bg-[#9E7533]/75" />
            </div>

            {/* Saprem Nimantran */}
            <p className="font-marathi text-[1.82cqw] font-medium leading-tight tracking-[0.08em] text-[#835B23]">
              {weddingConfig.openingMarathiLines.subheading}
            </p>

            {/* Dominant Couple Typography */}
            <div className="mt-[1.1cqw] flex flex-col items-center">
              <p className="font-marathi text-[4.25cqw] font-bold leading-[1.08] tracking-wide text-[#5E0C21]">
                {weddingConfig.couple.bride.firstName.mr}
              </p>
              <div className="my-[0.4cqw] flex items-center justify-center gap-[1.1cqw]">
                <span className="h-px w-[3.6cqw] bg-[#9E7533]/80" aria-hidden="true" />
                <span className="font-marathi-calligraphy text-[1.82cqw] font-medium text-[#855D24]">
                  {weddingConfig.openingMarathiLines.connectorWord}
                </span>
                <span className="h-px w-[3.6cqw] bg-[#9E7533]/80" aria-hidden="true" />
              </div>
              <p className="font-marathi text-[4.25cqw] font-bold leading-[1.08] tracking-wide text-[#5E0C21]">
                {weddingConfig.couple.groom.firstName.mr}
              </p>
            </div>

            {/* Delicate Gold Hairline */}
            <div aria-hidden="true" className="my-[0.9cqw] flex items-center justify-center gap-[0.9cqw]">
              <span className="h-px w-[5.5cqw] bg-[#9E7533]/70" />
              <span className="h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#9E7533]/85" />
              <span className="h-px w-[5.5cqw] bg-[#9E7533]/70" />
            </div>

            {/* Invitation Lines */}
            <div className="space-y-[0.2cqw] font-marathi text-[1.8cqw] font-medium leading-[1.38] text-[#3B151E]">
              <p>{weddingConfig.openingMarathiLines.invitationLine[0]}</p>
              <p>{weddingConfig.openingMarathiLines.invitationLine[1]}</p>
            </div>

            {/* Date in Marathi */}
            <p className="mt-[1cqw] font-marathi text-[1.98cqw] font-semibold leading-tight text-[#5E0C21]">
              {weddingConfig.scenes.hero.dateLine.mr}
            </p>

            {/* English Romantic Tagline */}
            <p className="mt-[0.55cqw] font-display text-[1.9cqw] italic leading-tight tracking-wide text-[#7A5320]">
              {weddingConfig.scenes.hero.tagline.en}
            </p>
          </div>
        </div>

        {/* Subtle silk feather on top/bottom edges so tall phones blend seamlessly into the full-screen silk surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[6%] bg-gradient-to-b from-[#EAE2D3] to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[6%] bg-gradient-to-t from-[#DFD5C3] to-transparent md:hidden"
        />

        {/* 3. Editorial Typography Above Envelope (hidden cleanly when playback begins) */}
        <header
          className="pointer-events-none absolute inset-x-[6%] top-[3.6%] z-20 flex flex-col items-center text-center transition-all duration-500"
          style={{
            opacity: isSealed ? 1 : 0,
            transform: isSealed ? 'translateY(0)' : 'translateY(-10px)',
          }}
        >
          <p className="font-engraved text-[2.3cqw] font-medium tracking-[0.3em] uppercase text-[var(--color-burgundy)] drop-shadow-[0_1px_8px_rgba(250,245,233,0.96)]">
            {weddingConfig.demo.brandName}
          </p>
          <h1 className="mt-[0.8cqw] font-display text-[5.25cqw] italic leading-[1.15] tracking-wide text-[var(--color-ink)] drop-shadow-[0_1px_12px_rgba(250,245,233,0.98)]">
            {t(weddingConfig.scenes.envelope.awaitingText)}
          </h1>
        </header>

        {/* 4. Transparent Accessible Hotspot Over the Real S & A Wax Seal (center 49.83%, 51.95%) */}
        {isSealed && (
          <button
            type="button"
            onClick={handleSealTouch}
            data-testid="wax-seal-button"
            aria-label={
              lang === 'mr'
                ? 'विवाह निमंत्रण उघडण्यासाठी राजमुद्रेवर स्पर्श करा'
                : 'Touch the S and A wax seal to open the wedding invitation'
            }
            className="group absolute left-[49.83%] top-[51.95%] z-25 aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
          >
            {/* Whisper-subtle golden radial pulse around the authentic photographic wax seal */}
            <span
              aria-hidden="true"
              className="animate-seal-glow pointer-events-none absolute inset-[-12%] rounded-full border border-[#E8CFA0]/45 shadow-[0_0_24px_5px_rgba(213,184,131,0.34)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F6E2AE]/75 group-hover:shadow-[0_0_30px_8px_rgba(213,184,131,0.52)]"
            />
          </button>
        )}

        {/* 5. Bottom Prompt Below the Velvet Envelope (hidden during video playback) */}
        <div
          className="pointer-events-none absolute inset-x-[16%] top-[74.5%] z-20 flex items-center justify-center gap-[2.5cqw] text-center transition-all duration-500"
          style={{
            opacity: isSealed ? 1 : 0,
            transform: isSealed ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          <span className="h-px w-[6.5cqw] bg-[var(--color-gold)]/80" aria-hidden="true" />
          <p className="font-engraved text-[2.45cqw] font-medium tracking-[0.22em] uppercase text-[var(--color-burgundy)] drop-shadow-[0_1px_8px_rgba(250,245,233,0.96)]">
            {t(weddingConfig.scenes.envelope.tapPrompt)}
          </p>
          <span className="h-px w-[6.5cqw] bg-[var(--color-gold)]/80" aria-hidden="true" />
        </div>
      </div>

      {/* 6. Small, Elegant Skip Control (ONLY control visible during envelope opening video playback & hold) */}
      <div
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 transition-opacity duration-300 sm:bottom-5"
        style={{
          opacity: isTransitioning ? 0 : 1,
          pointerEvents: isTransitioning ? 'none' : 'auto',
        }}
      >
        <button
          type="button"
          onClick={() => triggerCrossfadeToInvitation(Boolean(prefersReduced))}
          data-testid="skip-envelope-button"
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-gold)]/45 bg-[var(--color-ivory)]/82 px-3.5 py-1 text-[10.5px] font-medium tracking-[0.22em] uppercase text-[var(--color-burgundy)] shadow-sm backdrop-blur-sm transition hover:border-[var(--color-gold)] hover:bg-[var(--color-ivory)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
        >
          <span>{t(weddingConfig.scenes.envelope.skipLabel)}</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
