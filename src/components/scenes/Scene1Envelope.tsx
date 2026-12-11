'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';

type EnvelopePhase = 'sealed' | 'playing' | 'transitioning';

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
  const transitionTimerRef = useRef<number | null>(null);
  const watchdogTimerRef = useRef<number | null>(null);
  const hasTriggeredRevealRef = useRef(false);
  const videoFrameReadyRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (watchdogTimerRef.current !== null) {
      window.clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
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
    setVideoFrameReady(false);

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

    if (video.duration > 0 && video.currentTime >= video.duration - 0.65) {
      triggerCrossfadeToInvitation();
    }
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
          onEnded={() => triggerCrossfadeToInvitation()}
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

      {/* 6. Small, Elegant Skip Control (ONLY control visible during envelope opening video playback) */}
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
